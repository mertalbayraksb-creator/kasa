# Kararlar — KASA
> Sadece aktif kararlar burada durur. Değişen ve iptal edilen kararlar arsiv/kararlar-arsiv.md dosyasında.
> Son temizlik: 2026-12-31

## K-001 · Özet kartında iş, kişisel hesaptan ayrı gösterilir
- Tarih: 2026-12-30 · Durum: aktif
- Neden: kredi kartı ve kişisel hesap, işin gelir-gideriyle karışmasın.
- Kapsam: Özet kartı iki sayfa, yana kaydırılır: Genel ve İş (yalnız iş alanları). `index.html` → `vOzet`, `bizStats`.

## K-002 · Grafik yok; tasarım sade ve ilk bakışta anlaşılır olur
- Tarih: 2026-12-30 · Durum: aktif
- Neden: kolay kullanım, kullanıcı uygulamayı kendiliğinden öğrenebilsin. Köklü değişiklik değil, yüzeysel güncelleme.
- Kapsam: "Son 6 ay" grafiği kaldırıldı. Ana eylemler beyaz dolu düğme, ekleme düğmeleri çerçeveli.

## K-003 · Uygulama rengi siyah tonları
- Tarih: 2026-12-30 · Durum: aktif
- Neden: kullanıcı tercihi.
- Kapsam: `:root` renkleri, theme-color, manifest, ikonlar. Vurgu tek renk (beyaz). Yeşil, sarı ve kırmızı yalnız anlam için kullanılır.

## K-004 · Ana sayfalar arasında yana kaydırarak geçilir
- Tarih: 2026-12-31 · Durum: aktif
- Neden: her seferinde alt menüye dokunmadan, daha hızlı ve rahat geçiş.
- Kapsam: sıra alt menü ile aynı (Özet, Kayıtlar, İş, Kişisel). Kendi içinde yana kayan alanlar (`.hs`, `.chips`) öncelikli.
