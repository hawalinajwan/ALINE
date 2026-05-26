# 1. Masuk ke folder repo ALINE kamu

cd ALINE

# 2. Pastikan di branch develop dan terbaru

git checkout develop
git pull origin develop

# 3. Buat folder yang diperlukan

mkdir -p .github/ISSUE_TEMPLATE
mkdir -p docs

# 4. Salin semua file yang sudah didownload ke folder yang sesuai

# (sesuaikan dengan lokasi download di komputermu)

# 5. Commit sekaligus

git add .
git commit -m "docs: tambah CONTRIBUTING, PR template, issue template, dan panduan tim"

# 6. Push ke develop

git push origin develop
