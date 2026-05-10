#!/bin/bash

# 番茄钟快速启动脚本

echo "🍅 番茄钟快速启动脚本"
echo "========================"

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 检测到未安装 Node.js"
    echo ""
    echo "请先安装 Node.js："
    echo "1. 访问 https://nodejs.org/"
    echo "2. 下载并安装 LTS 版本"
    echo "3. 安装后重新运行此脚本"
    echo ""
    echo "或者使用以下命令安装 Homebrew（macOS）："
    echo "/bin/bash -c \"\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
    echo "brew install node"
    exit 1
fi

# 检查 npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm 未安装，请检查 Node.js 安装"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"
echo "✅ npm 版本: $(npm --version)"
echo ""

# 进入项目目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "📦 正在安装依赖..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ 依赖安装失败"
    exit 1
fi

echo ""
echo "🚀 启动开发模式..."
echo "应用将在几秒后打开..."
echo ""

# 启动开发模式
npm run dev