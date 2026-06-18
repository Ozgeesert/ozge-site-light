cd /Users/ozgebuyuktorun/Downloads/ozge-site

# 1) Prisma 7 kurulumunu ve lockfile'ı temizle
rm -rf node_modules apps/api/node_modules apps/web/node_modules package-lock.json
npm cache clean --force

# 2) Prisma'yı bu reponun yazıldığı sürüme sabitle (CLI ve client AYNI sürüm olmalı)
npm install -w @ozge/api -D prisma@5.22.0
npm install -w @ozge/api @prisma/client@5.22.0

# 3) client'ı üret
cd apps/api
npx prisma generate