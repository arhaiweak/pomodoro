#!/bin/bash

# 自动安装 Node.js 和 Homebrew 脚本

echo "🚀 自动安装脚本开始..."
echo "========================"

# 检查是否已经有 Node.js
if command -v node &> /dev/null; then
    echo "✅ Node.js 已安装: $(node --version)"
    if command -v npm &> /dev/null; then
        echo "✅ npm 已安装: $(npm --version)"
        echo ""
        echo "🎉 环境已就绪！可以直接运行番茄钟："
        echo "   cd /Users/tangjiye/Desktop/番茄"
        echo "   ./quick-start.sh"
        exit 0
    fi
fi

# 安装 Homebrew
echo "📦 安装 Homebrew..."
echo "=================="

# 设置临时目录
TEMP_DIR=$(mktemp -d)
cd "$TEMP_DIR"

# 下载 Homebrew 安装脚本
curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh -o install.sh

# 如果 GitHub 访问失败，尝试 Gitee 镜像
if [ ! -s install.sh ]; then
    echo "GitHub 访问失败，尝试 Gitee 镜像..."
    curl -fsSL https://gitee.com/cunkai/HomebrewCN/raw/master/Homebrew.sh -o install.sh
fi

# 如果还是失败，提示手动安装
if [ ! -s install.sh ]; then
    echo "❌ 无法下载 Homebrew 安装脚本"
    echo ""
    echo "请手动安装："
    echo "1. 打开浏览器访问：https://brew.sh/"
    echo "2. 复制官网安装命令"
    echo "3. 在终端运行"
    exit 1
fi

# 给执行权限
chmod +x install.sh

# 询问是否继续
echo ""
echo "⚠️  Homebrew 需要管理员权限"
echo "   请输入你的电脑密码（输入时不显示）"
echo ""

# 尝试安装（需要用户交互）
/bin/bash install.sh

# 检查安装是否成功
if command -v brew &> /dev/null; then
    echo ""
    echo "✅ Homebrew 安装成功！"
    brew --version
else
    echo ""
    echo "❌ Homebrew 安装失败"
    echo "请尝试手动安装："
    echo "/bin/bash -c \"\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
    exit 1
fi

# 清理临时文件
rm -rf "$TEMP_DIR"

echo ""
echo "📦 安装 Node.js..."
echo "=================="

# 使用 Homebrew 安装 Node.js
brew install node

# 检查安装
if command -v node &> /dev/null && command -v npm &> /dev/null; then
    echo ""
    echo "🎉 安装完成！"
    echo "Node.js 版本: $(node --version)"
    echo "npm 版本: $(npm --version)"
    echo ""
    echo "🍅 现在可以运行番茄钟了："
    echo "   cd /Users/tangjiye/Desktop/番茄"
    echo "   ./quick-start.sh"
else
    echo ""
    echo "❌ Node.js 安装失败"
    exit 1
fi