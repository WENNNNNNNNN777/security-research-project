# 🚀 PANDUAN DEPLOYMENT KE GITHUB PAGES

## LANGKAH 1: Persiapan GitHub

1. **Buat Akun GitHub** (jika belum punya)
   - Kunjungi https://github.com
   - Sign up dengan email

2. **Buat Repository Baru**
   - Klik tombol "+" di kanan atas
   - Pilih "New repository"
   - Isi:
     - Repository name: `security-research-project`
     - Description: "Website penelitian keamanan digital"
     - Public: ✅ (agar bisa diakses via GitHub Pages)
     - Add README: ✅
   - Klik "Create repository"

## LANGKAH 2: Upload File ke GitHub

### Metode 1: Via GitHub Website
1. Masuk ke repository yang baru dibuat
2. Klik "Add file" → "Upload files"
3. Drag & drop semua file dari proyek:
   - index.html
   - article1.html, article2.html, article3.html
   - styles.css
   - tracking.js
   - README.md
   - admin-panel.html
   - DEPLOYMENT-GUIDE.md
4. Klik "Commit changes"

### Metode 2: Via Git Command Line (Advanced)
```bash
# Clone repository
git clone https://github.com/username/security-research-project.git
cd security-research-project

# Copy semua file ke folder ini
# (Salin semua file HTML, CSS, JS ke folder ini)

# Commit dan push
git add .
git commit -m "Initial commit: Security research website"
git push origin main