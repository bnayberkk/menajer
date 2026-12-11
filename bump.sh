#!/bin/sh
# Her yayında dosya sürümünü yeniler: telefon ve tarayıcı eski dosyayı önbellekten kullanmaz.
v=$(date +%Y%m%d%H%M)
sed -i -E "s/\.(js|css)\?v=[0-9]+/.\1?v=$v/g; s/Sürüm 1\.2 · [0-9-]+/Sürüm 1.2 · $(echo $v | cut -c5-8)-$(echo $v | cut -c9-12)/" index.html
sed -i -E "s/var C='menajer-[a-z0-9]+'/var C='menajer-$v'/" sw.js
