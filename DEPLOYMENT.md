# 应用部署指南

本指南将帮助您将 React TypeScript 应用部署到 Vercel 或 Netlify 平台。

## 前置条件

1. 确保您已安装所有依赖：
   ```bash
   npm install
   ```

2. 确保应用可以正常构建：
   ```bash
   npm run build
   ```

## Vercel 部署

### 方法一：通过 Vercel CLI

1. 安装 Vercel CLI：
   ```bash
   npm i -g vercel
   ```

2. 在项目根目录下运行：
   ```bash
   vercel
   ```

3. 按照提示进行配置：
   - 选择项目范围（个人或团队）
   - 确认项目设置
   - 配置构建命令（默认为 `npm run build`）
   - 配置输出目录（默认为 `build`）

4. 部署完成后，您将获得一个预览链接

### 方法二：通过 Vercel 网站界面

1. 访问 [Vercel 官网](https://vercel.com) 并登录
2. 点击 "New Project" 按钮
3. 导入您的 Git 仓库或上传项目文件夹
4. 配置项目设置：
   - Framework Preset: `Create React App`
   - Build Command: `npm run build`
   - Output Directory: `build`
5. 点击 "Deploy" 按钮

## Netlify 部署

### 方法一：通过 Netlify CLI

1. 安装 Netlify CLI：
   ```bash
   npm i -g netlify-cli
   ```

2. 在项目根目录下运行：
   ```bash
   netlify init
   ```

3. 按照提示进行配置：
   - 创建新站点或连接到现有站点
   - 配置团队和站点名称
   - 配置构建命令（默认为 `npm run build`）
   - 配置发布目录（默认为 `build`）

4. 部署应用：
   ```bash
   netlify deploy --prod
   ```

### 方法二：通过 Netlify 网站界面

1. 访问 [Netlify 官网](https://netlify.com) 并登录
2. 点击 "New site from Git" 按钮
3. 选择您的 Git 提供商并连接仓库
4. 配置构建设置：
   - Build command: `npm run build`
   - Publish directory: `build`
5. 点击 "Deploy site" 按钮

## 部署后配置

### 环境变量

如果您的应用需要环境变量，请确保在部署平台上正确配置：

1. 在 Vercel 中：
   - 进入项目设置
   - 点击 "Environment Variables"
   - 添加所需的环境变量

2. 在 Netlify 中：
   - 进入 Site settings > Build & deploy > Environment
   - 添加所需的环境变量

### 自定义域名

1. 在 Vercel 中：
   - 进入项目设置
   - 点击 "Domains"
   - 添加您的自定义域名

2. 在 Netlify 中：
   - 进入 Site settings > Domain management
   - 添加您的自定义域名

## 常见问题

### 构建失败

1. 检查 package.json 中的构建脚本是否正确
2. 确保所有依赖都已正确安装
3. 检查 TypeScript 配置是否有错误

### 路由问题

对于 React Router 或其他路由库，您可能需要配置重定向规则：

1. 在 Vercel 中：
   - 创建 `vercel.json` 文件：
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```

2. 在 Netlify 中：
   - 创建 `netlify.toml` 文件：
   ```toml
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

## 自动化部署

### 使用 GitHub Actions

您可以创建一个 GitHub Actions 工作流，在每次推送到主分支时自动部署：

1. 在项目根目录下创建 `.github/workflows/deploy.yml` 文件
2. 根据您的部署平台配置工作流

### Vercel 自动部署

1. 将您的代码推送到 GitHub
2. 在 Vercel 中导入 GitHub 仓库
3. Vercel 会在每次推送时自动部署

### Netlify 自动部署

1. 将您的代码推送到 GitHub
2. 在 Netlify 中连接 GitHub 仓库
3. Netlify 会在每次推送时自动部署

## 性能优化

1. 使用代码分割减少初始加载时间
2. 优化图片和资源
3. 启用 Gzip 压缩
4. 使用 CDN 加速静态资源

## 监控与分析

1. 设置性能监控工具（如 Vercel Analytics 或 Netlify Analytics）
2. 配置错误报告系统
3. 设置警报以应对部署问题

祝您部署顺利！如果您遇到任何问题，请参考相应平台的官方文档或联系支持团队。
