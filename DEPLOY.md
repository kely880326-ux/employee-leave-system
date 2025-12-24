# 部署指南

本系統可以輕鬆部署到多個免費的靜態網站託管平台。以下是幾種常見的部署方式：

## 🌐 部署方式

### 方法 1：GitHub Pages（推薦，完全免費）

#### 步驟：
1. **建立 GitHub 帳號**（如果還沒有的話）
   - 前往 https://github.com 註冊

2. **建立新儲存庫（Repository）**
   - 點擊右上角「+」→「New repository」
   - 命名為 `employee-leave-system`（或任何你喜歡的名稱）
   - 選擇「Public」（公開）
   - 勾選「Add a README file」
   - 點擊「Create repository」

3. **上傳檔案**
   - 在本地資料夾中，初始化 Git（如果還沒有的話）：
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     ```
   - 連接到 GitHub 儲存庫：
     ```bash
     git remote add origin https://github.com/你的用戶名/employee-leave-system.git
     git branch -M main
     git push -u origin main
     ```
   - 或者使用 GitHub Desktop 圖形介面上傳

4. **啟用 GitHub Pages**
   - 進入儲存庫頁面
   - 點擊「Settings」（設定）
   - 左側選單找到「Pages」
   - 在「Source」選擇「Deploy from a branch」
   - 選擇「main」分支和「/ (root)」資料夾
   - 點擊「Save」

5. **訪問你的網站**
   - 幾分鐘後，你的網站將在以下網址可用：
     ```
     https://你的用戶名.github.io/employee-leave-system/
     ```

---

### 方法 2：Netlify（推薦，簡單快速）

#### 步驟：
1. **前往 Netlify**
   - 訪問 https://www.netlify.com
   - 使用 GitHub 帳號登入（或註冊新帳號）

2. **部署方式 A：拖放部署**
   - 登入後，將整個專案資料夾拖放到 Netlify 的部署區域
   - 等待部署完成
   - 系統會自動生成一個網址，例如：`https://random-name-123.netlify.app`

3. **部署方式 B：連接 GitHub**
   - 點擊「Add new site」→「Import an existing project」
   - 選擇「Deploy with GitHub」
   - 授權 Netlify 訪問你的 GitHub
   - 選擇你的儲存庫
   - 點擊「Deploy site」

4. **自訂網址**
   - 在「Site settings」→「Change site name」可以修改網址名稱

**Netlify 網址格式：**
```
https://你的網站名稱.netlify.app
```

---

### 方法 3：Vercel（推薦，效能優異）

#### 步驟：
1. **前往 Vercel**
   - 訪問 https://vercel.com
   - 使用 GitHub 帳號登入

2. **部署專案**
   - 點擊「Add New Project」
   - 選擇你的 GitHub 儲存庫
   - 點擊「Import」
   - 保持預設設定，點擊「Deploy」

3. **訪問網站**
   - 部署完成後，會自動生成網址：
     ```
     https://你的專案名稱.vercel.app
     ```

---

### 方法 4：Firebase Hosting（Google 提供）

#### 步驟：
1. **安裝 Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **登入 Firebase**
   ```bash
   firebase login
   ```

3. **初始化專案**
   ```bash
   firebase init hosting
   ```
   - 選擇「Use an existing project」或建立新專案
   - Public directory: `.`（當前目錄）
   - Single-page app: `Yes`
   - Overwrite index.html: `No`

4. **部署**
   ```bash
   firebase deploy
   ```

5. **訪問網站**
   ```
   https://你的專案名稱.web.app
   ```

---

### 方法 5：Surge.sh（簡單快速）

#### 步驟：
1. **安裝 Surge**
   ```bash
   npm install -g surge
   ```

2. **部署**
   ```bash
   surge
   ```
   - 輸入你的 email
   - 設定網址名稱（例如：`employee-leave-system.surge.sh`）

3. **訪問網站**
   ```
   https://你設定的名稱.surge.sh
   ```

---

## 📝 部署前檢查清單

- [ ] 確認所有檔案都在同一個資料夾中
- [ ] 確認 `index.html` 是主檔案
- [ ] 測試本地功能是否正常
- [ ] 確認沒有硬編碼的本地路徑

## 🔧 部署後注意事項

1. **資料儲存**
   - 本系統使用瀏覽器的 localStorage 儲存資料
   - 每個使用者的資料都儲存在自己的瀏覽器中
   - 不同使用者之間不會共享資料

2. **HTTPS 要求**
   - 所有上述平台都支援 HTTPS
   - 確保使用 HTTPS 網址訪問（更安全）

3. **自訂網域名稱**
   - 大部分平台都支援綁定自己的網域名稱
   - 在平台設定中找到「Custom domain」選項

## 🚀 快速部署連結

- **GitHub Pages**: https://pages.github.com
- **Netlify**: https://www.netlify.com
- **Vercel**: https://vercel.com
- **Firebase**: https://firebase.google.com/products/hosting
- **Surge**: https://surge.sh

## 💡 推薦順序

1. **初學者**：推薦使用 **Netlify**（最簡單，拖放即可）
2. **已有 GitHub 帳號**：推薦使用 **GitHub Pages**（完全免費，整合性好）
3. **需要進階功能**：推薦使用 **Vercel**（效能好，功能豐富）

---

## 📞 需要幫助？

如果部署過程中遇到問題，可以：
1. 查看各平台的官方文件
2. 檢查瀏覽器控制台是否有錯誤訊息
3. 確認所有檔案都已正確上傳

