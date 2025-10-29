for f in *.png; do
  echo "Converting $f"
  ff=${f%????}  
  echo "no ext ${ff}"
  /Users/davidperafan/Downloads/libwebp-1.2.1-mac-10.15/bin/cwebp -q 75 -m 6 "$(pwd)/${f}" -o "${ff}.webp"
done