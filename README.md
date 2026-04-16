# 📋 TaskFlow — Görev Yöneticisi

![TaskFlow Banner](https://via.placeholder.com/800x200/141416/7C3AED?text=TaskFlow+Görev+Yöneticisi)

Eğitim projesi kapsamında ReactJS ve Tailwind CSS kullanılarak geliştirilmiş, tam CRUD özellikli modern bir görev yöneticisi uygulaması.

---

## 🚀 Canlı Demo

🔗 **[taskflow-demo.netlify.app](https://your-project.netlify.app)** *(Netlify linki buraya gelecek)*

---

## 📸 Ekran Görüntüsü

> *(Projeyi çalıştırdıktan sonra ekran görüntüsü buraya eklenecek)*

---

## ✨ Özellikler

| İşlem | Açıklama |
|-------|----------|
| ➕ **Ekle** | Başlık, açıklama, öncelik, kategori ve bitiş tarihi ile yeni görev ekle |
| 📋 **Listele** | Tüm görevleri filtrele, ara ve sırala |
| ✏️ **Güncelle** | Mevcut görevi düzenle |
| 🗑️ **Sil** | Onay mekanizması ile güvenli silme |
| ✅ **Tamamla** | Görevi tamamlandı olarak işaretle |

### Ek Özellikler
- 🔍 Anlık arama
- 🏷️ Kategori filtresi (İş, Kişisel, Alışveriş, Sağlık, Diğer)
- ⚡ Öncelik seviyeleri (Düşük / Orta / Yüksek)
- 📅 Bitiş tarihi ve geri sayım
- 📊 İlerleme istatistikleri
- 💾 LocalStorage ile veri kalıcılığı
- 🌙 Karanlık tema

---

## 🛠️ Kullanılan Teknolojiler

- **ReactJS** (v18) — UI kütüphanesi
- **Vite** — Hızlı geliştirme ortamı
- **Tailwind CSS** (v3) — Utility-first CSS
- **UUID** — Benzersiz ID üretimi
- **Google Fonts** — Syne & DM Sans fontları

---

## 📁 Proje Yapısı

```
task-manager/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/          # Yeniden kullanılabilir bileşenler
│   │   ├── TaskCard.jsx     # Tekil görev kartı
│   │   ├── TaskForm.jsx     # Ekle/Güncelle formu
│   │   ├── SearchBar.jsx    # Arama bileşeni
│   │   ├── FilterBar.jsx    # Filtre & sıralama
│   │   └── StatsBar.jsx     # İstatistik özeti
│   ├── pages/
│   │   └── HomePage.jsx     # Ana sayfa (CRUD logic)
│   ├── interfaces/
│   │   └── Task.js          # Veri modeli & sabitler
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## ⚙️ Kurulum

### Gereksinimler
- Node.js v18+
- npm v9+

### Adımlar

```bash
# 1. Repoyu klonla
git clone https://github.com/KULLANICI_ADIN/task-manager.git

# 2. Proje klasörüne gir
cd task-manager

# 3. Bağımlılıkları yükle
npm install

# 4. Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcında `http://localhost:5173` adresini aç.

---

## 📦 Build & Deploy

```bash
# Production build al
npm run build

# Build'i önizle
npm run preview
```

### Netlify'a Deploy Et

1. [netlify.com](https://netlify.com) adresine git ve üye ol
2. **"Add new site" → "Import an existing project"** seç
3. GitHub reponuzu bağla
4. Build ayarları:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. **"Deploy site"** butonuna tıkla ✅

---

## 📖 Proje Hakkında

Bu proje, Web Geliştirme JavaScript eğitimi kapsamında hazırlanmıştır.
Proje gereksinimlerini karşılar:

- [x] ReactJS framework kullanımı
- [x] Tailwind CSS entegrasyonu
- [x] `Components/`, `Pages/`, `Interfaces/` klasör yapısı
- [x] Ekle, Listeleme, Güncelleme, Silme (CRUD) işlemleri
- [x] GitHub'a yükleme
- [x] Netlify ile yayına alma

---

## 👤 Geliştirici

**Adınız Soyadınız**  
GitHub: [@kullanici_adin](https://github.com/kullanici_adin)
