#!/usr/bin/env bash
set -e
PORT="${1:-8765}"
cd "$(dirname "$0")"
echo "🚀 正在启动《Papers, Please! 请出示论文》本地审稿台 -> http://localhost:${PORT}"
echo "📱 手机与电脑在同一 Wi-Fi 下，可直接用手机浏览器访问电脑局域网 IP:${PORT} 单手试玩！"
echo "按 Ctrl+C 可随时停止服务。"
(sleep 0.6 && open "http://localhost:${PORT}") >/dev/null 2>&1 &
python3 -m http.server "${PORT}"
