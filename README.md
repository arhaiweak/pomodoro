# 番茄钟 - 专注工作，提高效率

一款基于 Electron + React + TypeScript 开发的现代化桌面番茄钟应用，帮助您更好地管理时间，提高工作效率。

## 功能特性

- 🍅 **标准番茄钟**：25分钟工作 + 5分钟休息（可自定义）
- 📝 **任务管理**：添加、编辑、删除任务，跟踪完成进度
- 📊 **数据统计**：显示每日和总体统计数据，可视化图表
- ⚙️ **灵活设置**：自定义时间、通知、主题等
- 🌓 **深色模式**：支持明暗主题切换
- 🔔 **系统通知**：时间结束时的桌面提醒
- 🎯 **任务选择**：为每个番茄钟选择特定任务
- 💾 **数据持久化**：所有数据保存在本地

## 技术栈

- **桌面框架**：Electron
- **前端框架**：React 18 + TypeScript
- **状态管理**：Zustand
- **样式框架**：Tailwind CSS
- **图标库**：Lucide React
- **日期处理**：date-fns
- **构建工具**：Vite

## 安装运行

### 前置要求

- Node.js 16.0 或更高版本
- npm 或 yarn

### 安装步骤

1. 克隆项目（如果适用）或进入项目目录
2. 安装依赖：

```bash
npm install
```

3. 启动开发模式：

```bash
npm run dev
```

这将启动主进程和渲染进程，并自动打开应用窗口。

### 构建应用

```bash
# 构建项目
npm run build

# 打包为可执行文件
npm run dist

# 打包特定平台
npm run dist:mac   # macOS
npm run dist:win   # Windows
npm run dist:linux # Linux
```

## 使用说明

### 基本使用

1. **选择任务**：在任务列表中选择一个任务
2. **开始计时**：点击"开始"按钮开始工作计时
3. **专注工作**：工作时间内保持专注
4. **休息时间**：工作结束后自动进入休息模式
5. **完成循环**：重复工作-休息循环

### 任务管理

- 添加新任务：设置任务标题、描述和预计番茄数
- 编辑任务：点击编辑按钮修改任务信息
- 删除任务：永久删除不需要的任务
- 标记完成：勾选已完成任务
- 进度跟踪：实时显示任务完成进度

### 设置选项

- **工作时间**：默认25分钟，可调整1-60分钟
- **休息时间**：短休息（5分钟）和长休息（15分钟）
- **自动开始**：工作/休息结束后自动开始下一个计时
- **通知设置**：启用/禁用系统通知和声音提醒
- **主题设置**：切换明暗主题

### 快捷键

- `Cmd/Ctrl + Shift + S`：显示/隐藏窗口
- `Cmd/Ctrl + Shift + F`：切换全屏模式

## 项目结构

```
番茄钟/
├── main/               # Electron 主进程
│   ├── main.js        # 主进程入口文件
│   └── preload.js     # 预加载脚本
├── renderer/          # React 渲染进程
│   ├── public/        # 静态资源
│   ├── src/
│   │   ├── components/ # React 组件
│   │   ├── store/      # Zustand 状态管理
│   │   ├── utils/      # 工具函数
│   │   ├── App.tsx     # 根组件
│   │   └── index.tsx   # 入口文件
│   └── tailwind.config.js
├── package.json        # 项目配置
└── README.md          # 说明文档
```

## 开发说明

### 开发环境

```bash
# 安装依赖
npm install

# 开发模式（自动热重载）
npm run dev

# 只构建主进程
npm run build:main

# 只构建渲染进程
npm run build:renderer
```

### 构建发布

```bash
# 构建所有平台
npm run dist

# 构建特定平台
npm run dist:mac    # macOS .dmg
npm run dist:win    # Windows .exe
npm run dist:linux  # Linux AppImage
```

## 数据存储

所有数据都保存在应用目录下的 `pomodoro-storage` LocalStorage 中：

- **任务数据**：任务列表和状态
- **会话记录**：每次番茄钟的完成记录
- **设置信息**：用户自定义设置
- **统计数据**：自动计算的统计信息

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License