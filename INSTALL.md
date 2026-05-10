# 安装指南 📦

## 当前状态
系统尚未安装 Node.js，需要先进行安装。

## 安装步骤

### 1. 安装 Homebrew（macOS 包管理器）

打开终端，运行以下命令：
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

如果遇到网络问题，可以尝试：
- 使用镜像源
- 或者手动下载安装包

### 2. 使用 Homebrew 安装 Node.js

安装完 Homebrew 后，运行：
```bash
brew install node
```

### 3. 验证安装

安装完成后，验证：
```bash
node --version
npm --version
```

### 4. 运行番茄钟

现在可以运行：
```bash
cd /Users/tangjiye/Desktop/番茄
./quick-start.sh
```

## 替代方案

### 直接下载 Node.js
1. 访问 https://nodejs.org/
2. 下载 LTS 版本
3. 运行安装包
4. 重启终端
5. 运行 `./quick-start.sh`

### 使用 NVM（Node Version Manager）
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bash_profile
nvm install --lts
nvm use --lts
```

## 故障排除

### 问题：权限错误
```bash
sudo chown -R $(whoami) $(brew --prefix)/*
```

### 问题：npm 权限
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bash_profile
source ~/.bash_profile
```

### 问题：端口占用
```bash
lsof -i :3000
kill -9 <PID>
```

## 手动编译版本

如果自动启动有问题，可以手动构建：

```bash
# 安装依赖
npm install

# 构建主进程
npm run build:main

# 构建渲染进程
npm run build:renderer

# 启动应用
npm start
```

## 获取帮助

如果遇到问题：
1. 查看 `README.md`
2. 查看 `TODO.md`
3. 检查系统版本和架构
4. 确保有足够的磁盘空间（至少 1GB）