# 快速启动指南 🍅

## 方式一：使用快速启动脚本（推荐）

1. 打开终端
2. 进入项目目录：
   ```bash
   cd /Users/tangjiye/Desktop/番茄
   ```
3. 运行快速启动脚本：
   ```bash
   ./quick-start.sh
   ```

## 方式二：手动启动

1. 打开终端
2. 进入项目目录：
   ```bash
   cd /Users/tangjiye/Desktop/番茄
   ```
3. 安装依赖：
   ```bash
   npm install
   ```
4. 启动开发模式：
   ```bash
   npm run dev
   ```

## 注意事项

1. **Node.js 环境**：首次运行需要先安装 Node.js（LTS 版本）
   - 下载地址：https://nodejs.org/
   - macOS 也可以使用 Homebrew：`brew install node`

2. **启动过程**：
   - 首次安装依赖可能需要几分钟
   - 编译过程会自动开始
   - 应用窗口会自动打开

3. **常见问题**：
   - 如果提示 "command not found: npm"，请检查 Node.js 安装
   - 如果权限问题，使用 `sudo npm install`（不推荐，请使用正确权限安装 Node.js）

## 功能快捷键

启动后可以使用以下快捷键：
- `空格键`：播放/暂停
- `Shift + R`：重置计时器
- `Shift + F`：专注模式
- `N`：下一个任务
- `P`：上一个任务
- `A`：添加任务
- `S`：查看统计
- `E`：打开设置
- `F1`：显示快捷键帮助

## 联系支持

如果遇到问题，请查看：
- `README.md` - 完整文档
- `TODO.md` - 开发计划
- `build.sh` - 构建脚本