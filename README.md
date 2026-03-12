# 小书屋 🌸

本地电子书阅读器 · PWA · 支持离线使用

## 部署到 GitHub Pages（根域名）

### 第一步：创建仓库

在 GitHub 新建一个仓库，**仓库名必须是**：

```
你的用户名.github.io
```

例如用户名是 `alice`，仓库名就是 `alice.github.io`

### 第二步：上传文件

将本文件夹内所有文件上传到仓库根目录：

```
alice.github.io/
├── index.html
├── manifest.json
├── sw.js
└── icons/
    ├── icon-72.svg
    ├── icon-96.svg
    ├── icon-128.svg
    ├── icon-144.svg
    ├── icon-152.svg
    ├── icon-192.svg
    ├── icon-384.svg
    ├── icon-512.svg
    └── icon-maskable.svg
```

用 Git 命令：

```bash
git clone https://github.com/alice/alice.github.io
# 把本文件夹的文件复制进去
cd alice.github.io
git add .
git commit -m "🌸 部署小书屋"
git push
```

### 第三步：访问

等待约 1 分钟后访问：

```
https://alice.github.io
```

---

## PWA 功能

| 功能 | 说明 |
|------|------|
| 📲 安装到桌面 | Chrome/Edge 地址栏会出现安装按钮，或点击首次访问时的提示 |
| 📴 离线可用 | 首次访问后，断网也能正常打开和阅读已缓存的书籍 |
| 🔄 自动更新 | 有新版本时页面会提示刷新 |

## 支持格式

`.txt` · `.docx` · `.pdf` · `.md` · `.html`
