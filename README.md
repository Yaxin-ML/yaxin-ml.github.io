# Yaxin Hou 的个人主页

[个人主页](https://yaxin-ml.github.io/)由 Yaxin Hou 设计和搭建，使用 Jekyll 生成静态页面，在 GitHub Pages 上发布。

## 修改内容

日常更新主要在 `_data/home/` 中完成。文件中的列表顺序就是展示顺序。新增条目时可复制同类记录。需要留空的字段写成 `''`，不要只写字段名。

| 要修改的内容 | 文件 | 维护说明 |
| --- | --- | --- |
| 站点、作者、单位、账号和仓库 | `_config.yml` | `title` 用于站点名，`name` 用于版权行，`author.name` 用于侧栏和论文作者加粗。仓库写成 `owner/repository` |
| 首页和旧地址、每页条数 | `index.md` | 新闻和各论文分组共用 `page_size`，当前为 3。只有一页时自动隐藏分页栏 |
| 栏目和导航顺序 | `_data/home/sections.yml` | `id` 是链接锚点，`name` 是标题，`nav` 是导航文字，`icon` 是图标名，`file` 是栏目模板名。相同值也分别填写 |
| 简介、研究方向、机构徽标 | `_data/home/profile.yml` | 简介支持 Markdown。每个徽标都有名称、图片路径和链接 |
| 新闻 | `_data/home/news.yml` | 用 `type` 区分论文录用和普通动态。只有论文录用填写链接字段 |
| 精选论文分组及顺序 | `_data/home/publications.yml` | 每组的 `id` 唯一且固定，`papers` 列出论文标识 |
| 单篇论文和摘要 | `_data/home/papers/<key>.yml` | 论文标识与文件名区分大小写。作者顺序与列表一致 |
| 引用原文 | `_includes/bib/` | 单篇论文的 `bib_file` 指定文件名，保留 BibTeX 中的换行和缩进 |
| 论文统计 | `_data/home/statistics.yml` | 收录范围大于精选论文，按下文说明单独维护 |
| 学术服务 | `_data/home/services.yml` | 填写名称、简称和年份。不展示年份时填 `years: ''` |
| 奖学金和荣誉 | `_data/home/awards.yml` | 每条填写名称、年份和授予机构 |
| 联系地址和访客地图 | `_data/home/contact.yml` | 地图脚本的 `id`、`src` 单独设置 |
| 页脚链接文字和日期格式 | `_data/footer.yml` | 姓名、邮箱、Google Scholar 地址和源码仓库取自 `_config.yml`。年份和更新日期在构建时生成 |
| 图片和应用名称 | `images/`、`images/manifest.json` | 保持路径及大小写与配置一致 |

### 添加新闻

在 `_data/home/news.yml` 中按展示顺序添加记录。日期写成带引号的年月，如 `'2026.10'`。

**论文录用**使用 `type: paper`。同时填写 `paper` 和 `code`。链接尚未公开时，对应的值写成 `''`，页面会隐藏该按钮。

```yaml
- date: '2026.05'
  type: paper
  message: '🎉 Our work “Beyond Distribution Estimation: Simplex Anchored Structural Inference Towards Universal Semi-Supervised Learning” is accepted by ICML 2026.'
  paper: 'https://icml.cc/virtual/2026/poster/63767'
  code: 'https://github.com/Yaxin-ML/SAGE'
```

**获奖、奖学金等普通动态**使用 `type: general`，只填写日期、类型和消息。

```yaml
- date: '2026.07'
  type: general
  message: '🎉 Received the Outstanding Reviewer Award from IEEE MLMC 2026.'
```

### 添加精选论文

1. 在 `_data/home/papers/` 中复制一份现有记录，如 `SAGE.yml`。使用唯一标识作为文件名和 `key`，建议只用英文字母、数字、短横线和下划线。
2. 填写标题、作者、年份、正式出处、简称、评级、摘要和链接。年份带引号。没有链接时把 `paper`、`code` 或 `abstract_source` 对应的值设为 `''`。
3. 把配图放在 `images/`，引用文件放在 `_includes/bib/`。在记录中明确填写 `image`、`image_alt` 和 `bib_file`。
4. 在 `publications.yml` 对应分组的 `papers` 列表中插入标识。页面按列表顺序展示，维护时将较新的论文放在前面。

### 更新统计

在 `statistics.yml` 中分别核对按发表场所、年份、评级和论文类型统计的数量。前两项分别在 `venue_chart.venues` 和 `yearly_chart.years` 中，后两项在 `summary.metrics` 的 `rank`、`type` 分组中。圆环中央的总数由各发表场所的数量相加得到。仅调整精选列表时无需重复计数。

## 检查、预览和发布

在项目根目录执行以下命令。第一条命令只使用 Ruby 标准库，检查字段、栏目、论文引用、图片路径和统计总数。它可以独立运行。

```sh
ruby _scripts/check.rb
bundle install
bundle exec jekyll serve
```

打开 [本地预览](http://127.0.0.1:4000/)。修改 `_config.yml` 后重启预览服务。运行 `bundle exec jekyll build` 可生成 `_site/`。GitHub Pages 的发布源应包含 `_config.yml` 和 `index.md`。旧路径 `/about/` 和 `/about.html` 均跳转到首页。

## 调整模板和样式

- `_layouts/home.html` 组织整体布局，`_includes/layout/` 存放头部信息、侧栏、图标和页脚。
- `_includes/home/` 每个文件渲染一个栏目，`_includes/components/` 存放论文卡片和分页控件。
- `_includes/inline/` 的首页样式、分页和图表脚本在构建时嵌入页面。基础样式和独立脚本位于 `assets/css/`、`assets/js/`。
