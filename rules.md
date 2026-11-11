# Yemek Seçim Kuralları

## Haftalık seçim
- Plan Pazartesi'den Pazar'a sırayla oluşturulur.
- Her gün için seçim `2`, `3` veya `none` değerlerinden biri olur.
- `none` seçilen gün için yemek oluşturulmaz ve hiçbir yemeğin haftalık kullanım sayacı artmaz.
- `2` seçimi: 1 main seçilir; seçilen main `canSA` ise helper seçilmez, değilse 1 helper eklenir.
- `3` seçimi: `canSA` değeri `true` olan bir main tek başına seçilir. Aksi durumda 1 main + 1 helper + 1 side oluşturulur; bu main yemeğin `canHaveSide` değeri `true` olmalıdır.
- Daha önceki günlerde seçilmiş yemeklerin kullanım sayıları sonraki günlerin aday havuzunu etkiler.
- Seçim, yalnızca o gün için geçerli olan adaylar arasından rastgele yapılır.

## Haftalık tekrar sınırları
- `main` rolündeki yemek haftada en fazla **1 kez** seçilebilir.
- Yalnızca `helper` rolündeki yemek haftada en fazla **2 kez** seçilebilir.
- Her yemek seçildiğinde kullanım sayacı artırılır. Sınırına ulaşan yemek sonraki seçimlerde aday olamaz.
- Yeni bir haftalık plan oluşturulurken kullanım sayaçları sıfırdan başlatılır; `meals` kaynağındaki nesneler değiştirilmez.

## Yemek nesnesindeki boolean alanları
- `canCombine`: Yemeğin aynı menüde başka bir yemekle kombinasyona girmesine izin verir.
- `canHaveSide`: Yemeğin yanına ayrıca bir yardımcı/yan yemek eklenmesine izin verir.
- `canSA` (*can stand alone*): Main yemeğin tek başına seçilebilmesine izin verir. Bu özel durum hem 2 hem 3 seçimi için geçerlidir; `true` ise helper veya side eklenmez.
- `side` rolü tek başına kullanılır; side yemeğine ikinci bir rol atanmaz.
- Bu alanlar `false` ise ilgili kombinasyon veya tek başına seçim yapılmaz.

## Henüz kesinleşmemiş yemek kuralları
- Hem `main` hem `helper` rolü olan yemeklerin tekrar sınırında hangi rol üzerinden sayılacağı henüz belirlenmedi.
- Geçerli kombinasyon kalmadığında planın nasıl ele alınacağı henüz belirlenmedi.
