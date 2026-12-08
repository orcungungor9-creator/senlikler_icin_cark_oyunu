# 🎡 Çarkıfelek — Yarışma Ekranı

**Pamukkale Üniversitesi Yazılım Geliştirme Topluluğu** Bahar Şenlikleri etkinliği için geliştirilmiş, kurulum gerektirmeyen interaktif yarışma ekranı uygulaması.

Standdaki fiziksel çark ile senkronize çalışacak şekilde tasarlanmıştır: yarışmacı çarkı çevirir, moderatör gelen puanı ve kategoriyi alt kontrol çubuğundan seçerek soruyu ekrana yansıtır.

---

## ✨ Özellikler

- **📚 Geniş Soru Havuzu:** 16 farklı kategoride toplam **738 soru** (sorular soruldukça havuzdan düşer, tekrar etmez).
- **🎯 Stand & Etkinlik Odaklı Akış:**
  - Her yarışmacı için **3 çevirme hakkı**.
  - Hızlı puan seçimi (`100` – `500` arası hazır değerler veya manuel giriş).
  - **Soru Değiştirme Hakkı:** Oyun başına 1 kez aynı kategoriden farklı bir soru çekebilme (`🔄 DEĞİŞTİR`).
  - **Tekrar Seçim Kilidi:** Aynı kategorinin bir oyunda birden fazla kez seçilmesini önleyen aç/kapa kontrolü.
  - **Özel Dilimler:** Tek tıkla tam ekran **İFLAS** (puan sıfırlama) ve **PAS** (-1 hak) efektleri.
- **🎁 Oyun Sonu & Ödül Ekranı:**
  - Haklar bittiğinde final skorunu ve **1000 puan barajına** göre ödül kazanım durumunu gösterir.
  - Topluluğun WhatsApp ve Instagram hesaplarına yönlendiren QR kodlarını ekranda sergiler.
- **⚙️ Gelişmiş Yönetim Paneli (`F2` veya ⚙️):**
  - **7 Farklı Tema:** Açık (Bahar), Koyu (Gece), Ultra Koyu, Okyanus, Günbatımı, Portakal ve Domates (seçim `localStorage` ile hatırlanır).
  - **Test Modu:** Puanı ve kalan hakkı etkilemeden deneme sorusu yansıtma.
  - Kalan hak ve puana manuel müdahale, cevabı zorla gösterme, tahtayı temizleme ve oyunu sıfırlama.
  - Moderatör için aktif soru ve doğru cevap önizlemesi.
- **🌸 Bahar Şenliği Görsel Efektleri:** Canvas tabanlı sakura yaprağı yağmuru, doğru cevaplarda konfeti animasyonu, dönen çiçek dekorasyonu ve glassmorphism arayüz.

---

## 📂 Soru Kategorileri

| Kategori | Soru Sayısı | Kategori | Soru Sayısı |
| :--- | :---: | :--- | :---: |
| Tarih | 51 | Botanik | 49 |
| Felsefe | 50 | Tekstil | 49 |
| Bilim | 50 | Araba | 49 |
| Din | 50 | Yazılım | 30 |
| Matematik | 50 | Vücut Geliştirme | 30 |
| Kimya | 50 | Sağlık (Tıp) | 30 |
| Genel Kültür | 50 | | |
| Teknoloji | 50 | | |
| Futbol | 50 | | |
| Basketbol | 50 | **Toplam** | **738** |

---

## 🚀 Kurulum ve Kullanım

Uygulama saf **HTML, CSS ve Vanilla JavaScript** ile yazılmıştır; herhangi bir sunucu, derleme aracı veya bağımlılık gerektirmez.

1. Depoyu indirin veya klonlayın:
   ```bash
   git clone <repo-url>
   ```
2. `board.html` dosyasını herhangi bir modern web tarayıcısında (Chrome, Edge, Firefox vb.) açın.
3. Tam ekran moduna geçmek için tarayıcıda `F11` tuşuna basabilirsiniz.

### Moderatör Kontrolleri

- **Soru Gönderme:** Alt bardan puanı ve kategoriyi seçip **SORUYU GÖNDER** butonuna basın.
- **Cevaplama:** Yarışmacının seçtiği şıkka tıklayın. Doğru cevapta puan eklenir ve konfeti patlar; yanlış cevapta doğru şık yanıp sönerek gösterilir.
- **Sonraki Tur:** **🧹 TAHTAYI TEMİZLE** butonu ile bir sonraki soruya geçin.
- **Gelişmiş Ayarlar:** Sağ üstteki `⚙️` butonuna tıklayın veya klavyeden **`F2`** tuşuna basın.

---

## 🗂️ Proje Yapısı

```text
├── board.html      # Ana yarışma ekranı ve arayüz iskeleti
├── board.js        # Oyun mantığı, durum yönetimi, tema ve sakura/konfeti efektleri
├── questions.js    # 16 kategori ve 738 sorudan oluşan soru havuzu
├── styles.css      # Tasarım, animasyonlar ve 7 farklı tema stili
├── logo_ust.jpg    # Üst başlık sol topluluk logosu
├── pau_logo.png    # Üst başlık sağ üniversite logosu
├── logo_yeni.jpg   # Oyun sonu ekranı topluluk logosu
├── photo.png       # Oyun sonu ekranı 1. QR kodu (WhatsApp)
└── new_qr.png      # Oyun sonu ekranı 2. QR kodu (Instagram)
```

---

## 🛠️ Özelleştirme

- **Soru Ekleme / Düzenleme:** `questions.js` dosyasındaki ilgili kategori dizisine `{ q: "...", options: { A: "...", B: "...", C: "...", D: "..." }, correct: "A" }` formatında yeni sorular ekleyebilirsiniz.
- **Logo ve QR Kodları:** Aynı dosya adlarını koruyarak ilgili görselleri değiştirmeniz yeterlidir.
- **Ödül Barajı:** Varsayılan ödül barajı `1000` puandır; `board.js` içinde `state.score >= 1000` satırından kolayca değiştirilebilir.

---

## 📄 Lisans

Bu proje **PAÜ Yazılım Geliştirme Topluluğu** Bahar Şenlikleri etkinliği kapsamında geliştirilmiştir. Topluluk etkinliklerinde ve eğitim amaçlı projelerde özgürce kullanılabilir ve geliştirilebilir.
