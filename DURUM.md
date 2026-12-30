# Durum — KASA
> Son güncelleme: 2026-12-31 · DESKTOP-M0M7UK7 (VS Code oturumu)

## Şu an neredeyiz
KASA, iş ve kişisel gelir-giderin takip edildiği internetsiz bir PWA. Tek dosyadan oluşuyor (`index.html`), veri telefonda IndexedDB'de duruyor. Sürüm 1.3.2 GitHub Pages'te yayında (mertalbayraksb-creator.github.io/kasa). Repo public, `main`'e push = yayın.

## Son oturumda yapılanlar
- Özet kartı yana kaydırılıyor: **Genel** (her şey) ve **İş** (yalnız iş alanları; kişisel giderler ve kart ekstresi yok). Altta Genel/İş düğmeleri var, son bakılan sayfa `localStorage` `kasa-hs` ile hatırlanıyor. Kod: `bizStats()`, `heroSlide()`.
- "Son 6 ay" çubuk grafiği kaldırıldı (`chart()` silindi).
- Siyah tema: siyah zemin, #111 kartlar, beyaz vurgu (beyaz düğme, siyah yazı). İkon siyah zemin + beyaz ₺ oldu, Edge headless ile üretildi.
- Kart başlığındaki "+ Ekle" düğmeleri çerçeveli yapıldı, Kayıtlar filtresi kutusuz oldu.
- Önbellek `kasa-v3`'e yükseltildi.
- 1.3.0: ana sayfalar arasında yana kaydırarak geçiş (Özet → Kayıtlar → İş → Kişisel). Kod `index.html`'in `/* ana sayfalar arası kaydırma */` bölümünde. Kaydırma 60 px'ten kısaysa ya da dikey yönlüyse sayfa değişmez. `.hs`, `.chips` ve form alanlarında, ekran kenarından 20 px içinde başlayan kaydırmalarda da devreye girmez. Önbellek `kasa-v4`. Sahte dokunma olaylarıyla 8 senaryo denendi.
- 1.3.1: kart son ödeme hatası düzeltildi. Ekstre kesildiği ayla anılıyor; son ödeme günü kesim gününden küçük ya da eşitse sonraki aya düşüyor (`cardDue()`). Kart eklenmeden önce son ödemesi geçmiş ekstreler için uyarı çıkmıyor (`cardOld()`). Kart formunda canlı önizleme var. Yeni düzenli ödemede "Kredi kartı ödemesi" kategorisi gizlendi; mevcut olanlarda "Kartlarda da var" uyarısı çıkıyor. Önbellek `kasa-v5`. Not: eski `st[ym]` anahtarları taşınmadı (artık kesim ayı anlamında).
- 1.3.2: düzenli ödemede eklenme tarihinden önceye düşen gün gecikmiş sayılmıyor (`recOld()`). Başlangıç ayı bilerek geçmişe alındıysa sayılmaya devam ediyor. Kişisel'de bu satırlarda "eklenmeden önce" yazıyor ve düğme ikincil görünümde. Önbellek `kasa-v6`.
- Bu bilgisayarda git global kimliği yok; repo içinde yerel olarak GitHub noreply kimliği tanımlandı.

## Sıradaki adımlar
1. Telefonda: karta ait düzenli ödemeyi sil ("Kartlarda da var" uyarılı satır), kart son ödemesinin 4 Ocak göründüğünü kontrol et. Sayfa kaydırmasını (eşik 60 px), Genel/İş kartını, siyah temayı ve ikonu dene. Uygulamayı 1–2 kez kapatıp açmak gerekebilir.
2. KASA'yı hub `REGISTRY.md`'ye kaydet (TODO T-134).
3. Proje notlarını düzenle: `index.html`'deki not `CLAUDE.md`'ye işaret ediyor ama o dosya git'e girmiyor (`.gitignore`) ve bu bilgisayarda yok.

## Açık sorular / engeller
- Bütçedeki doluluk çubuğu kaldı. Grafik sayılırsa o da kaldırılacak.
- DURUM/KARARLAR/DERSLER repoda ve public (kullanıcı onayı, 2026-12-31). Bu dosyalara kişisel ya da finansal veri yazma.
- İş sayfası, birden fazla iş olduğunda hepsini toplu gösteriyor. İş başına ayrı sayfa istenirse eklenebilir.
- Özet kartı İş sayfasındayken kart üzerinde sola kaydırmak sonraki sayfaya geçmez (bilinçli: kartla sayfa geçişi karışmasın).
