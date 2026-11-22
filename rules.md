 ## Kurallar

## Haftalık seçim
- Plan Pazartesi'den Pazar'a sırayla oluşturulur.
- Her gün için seçim `2`, `3` veya `none` değerlerinden biri olur.
- `none` seçilen gün için yemek oluşturulmaz ve hiçbir yemeğin haftalık kullanım sayacı artmaz.
- `2` seçimi: 1 main seçilir; seçilen main `canSA` ise helper seçilmez, değilse 1 helper eklenir.
- `3` seçimi: `canSA` değeri `true` olan bir main tek başına seçilir. Aksi durumda 1 main + 1 helper + 1 side oluşturulur; bu main yemeğin `canHaveSide` değeri `true` olmalıdır.
- Daha önceki günlerde seçilmiş yemeklerin kullanım sayıları sonraki günlerin aday havuzunu etkiler.
- Seçim, yalnızca o gün için geçerli olan adaylar arasından rastgele yapılır.

## Seçim modları
- Kullanıcı haftalık seçimleri bir ön tanımlı modla veya manuel olarak belirleyebilir.
- Ön tanımlı mod seçildiğinde her günün menü tercihi moda göre ayarlanır:
- Manuel seçimde kullanıcı her gün için 2'li menü, 3'lü menü veya seçim yok tercihini ayrı ayrı belirler.
- Hangi mod kullanılırsa kullanılsın, yemekler haftalık seçim ve tekrar sınırı kurallarına göre oluşturulur.

## Haftalık tekrar sınırları
- `main` rolündeki yemek haftada en fazla **1 kez** seçilebilir.
- Yalnızca `helper` rolündeki yemek haftada en fazla **2 kez** seçilebilir.
- Yeni bir haftalık plan oluşturulurken kullanım sayaçları sıfırdan başlatılır.

## Yemek nesnesindeki boolean alanları
- `canCombine`: Yemeğin aynı menüde başka bir yemekle kombinasyona girmesine izin verir.
- `canHaveSide`: Yemeğin yanına ayrıca bir yardımcı/yan yemek eklenmesine izin verir.
- `canSA` (*can stand alone*): Main yemeğin tek başına seçilebilmesine izin verir. Bu özel durum hem 2 hem 3 seçimi için geçerlidir; `true` ise helper veya side eklenmez.
- Bu alanlar `false` ise ilgili kombinasyon veya tek başına seçim yapılmaz.

## Malzeme ve alışveriş listesi
- Haftalık planda seçilen yemeklerin malzemeleri ayrı bir Malzemeler ekranında gösterilir.
- Seçilen yemeklerde aynı malzeme birden fazla kez geçiyorsa tek satırda birleştirilir; miktarları toplanır.
- Kullanıcının eksik olduğunu belirlediği malzemeye Malzemeler ekranında tıklaması, o malzemeyi Alışveriş listesine ekler.
- Alışverişi tamamlanan malzeme listeden kaldırılır.



**** Tüm kurallar ve tasarım şimdilik bu şekilde ama aklıma yeni ekleyecek bir şey gelirse ekleyebilirim.
