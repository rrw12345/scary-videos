#!/bin/bash
# Run once per fresh workspace, from the studio folder.
set -e
pip install --break-system-packages -q kokoro-onnx soundfile opencv-python-headless playwright pillow scipy numpy 2>&1 | grep -i "^error" || true
npm install --no-audit --no-fund --silent
mkdir -p models; B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s models/kokoro.onnx ] || curl -sSfL -o models/kokoro.onnx $B/kokoro-v1.0.int8.onnx
[ -s models/voices.bin ] || curl -sSfL -o models/voices.bin $B/voices-v1.0.bin
ls /usr/bin/google-chrome* /usr/bin/chromium* 2>/dev/null || true; which ffmpeg; echo READY
