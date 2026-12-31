# frozen_string_literal: true
# Run with "ruby _scripts/check.rb". Only the Ruby standard library is needed.
require 'yaml'

Dir.chdir(File.expand_path('..', __dir__))

def read_yaml(path)
  YAML.safe_load(File.read(path, encoding: 'UTF-8'), filename: path)
end

def home(name)
  read_yaml("_data/home/#{name}.yml")
end

# Missing keys and YAML null are errors. Use '' to intentionally omit an optional value.
def fields(record, keys, where, optional: [])
  abort "#{where}: expected a mapping" unless record.is_a?(Hash)
  keys.each do |key|
    value = record[key]
    next if value == '' && optional.include?(key)
    empty = value.nil? || (value.respond_to?(:empty?) && value.empty?) || value.to_s.strip.empty?
    abort "#{where}: missing or empty #{key}" if empty
  end
end

def unique(values, where)
  duplicate = values.tally.find { |_, count| count > 1 }
  abort "#{where}: duplicate #{duplicate.first}" if duplicate
end

def asset(path)
  return if path.match?(%r{\Ahttps?://})
  dir = File.dirname(path)
  exact = Dir.exist?(dir) && Dir.children(dir).include?(File.basename(path))
  abort "Missing file or incorrect name: #{path}" unless exact && File.file?(path)
end

config = read_yaml('_config.yml')
fields(config, %w[lang locale title name description url baseurl repository author], '_config.yml', optional: ['baseurl'])
fields(config['author'], %w[avatar name pronouns bio location employer email googlescholar orcid github],
       'author', optional: %w[pronouns bio location employer email orcid])
avatar = config['author']['avatar']
asset(avatar.include?('://') ? avatar : "images/#{avatar}")
fields(read_yaml('_data/footer.yml'), %w[scholar_label source_label updated_label date_format], 'footer')
page = YAML.safe_load(File.read('index.md', encoding: 'UTF-8').split(/^---\s*$/, 3)[1])
size = page['page_size']
abort 'index.md: page_size must be a positive integer' unless size.is_a?(Integer) && size.positive?

sections = home('sections')
icons = File.read('_includes/layout/icons.html', encoding: 'UTF-8')
sections.each_with_index do |section, i|
  fields(section, %w[id name nav icon file], "sections[#{i + 1}]")
  asset("_includes/home/#{section['file']}.html")
  abort "Unknown icon: #{section['icon']}" unless icons.include?(%Q(id="i-#{section['icon']}"))
end
unique(sections.map { |s| s['id'] }, 'sections')

profile = home('profile')
fields(profile, %w[subtitle introduction interests logos], 'profile')
profile['logos'].each do |logo|
  fields(logo, %w[name image url], 'profile.logos')
  asset(logo['image'])
end
contact = home('contact')
fields(contact, %w[address map], 'contact')
fields(contact['map'], %w[id src], 'contact.map')

news = home('news')
news.each_with_index do |item, i|
  where = "news[#{i + 1}]"
  fields(item, %w[date type message], where)
  abort "#{where}: use 'YYYY.MM'" unless /\A\d{4}\.(0[1-9]|1[0-2])\z/ === item['date']
  case item['type']
  when 'paper'
    fields(item, %w[paper code], where, optional: %w[paper code])
  when 'general'
    abort "#{where}: only paper entries accept paper and code" if item.key?('paper') || item.key?('code')
  else
    abort "#{where}: type must be paper or general"
  end
end

publications = home('publications')
fields(publications['note'], %w[before_link link_label after_link], 'publications.note')
groups = publications.fetch('groups')
keys = groups.flat_map do |group|
  fields(group, %w[id heading papers], 'publications.groups')
  group['papers']
end
unique(groups.map { |g| g['id'] }, 'publication groups')
unique(keys, 'papers')
keys.each do |key|
  article = home("papers/#{key}")
  fields(article, %w[key title authors year venue short_venue rank image image_alt bib_file
                     paper code abstract_source abstract], key, optional: %w[paper code abstract_source])
  abort "#{key}: key must match the file name" unless article['key'] == key
  abort "#{key}: quote the publication year" unless /\A\d{4}\z/ === article['year']
  asset(article['image'])
  asset("_includes/bib/#{article['bib_file']}")
end

{ 'services' => %w[name abbreviation years], 'awards' => %w[name organization years] }.each do |name, columns|
  home(name).each do |group|
    fields(group, %w[heading items], name)
    group['items'].each do |item|
      fields(item, columns, group['heading'], optional: name == 'services' ? ['years'] : [])
    end
  end
end

stats = home('statistics')
fields(stats['venue_chart'], %w[title subtitle venues], 'venue_chart')
fields(stats['yearly_chart'], %w[title years], 'yearly_chart')
fields(stats['summary'], %w[title subtitle metrics], 'summary')
venues = stats['venue_chart']['venues']
years = stats['yearly_chart']['years']
metrics = stats['summary']['metrics']
venues.each { |row| fields(row, %w[name value color], 'venues') }
years.each do |row|
  fields(row, %w[year value], 'years')
  abort 'Quote years in statistics.yml' unless /\A\d{4}\z/ === row['year']
end
metrics.each { |row| fields(row, %w[group label value], 'metrics') }
groups_by_metric = metrics.group_by { |row| row['group'] }
abort 'Expected rank and type metrics' unless groups_by_metric.keys.sort == %w[rank type]
totals = groups_by_metric.merge('venues' => venues, 'years' => years)
totals.transform_values! do |rows|
  rows.sum do |row|
    n = row['value']
    abort "Invalid count: #{row.inspect}" unless n.is_a?(Integer) && n >= 0
    n
  end
end
abort "Inconsistent statistics: #{totals}" unless totals.values.uniq.length == 1
puts "OK: #{sections.size} sections, #{news.size} news items, #{keys.size} selected papers, #{totals['venues']} papers in statistics."
