# 山海奇遇记 - Railway部署指南

## 🌟 为什么选择Railway

| 优点 | 说明 |
|------|------|
| **部署简单** | 支持GitHub自动部署 |
| **免费额度** | 每月500小时或$5免费额度 |
| **全球CDN** | 访问速度较快 |
| **自动HTTPS** | 无需额外配置 |

---

## 📋 部署前准备

1. **GitHub账号**：访问 [github.com](https://github.com) 注册
2. **Railway账号**：访问 [railway.app](https://railway.app) 用GitHub登录
3. **上传代码到GitHub**：H5游戏文件需要先上传到GitHub仓库

---

## 🚀 详细部署步骤

### 第一步：上传H5文件到GitHub

#### 1.1 创建GitHub仓库

1. 登录 [github.com](https://github.com)
2. 点击右上角「+」→「New repository」
3. 填写：
   - Repository name: `shanhai-game`
   - Public（必须公开）
   - 不勾选「Initialize repository with README」
4. 点击「Create repository」

#### 1.2 上传文件到仓库

**方法A：网页上传**

1. 进入刚创建的仓库
2. 点击「uploading an existing file」
3. 进入本地 `h5` 文件夹
4. **全选所有文件**（Ctrl+A 或 Command+A）
5. 拖入上传区域
6. 点击「Commit changes」

**方法B：命令行上传**

```bash
# 1. 进入本地h5文件夹
cd /Users/I076453/Documents/shanhaiqiyuji\ copy\ 4/h5

# 2. 初始化Git
git init

# 3. 添加远程仓库（替换为你的用户名）
git remote add origin https://github.com/你的用户名/shanhai-game.git

# 4. 添加所有文件
git add .

# 5. 提交
git commit -m "Initial upload"

# 6. 推送
git push -u origin master
```

---

### 第二步：注册Railway账号

1. 访问 [railway.app](https://railway.app)
2. 点击「Login」或「Sign Up」
3. 选择「Login with GitHub」
4. 授权Railway访问你的GitHub账号
5. 完成注册

---

### 第三步：创建新项目

1. 登录Railway后，点击「New Project」
2. 选择「Deploy from GitHub repo」
3. 在列表中找到你的 `shanhai-game` 仓库
4. 点击「Deploy」

---

### 第四步：等待部署

1. Railway会自动检测项目类型
2. 部署状态显示在项目页面
3. 等待约1-3分钟完成
4. 部署成功后显示访问URL

---

### 第五步：获取访问链接

1. 部署完成后，Railway会分配一个URL：
   ```
   https://shanhai-game.up.railway.app
   ```
2. 点击链接测试访问
3. 如果不满意，可以修改子域名

---

### 第六步：修改访问链接（可选）

1. 点击项目卡片
2. 点击「Settings」
3. 找到「Networking」→「Public Networking」
4. 确保已启用
5. 复制显示的URL

---

## 📱 手机访问测试

1. 打开手机浏览器
2. 输入Railway提供的URL
3. 测试游戏是否正常运行

---

## 🔄 更新游戏内容

1. 修改本地 `h5` 文件夹中的内容
2. 将修改后的文件推送到GitHub：
   ```bash
   cd /Users/I076453/Documents/shanhaiqiyuji\ copy\ 4/h5
   git add .
   git commit -m "Update game"
   git push
   ```
3. Railway会自动检测到更新并重新部署
4. 等待约2-3分钟生效

---

## ⚠️ 常见问题

### Q1: 部署失败？

**检查项**：
1. 确认GitHub仓库是**公开**的
2. 确认仓库中有 `index.html` 文件
3. 检查Railway部署日志中的错误信息

### Q2: 访问URL打不开？

**检查项**：
1. 确认Public Networking已启用
2. 等待几分钟让部署完全生效
3. 查看项目状态是否Running

### Q3: 免费额度用完了？

**说明**：
- Railway免费额度：每月500小时或$5
- 小规模测试通常够用
- 额度用完后需要升级付费套餐

### Q4: 国内访问慢？

**说明**：
- Railway使用AWS/Google Cloud服务器
- 国内访问速度因地区而异
- 通常比Vercel稍快

---

## 💰 费用说明

| 套餐 | 价格 | 说明 |
|------|------|------|
| Hobby | 免费 | 500小时/月，$5额度 |
| Pro | $20/月 | 无限小时，自定义域名 |

**小规模测试**：Hobby套餐基本够用

---

## 🌐 Railway vs 其他平台对比

| 平台 | 国内速度 | 难度 | 免费额度 |
|------|---------|------|---------|
| **Railway** | ⭐⭐⭐ 较快 | ⭐⭐ 需GitHub | ⭐⭐⭐ 中等 |
| Vercel | ⭐⭐ 较慢 | ⭐ 最简单 | ⭐⭐⭐ 大 |
| Netlify | ⭐⭐ 较慢 | ⭐ 最简单 | ⭐⭐⭐ 大 |
| GitHub Pages | ⭐ 很慢 | ⭐⭐ 需Git | ⭐⭐⭐⭐ 无限 |

---

## 📞 获取帮助

- Railway文档：https://docs.railway.app/
- Railway Discord：https://discord.gg/railway

---

祝你部署成功！🎮