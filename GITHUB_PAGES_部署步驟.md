# GitHub Pages 部署步驟（詳細版）

## 📋 前置準備

1. **建立 GitHub 帳號**（如果還沒有的話）
   - 前往：https://github.com
   - 點擊右上角「Sign up」註冊

2. **下載 Git**（如果還沒安裝）
   - Windows: https://git-scm.com/download/win
   - 安裝時保持預設選項即可

---

## 🚀 部署步驟

### 步驟 1：建立 GitHub 儲存庫

1. 登入 GitHub
2. 點擊右上角「+」→「New repository」
3. 填寫資訊：
   - **Repository name**: `employee-leave-system`（或任何你喜歡的名稱）
   - **Description**: `員工請假統計系統`（選填）
   - **Public** ✅（必須選擇 Public，才能使用免費的 GitHub Pages）
   - **不要**勾選「Add a README file」（我們會上傳現有檔案）
4. 點擊「Create repository」

---

### 步驟 2：準備本地檔案

確認你的資料夾中有以下檔案：
- ✅ index.html
- ✅ style.css
- ✅ script.js
- ✅ README.md
- ✅ DEPLOY.md
- ✅ vercel.json
- ✅ netlify.toml
- ✅ .gitignore

---

### 步驟 3：上傳檔案到 GitHub

#### 方法 A：使用 GitHub Desktop（推薦，最簡單）

1. **下載 GitHub Desktop**
   - 前往：https://desktop.github.com
   - 下載並安裝

2. **登入 GitHub Desktop**
   - 開啟 GitHub Desktop
   - 使用你的 GitHub 帳號登入

3. **新增儲存庫**
   - 點擊「File」→「Add Local Repository」
   - 點擊「Choose...」
   - 選擇你的資料夾：`C:\Users\54867\OneDrive\桌面\員工請假系統`
   - 如果提示「This directory does not appear to be a Git repository」，點擊「create a repository」
   - 點擊「Create repository」

4. **發布到 GitHub**
   - 在 GitHub Desktop 中，點擊「Publish repository」
   - 確認 Repository name 和描述
   - 取消勾選「Keep this code private」（因為要使用 GitHub Pages）
   - 點擊「Publish repository」

5. **完成！** 檔案已上傳到 GitHub

---

#### 方法 B：使用命令列（Git Bash）

1. **開啟 Git Bash**
   - 在資料夾中按右鍵 →「Git Bash Here」
   - 或開啟 Git Bash，然後 `cd` 到你的資料夾

2. **初始化 Git**
   ```bash
   git init
   ```

3. **新增所有檔案**
   ```bash
   git add .
   ```

4. **提交變更**
   ```bash
   git commit -m "Initial commit: 員工請假統計系統"
   ```

5. **連接到 GitHub**
   ```bash
   git remote add origin https://github.com/你的用戶名/employee-leave-system.git
   ```
   （將「你的用戶名」替換成你的 GitHub 用戶名）

6. **上傳檔案**
   ```bash
   git branch -M main
   git push -u origin main
   ```

7. **輸入認證資訊**
   - 如果要求輸入帳號密碼，請使用：
     - Username: 你的 GitHub 用戶名
     - Password: 你的 Personal Access Token（不是密碼）
     - 如何建立 Token: https://github.com/settings/tokens

---

#### 方法 C：使用網頁上傳（最簡單，但檔案多時較麻煩）

1. 在 GitHub 儲存庫頁面，點擊「uploading an existing file」
2. 將資料夾中的所有檔案拖放到頁面上
3. 在下方輸入提交訊息：「Initial commit」
4. 點擊「Commit changes」

---

### 步驟 4：啟用 GitHub Pages

1. **進入儲存庫設定**
   - 在你的 GitHub 儲存庫頁面
   - 點擊上方的「Settings」（設定）標籤

2. **找到 Pages 設定**
   - 在左側選單中，向下滾動找到「Pages」
   - 點擊「Pages」

3. **設定部署來源**
   - 在「Source」區塊中：
     - 選擇「Deploy from a branch」
     - Branch: 選擇「main」
     - Folder: 選擇「/ (root)」
   - 點擊「Save」

4. **等待部署**
   - 通常需要 1-2 分鐘
   - 頁面會顯示你的網站網址：
     ```
     https://你的用戶名.github.io/employee-leave-system/
     ```

5. **完成！**
   - 點擊網址即可訪問你的網站
   - 如果顯示 404，請等待幾分鐘後再試

---

## 🔗 你的網站網址格式

```
https://你的GitHub用戶名.github.io/employee-leave-system/
```

例如，如果你的用戶名是 `john123`，網址就是：
```
https://john123.github.io/employee-leave-system/
```

---

## ✅ 部署後檢查

1. **訪問網站**
   - 打開瀏覽器，輸入你的 GitHub Pages 網址
   - 確認網站正常顯示

2. **測試功能**
   - 新增一個測試員工
   - 新增一筆請假記錄
   - 確認統計功能正常

3. **分享給他人**
   - 將網址分享給需要使用的同事
   - 每個人的資料都儲存在自己的瀏覽器中

---

## 🔄 更新網站

當你修改了本地檔案後：

### 使用 GitHub Desktop：
1. 在 GitHub Desktop 中會看到變更
2. 輸入提交訊息
3. 點擊「Commit to main」
4. 點擊「Push origin」
5. 幾分鐘後網站會自動更新

### 使用命令列：
```bash
git add .
git commit -m "更新說明"
git push
```

---

## ❓ 常見問題

### Q1: 網站顯示 404 錯誤
**A:** 等待 2-5 分鐘後再試，GitHub Pages 需要時間部署

### Q2: 網站顯示但樣式不見了
**A:** 檢查檔案路徑是否正確，確認所有檔案都已上傳

### Q3: 如何修改網址名稱？
**A:** 在儲存庫設定中，可以修改 Repository name，網址會自動更新

### Q4: 如何綁定自己的網域名稱？
**A:** 在 Pages 設定中，找到「Custom domain」選項，輸入你的網域

### Q5: 資料會儲存在哪裡？
**A:** 資料儲存在每個使用者的瀏覽器 localStorage 中，不會上傳到 GitHub

---

## 📞 需要更多幫助？

如果遇到問題：
1. 檢查 GitHub 官方文件：https://docs.github.com/pages
2. 確認所有檔案都已正確上傳
3. 檢查瀏覽器控制台是否有錯誤訊息

---

## 🎉 完成！

恭喜！你的員工請假統計系統現在已經上線了！

可以將網址分享給團隊成員使用。

