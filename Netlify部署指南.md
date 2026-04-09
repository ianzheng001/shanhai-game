# 山海奇遇记 - Netlify部署指南

## 🌟 为什么选择Netlify

| 优点 | 说明 |
|------|------|
| **最简单** | 拖拽即用，无需命令行 |
| **免费额度** | 每月100GB带宽 |
| **自动HTTPS** | 无需额外配置 |
| **全球CDN** | 访问速度中等 |

---

## 📋 部署前准备

1. 准备好的H5游戏文件（在 `h5` 文件夹中）
2. 浏览器打开 [app.netlify.com](https://app.netlify.com)

---

## 🚀 详细部署步骤

### 第一步：注册Netlify账号

1. 访问 [app.netlify.com](https://app.netlify.com)
2. 点击「Sign up」
3. 选择注册方式：
   - **GitHub账号**（推荐）
   - **GitLab账号**
   - **邮箱注册**（填写邮箱和密码）
4. 完成验证邮箱

### 第二步：拖拽上传文件

1. 登录Netlify后，页面中央有「Drop to deploy」区域
2. 打开本地文件资源管理器
3. 进入 `h5` 文件夹
4. **全选所有文件**：
   - Windows: `Ctrl + A`
   - Mac: `Command + A`
5. 将选中的文件**拖拽**到Netlify的「Drop to deploy」区域
6. 等待上传完成（约1-2分钟，视文件大小）

### 第三步：等待部署

1. 上传后会自动开始部署
2. 页面会显示部署进度
3. 部署成功后会自动跳转到项目页面

### 第四步：获取访问链接

1. 项目页面顶部显示分配给你的URL：
   ```
   https://随机名.netlify.app
   ```
2. 点击「Visit site」按钮测试访问
3. 如果满意，可以修改项目名称

### 第五步：修改免费域名（可选）

1. 点击「Site settings」
2. 点击「Change site name」
3. 输入你想要的名称，如：`shanhai-game`
4. 确认后获得新链接：
   ```
   https://shanhai-game.netlify.app
   ```

---

## 📱 手机访问测试

1. 打开手机浏览器
2. 输入你的Netlify链接
3. 测试游戏是否正常运行

---

## 🔄 更新游戏内容

### 方法1：重新拖拽

1. 修改本地 `h5` 文件夹中的内容
2. 重新拖拽所有文件到Netlify
3. 自动重新部署

### 方法2：通过GitHub（推荐）

1. 在GitHub创建仓库
2. 上传 `h5` 文件到仓库
3. 在Netlify中「New site from Git」
4. 选择该仓库并部署
5. 以后只需 `git push` 即可更新

---

## ⚠️ 常见问题

### Q1: 部署后页面空白？

**检查项**：
1. 确认 `index.html` 在上传文件的根目录
2. 确认所有文件夹（assets、sprites）都上传了
3. 检查浏览器控制台错误

### Q2: 国内访问很慢？

**原因**：Netlify服务器在国外

**解决**：
- 这是正常现象
- 国内访问通常5-10秒可加载
- 资源文件（图片/音频）较大时会更慢

### Q3: 如何绑定自定义域名？

1. Site settings → Domain management → Add custom domain
2. 输入你的域名
3. 按提示配置DNS记录
4. Netlify提供免费SSL证书

---

## 💰 费用说明

| 项目 | 免费额度 |
|------|---------|
| 带宽 | 100GB/月 |
| 存储 | 无限 |
| 协作者 | 3人 |
| 构建时间 | 300分钟/月 |

**超出后**：按使用量计费，小规模使用基本免费

---

## 📞 获取帮助

- Netlify帮助中心：https://docs.netlify.com/
- Netlify社区：https://community.netlify.com/

---

祝你部署成功！🎮