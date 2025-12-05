# React TypeScript 任务管理应用

这是一个使用 React 18+、Hooks、Context API、styled-components 和 TypeScript 构建的任务管理系统。

## 功能特点

- 使用 React 18+ 和 Hooks 进行组件开发
- 使用 TypeScript 提供类型安全
- 使用 Context API 进行状态管理
- 使用 styled-components 进行样式管理
- 实现了主题切换功能（亮色/暗色主题）
- 实现了用户登录/登出功能

### 任务管理功能

- **任务操作**：添加、编辑、删除任务
- **任务状态**：待办、进行中、已完成状态切换
- **任务优先级**：高、中、低优先级标记
- **任务标签**：支持自定义标签分类
- **数据持久化**：使用浏览器本地存储（localStorage）
- **数据导入/导出**：支持 JSON 格式的数据导入导出
- **搜索与筛选**：
  - 实时搜索任务标题、描述和标签
  - 按状态、优先级、标签筛选
  - 按创建时间、优先级、截止日期排序
- **用户体验**：
  - 响应式设计（移动端适配）
  - 拖拽排序任务
  - 快捷键支持（Ctrl+K 打开搜索）
  - 加载状态和错误处理

## 技术栈

- React 18+
- TypeScript
- styled-components
- Context API

## 开始使用

1. 安装依赖：
   ```bash
   npm install
   ```

2. 启动开发服务器：
   ```bash
   npm start
   ```

3. 在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看应用。

## 项目结构

```
react-ts-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Content.tsx
│   │   ├── Counter.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── LoginForm.tsx
│   │   ├── TaskForm.tsx
│   │   ├── TaskItem.tsx
│   │   ├── TaskList.tsx
│   │   ├── SearchBar.tsx
│   │   ├── FilterSortPanel.tsx
│   │   └── ImportExportPanel.tsx
│   ├── contexts/
│   │   ├── ThemeContext.tsx
│   │   ├── UserContext.tsx
│   │   └── TaskContext.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── index.css
│   └── index.tsx
├── package.json
├── tsconfig.json
└── README.md
```

## 使用说明

1. 点击右上角的太阳/月亮图标可以切换主题。
2. 点击"登录"按钮可以打开登录表单（任意邮箱和密码组合都可以登录）。
3. 登录后可以访问任务管理功能：
   - 点击"添加任务"创建新任务
   - 使用搜索栏快速查找任务
   - 使用筛选与排序面板筛选和排序任务
   - 点击任务卡片上的按钮编辑、删除或更改任务状态
   - 使用导入/导出功能备份或恢复任务数据
   - 使用快捷键 Ctrl+K 快速聚焦到搜索框

## 开发说明

- 所有组件都使用 TypeScript 编写，提供类型安全。
- 使用 Context API 管理全局状态（主题、用户信息和任务数据）。
- 使用 styled-components 管理样式，支持主题切换。
- 遵循 React Hooks 最佳实践。
- 任务数据存储在浏览器的 localStorage 中，刷新页面后数据不会丢失。
