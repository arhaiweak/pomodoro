#!/bin/bash

# 番茄钟构建脚本

echo "开始构建番茄钟应用..."

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    echo "错误：未找到Node.js，请先安装Node.js (https://nodejs.org/)"
    echo "安装完成后，请运行：npm install && npm run build"
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    echo "错误：未找到npm，请检查Node.js安装"
    exit 1
fi

# 安装依赖
echo "正在安装依赖..."
npm install

if [ $? -ne 0 ]; then
    echo "依赖安装失败"
    exit 1
fi

# 构建项目
echo "正在构建项目..."
npm run build

if [ $? -ne 0 ]; then
    echo "构建失败"
    exit 1
fi

echo "构建完成！"
echo "运行应用：npm start"
echo "打包应用：npm run dist"