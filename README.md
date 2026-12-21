# 艺之境学苑 · ArtRealm Academy

东京池袋的音乐与映像升学指导。网站提供中文和日本語两个版本，支持电脑及手机浏览。

[中文首页](https://1274213542.github.io/artrealm-academy/) · [日本語](https://1274213542.github.io/artrealm-academy/#ja/home) · [校舍与交通](https://1274213542.github.io/artrealm-academy/#access) · [咨询与联系](https://1274213542.github.io/artrealm-academy/#contact)

## 本地运行

下载或克隆本仓库，在项目目录中执行以下命令。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

打开 [本地首页](http://127.0.0.1:8000/)。网站使用 HTML、CSS 和原生 JavaScript，无需安装前端依赖或配置密钥。

## 维护

- `index.html` 包含首页和各内页模板。中文及日文分别保存在 `data-zh` 与 `data-ja` 中。
- `assets/layout.css` 和 `assets/home.css` 负责布局、字体与动效。全站字体由 `--ui` 和 `--latin` 控制。
- `assets/home.js` 负责语言切换、页面导航、轮播、站点选择和咨询主题。
- 交通页使用本地矢量底图。校舍资料变动时，同步检查地图、导航链接与中日文下载图。
- GitHub Pages 从 `main` 分支根目录发布。

## 许可与署名

本项目原创网页代码采用 [MIT 许可证](LICENSE)。文字、标识、照片、咨询二维码和交通图各自保留原权利，网站的代码许可不授予这些素材的再使用权。

- Readex Pro 字体由 The Readex Pro Project Authors 制作，随附 [SIL Open Font License 1.1](assets/OFL.txt)。
- 街道底图由[日本国土地理院最適化ベクトルタイル](https://github.com/gsi-cyberjapan/optimal_bvmap)加工制作。
- 乐团与弦乐照片 `ensemble.jpg`、`strings.jpg` 及对应缩略图由 TCM広報課 署名。

网站开发与排版 · Codex · 2026-12-21

