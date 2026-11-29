# Hou Yaxin 的个人主页

这是一个由 Jekyll 构建的单页网站。首页入口为 `index.md`，栏目按其中的顺序显示。

| 要修改的内容 | 文件 |
| --- | --- |
| 姓名、头像、单位、邮箱和学术账号 | `_config.yml` |
| 简介、新闻、论文、学术服务、荣誉及联系方式的展示 | `_includes/home/` 下的对应组件 |
| 新闻条目 | `_data/home/news.yml` |
| 精选论文及作者顺序 | `_data/home/publications.yml` |
| 统计卡片、图表数据 | `_includes/home/statistics.html`、`_includes/home/charts.js` |
| 首页样式、公共布局样式 | `_includes/home/home.css`、`assets/css/base.css` |
| 头像、徽标、论文配图 | `images/` |

新闻日期使用带引号的年月，例如 `'2026.09'`。新闻、会议论文和期刊论文分别按数据文件中的顺序展示，每页三条。统计图覆盖的论文比精选列表更多，两处数据分别维护。

## 本地预览

在项目根目录运行以下命令，然后打开 `http://127.0.0.1:4000/`。

```sh
bundle install
bundle exec jekyll serve
```

运行 `bundle exec jekyll build` 可生成 `_site/`。GitHub Pages 可直接从包含 `_config.yml` 和 `index.md` 的目录构建。首页保留 `/about/` 和 `/about.html` 两个旧地址。

主题来自 Academic Pages 和 Michael Rose 的 Minimal Mistakes，许可见 LICENSE。图标来自 Font Awesome 和 Academicons，授权信息见基础样式表。
