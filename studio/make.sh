#!/bin/bash
# bash make.sh episodes/NAME  -> renders both halves in parallel, then joins to final.mp4 (about 12-18 min). Run in the background.
D=$1; rm -f $D/part*.mp4 $D/tmp*.mp4 $D/final.mp4
python3 render.py $D part 0 2 > $D/r0.log 2>&1 & A=$!
python3 render.py $D part 1 2 > $D/r1.log 2>&1 & B=$!
wait $A && wait $B && python3 render.py $D join > $D/join.log 2>&1 && echo DONE >> $D/join.log || echo FAILED >> $D/join.log
