# Spring Multi HTTP Domain 文件網站

使用 VitePress 編寫的繁體中文文件，內容放在 `docs/`。

## 本機預覽

需要 Node.js 與 npm。安裝相依套件後執行：

```sh
npm install
npm run docs:dev
```

建立靜態網站：

```sh
npm run docs:build
```

產物位於 `docs/.vitepress/dist/`。

文件內容依據 `D:\docker\spring\packages\multi-domain` 的 README、原始碼與整合測試整理。套件版本請以原始專案的發布標籤為準。

## 發布到 GitHub Pages

1. 為這份文件建立 GitHub 儲存庫，將本目錄（包含 `package-lock.json` 與 `.github/workflows/deploy-pages.yml`）提交到 `main` 分支。若儲存庫命名為 `multi-domain-docs`，預設網址為 `https://<帳號>.github.io/multi-domain-docs/`。
2. 到儲存庫的 **Settings → Pages → Build and deployment**，將 **Source** 選為 **GitHub Actions**。
3. 推送到 `main`，或在 **Actions → Deploy documentation to GitHub Pages** 手動執行。工作流程會用 `npm ci` 安裝、執行 `npm run docs:build`，再發布 `docs/.vitepress/dist`。
4. 在 Actions 的 `deploy` 作業查看實際網站網址。往後每次推送到 `main` 都會重新發布。

VitePress 的 `base` 在 GitHub Actions 中會依儲存庫名稱自動設為 `/<儲存庫名稱>/`；若儲存庫名稱是 `<帳號>.github.io`，則使用 `/`。在本機預覽時也使用 `/`。若日後改用自訂網域，可在儲存庫的 **Settings → Secrets and variables → Actions → Variables** 新增 `VITEPRESS_BASE`，值設為 `/`，再重新執行部署。

此目錄目前尚未初始化為 Git 儲存庫，也沒有設定遠端；上述流程會在文件提交至 GitHub 後生效。
