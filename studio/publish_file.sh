#!/bin/bash
# bash publish_file.sh episodes/NAME [afternoon]  -> puts final.mp4 on the "videos" (evening) or "afternoon" branch and prints its public link.
# The branch keeps only the newest video, so the repository stays small.
set -e
BR=${2:-videos}; case $BR in videos|afternoon) ;; *) echo 'branch must be videos or afternoon'; exit 1;; esac
D=$(basename $1); SRC=$(realpath $1/final.mp4); ROOT=$(git rev-parse --show-toplevel); URL=$(git -C $ROOT remote get-url origin)
T=$(mktemp -d); cd $T; git init -q -b $BR; git -C $T remote add origin $URL
git config user.name "$(git -C $ROOT config user.name)"; git config user.email "$(git -C $ROOT config user.email)"
mkdir videos; cp "$SRC" videos/$D.mp4; git add .; git commit -qm "Video: $D"; git push -q -f origin $BR
L=https://raw.githubusercontent.com/rrw12345/scary-videos/$BR/videos/$D.mp4
for i in 1 2 3 4 5 6; do sleep 5; S=$(curl -sIL -m 30 $L | grep -i '^content-length' | tail -1 | tr -dc 0-9); [ "$S" = "$(stat -c %s "$SRC")" ] && echo "LINK $L" && exit 0; done
echo "link not ready: $L"; exit 1
