export const meals = [
  {
    id: 1,
    name: "Hamburger",
    ingredient: [
      { name: "Dana kıyma", quantity: 300 },
      { name: "Hamburger ekmeği", quantity: 120 },
      { name: "Cheddar peyniri", quantity: 40 },
      { name: "Domates", quantity: 60 },
      { name: "Kırmızı soğan", quantity: 30 },
      { name: "Marul", quantity: 20 },
      { name: "Kornişon turşu", quantity: 30 },
      { name: "Ketçap", quantity: 20 },
      { name: "Sıvı yağ", quantity: 5 },
      { name: "Tuz", quantity: 2 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Kıymayı tuz ve karabiberle yoğurup iki eşit parçaya bölün; yaklaşık 1,5 cm kalınlığında köfteler hazırlayın. Tavayı veya ızgarayı iyice ısıtıp hafifçe yağlayın. Köfteleri her iki yüzü kızarıp içi pişene kadar yaklaşık 4-5 dakika pişirin. Son dakikada üzerlerine cheddar koyup eritin. Ekmekleri kesik yüzleri tavada hafifçe kızarana kadar ısıtın. Ekmeklerin arasına köfte, domates, soğan, marul ve turşuyu yerleştirip ketçapla servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 2,
    name: "Karışık Pizza",
    ingredient: [
      { name: "Un", quantity: 250 },
      { name: "Kuru maya", quantity: 3 },
      { name: "Tuz", quantity: 5 },
      { name: "Şeker", quantity: 5 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Domates sosu", quantity: 100 },
      { name: "Mozzarella", quantity: 125 },
      { name: "Hindi jambon", quantity: 50 },
      { name: "Mantar", quantity: 50 },
      { name: "Siyah zeytin", quantity: 25 },
      { name: "Kuru kekik", quantity: 1 }
    ],
    instructions: "Un, maya, tuz ve şekeri karıştırın. Ilık suyu ve zeytinyağını ekleyip pürüzsüz bir hamur olana kadar yoğurun; üzerini kapatıp yaklaşık 45 dakika mayalandırın. Fırını 220°C'ye ısıtın. Hamuru yaklaşık 30 cm çapında açıp domates sosunu yayın. Mozzarella, hindi jambon, ince dilimlenmiş mantar ve zeytini üzerine dağıtıp kekik serpin. Kenarları kızarıp peynir eriyene kadar yaklaşık 12-15 dakika pişirin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 3,
    name: "Izgara Et",
    ingredient: [
      { name: "Dana antrikot", quantity: 400 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Etleri pişirmeden önce oda sıcaklığında yaklaşık 20 dakika bekletin ve kâğıt havluyla kurulayın. Her iki yüzüne zeytinyağı sürüp tuz ve karabiber serpin. Izgarayı yüksek ateşte iyice ısıtın. Etleri kalınlıklarına ve tercih edilen pişme derecesine göre her yüzünü yaklaşık 2-4 dakika ızgarada pişirin. Servisten önce 5 dakika dinlendirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 4,
    name: "Pirinç Pilavı",
    ingredient: [
      { name: "Baldo pirinç", quantity: 180 },
      { name: "Arpa şehriye", quantity: 20 },
      { name: "Tereyağı", quantity: 25 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Tuz", quantity: 4 }
    ],
    instructions: "Pirinci birkaç kez yıkayıp süzün. Tencerede tereyağı ve zeytinyağını ısıtın; arpa şehriyeyi altın rengi olana kadar kavurun. Pirinci ekleyip 3-4 dakika kavurun. Sıcak suyu ve tuzu ekleyip kapağı kapatın. Kısık ateşte suyunu çekene kadar yaklaşık 15-18 dakika pişirin. Ocaktan alıp kapağı kapalı şekilde 10 dakika demlendirin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 5,
    name: "Bulgur Pilavı",
    ingredient: [
      { name: "Pilavlık bulgur", quantity: 150 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Biber salçası", quantity: 10 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Kuru nane", quantity: 1 }
    ],
    instructions: "Soğanı küçük küpler halinde doğrayın. Tencerede tereyağı ve zeytinyağını ısıtıp soğanı yumuşayana kadar kavurun. Domates ve biber salçasını ekleyip kokusu çıkana kadar karıştırın. Bulguru ekleyip 1-2 dakika kavurun. Sıcak suyu, tuzu, karabiberi ve naneyi ekleyin. Kapağı kapalı olarak kısık ateşte suyunu çekene kadar yaklaşık 15-20 dakika pişirin. Ocaktan alıp 10 dakika demlendirin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 6,
    name: "Salçalı Domatesli Makarna",
    ingredient: [
      { name: "Kuru makarna", quantity: 200 },
      { name: "Domates", quantity: 250 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Tuz", quantity: 3 },
      { name: "Kuru kekik", quantity: 1 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Makarnayı tuzlu kaynar suda paket üzerindeki süreye göre haşlayıp süzün. Domatesleri rendeleyin. Tavada zeytinyağını ısıtıp domates salçasını 1 dakika kavurun. Rendelenmiş domatesi ve ezilmiş sarımsağı ekleyip sos koyulaşana kadar pişirin. Tuz, kekik ve karabiberi ekleyin. Haşlanmış makarnayı sosa alıp iyice karıştırın ve sıcak servis edin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 7,
    name: "Kaşarlı Mantarlı Makarna",
    ingredient: [
      { name: "Kuru makarna", quantity: 200 },
      { name: "Kültür mantarı", quantity: 200 },
      { name: "Kaşar peyniri", quantity: 100 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Makarnayı tuzlu kaynar suda paket üzerindeki süreye göre haşlayıp süzün. Mantarları dilimleyin, soğanı küçük doğrayın ve sarımsağı ezin. Tavada tereyağı ile zeytinyağını ısıtıp soğanı yumuşatın. Mantarları ekleyip suyunu salıp çekene kadar yüksek ateşte pişirin; sarımsak ve karabiberi ekleyin. Makarnayı tavaya alıp karıştırın. Rendelenmiş kaşarı ekleyip eriyene kadar karıştırın ve sıcak servis edin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  } ,
  {
    id: 8,
    name: "Hindi Haşlama",
    ingredient: [
      { name: "Kemiksiz hindi eti", quantity: 350 },
      { name: "Patates", quantity: 180 },
      { name: "Havuç", quantity: 100 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Hindi etini iri kuşbaşı doğrayın. Tencerede zeytinyağını ısıtıp eti renk alana kadar mühürleyin. Doğranmış soğanı ve sarımsağı ekleyip kısa süre kavurun. Suyu ekleyin; kaynayınca ateşi kısıp hindi yumuşayana kadar yaklaşık 25 dakika pişirin. Küp doğranmış patates ve havucu ekleyip sebzeler yumuşayana kadar 15-20 dakika daha pişirin. Limon suyu, tuz ve karabiberi ekleyip sıcak servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 9,
    name: "Kuru Köfte",
    ingredient: [
      { name: "Dana kıyma", quantity: 250 },
      { name: "Bayat ekmek içi", quantity: 40 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Yumurta", quantity: 50 },
      { name: "Maydanoz", quantity: 10 },
      { name: "Ayçiçeği yağı", quantity: 20 },
      { name: "Tuz", quantity: 3 },
      { name: "Kimyon", quantity: 1 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Bayat ekmek içini az suyla ıslatıp iyice sıkın. Soğanı rendeleyin; kıyma, ekmek içi, soğan, yumurta, ince kıyılmış maydanoz, tuz ve baharatlarla birlikte 5 dakika yoğurun. Harcı buzdolabında 30 dakika dinlendirin. Elinizi hafifçe ıslatarak köftelere yassı oval şekil verin. Tavada ayçiçeği yağını ısıtıp köftelerin iki yüzünü orta ateşte tamamen pişene ve kızarana kadar tavada kızartın.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 10,
    name: "İzmir Köfte",
    ingredient: [
      { name: "Dana kıyma", quantity: 250 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Yumurta", quantity: 50 },
      { name: "Galeta unu", quantity: 30 },
      { name: "Maydanoz", quantity: 10 },
      { name: "Patates", quantity: 350 },
      { name: "Domates", quantity: 150 },
      { name: "Sivri biber", quantity: 70 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Sıvı yağ", quantity: 25 },
      { name: "Tuz", quantity: 3 },
      { name: "Kimyon", quantity: 1 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Kıymayı rendelenmiş soğan, yumurta, galeta unu, ince kıyılmış maydanoz, tuz ve baharatlarla yoğurup oval köfteler hazırlayın. Patatesleri elma dilimi doğrayın. Köfteleri ve patatesleri sıvı yağın bir kısmıyla tavada hafifçe kızartın. Fırın kabına köfte ve patatesleri dizip aralarına doğranmış domates ve sivri biberleri yerleştirin. Domates salçasını sıcak suda açıp üzerine dökün. Önceden ısıtılmış 190°C fırında patatesler yumuşayıp sos koyulaşana kadar yaklaşık 30-35 dakika pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 11,
    name: "KFC Usulü Kızarmış Tavuk",
    ingredient: [
      { name: "Kemikli tavuk parçaları", quantity: 500 },
      { name: "Kefir", quantity: 150 },
      { name: "Un", quantity: 100 },
      { name: "Mısır nişastası", quantity: 35 },
      { name: "Kızartma yağı", quantity: 500 },
      { name: "Tuz", quantity: 4 },
      { name: "Tatlı toz kırmızı biber", quantity: 2 },
      { name: "Sarımsak tozu", quantity: 2 },
      { name: "Soğan tozu", quantity: 2 },
      { name: "Karabiber", quantity: 1 },
      { name: "Beyaz biber", quantity: 1 },
      { name: "Kuru kekik", quantity: 1 }
    ],
    instructions: "Tavuk parçalarını kefir ve tuzun yarısıyla karıştırıp buzdolabında en az 4 saat marine edin. Unu mısır nişastası ve kalan baharatlarla karıştırın. Tavuk parçalarını kefirden çıkarıp fazla marinadı akıtın; unlu karışıma bastırarak kaplayın. Daha kalın bir kaplama için parçaları tekrar kefire ve una bulayın. Derin bir tencerede kızartma yağını 170°C'ye ısıtın. Tavukları partiler halinde, dışı altın rengi ve içi tamamen pişene kadar yaklaşık 12-15 dakika kızartın; en kalın parçanın iç sıcaklığının 74°C'ye ulaştığını kontrol edin. Tel ızgara üzerinde süzdürün.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 12,
    name: "Tavuk Sote",
    ingredient: [
      { name: "Tavuk göğsü", quantity: 300 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Sivri biber", quantity: 60 },
      { name: "Kırmızı biber", quantity: 60 },
      { name: "Domates", quantity: 150 },
      { name: "Domates salçası", quantity: 10 },
      { name: "Sıvı yağ", quantity: 15 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Toz kırmızı biber", quantity: 1 }
    ],
    instructions: "Tavuk göğsünü kuşbaşı doğrayın. Geniş tavada sıvı yağı ısıtıp tavukları yüksek ateşte renk alana kadar soteleyin. Doğranmış soğanı ve biberleri ekleyip birkaç dakika pişirin. Domates salçasını ekleyerek kısa süre kavurun; küp doğranmış domatesi ve baharatları ilave edin. Domates yumuşayıp tavuk tamamen pişene kadar yaklaşık 10-12 dakika soteleyin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 13,
    name: "Et Sote",
    ingredient: [
      { name: "Dana kuşbaşı", quantity: 300 },
      { name: "Kuru soğan", quantity: 80 },
      { name: "Sivri biber", quantity: 70 },
      { name: "Domates", quantity: 150 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Domates salçası", quantity: 10 },
      { name: "Sıvı yağ", quantity: 15 },
      { name: "Tereyağı", quantity: 10 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Pul biber", quantity: 1 }
    ],
    instructions: "Dana etini küçük kuşbaşı doğrayın. Tencerede sıvı yağı ısıtıp eti yüksek ateşte suyunu salıp tekrar çekene kadar kavurun. Tereyağı ve ince doğranmış soğanı ekleyip soğan yumuşayana kadar pişirin. Biberleri ve sarımsağı ekleyip birkaç dakika soteleyin. Domates salçasını ve doğranmış domatesleri ilave edin. Sıcak suyu ekleyip kapağı kapalı şekilde et yumuşayana kadar kısık ateşte yaklaşık 35-45 dakika pişirin. Tuz ve baharatları sonlara doğru ekleyip sıcak servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 14,
    name: "Patates Kızartması",
    ingredient: [
      { name: "Patates", quantity: 400 },
      { name: "Ayçiçeği yağı", quantity: 500 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Patatesleri soyup eşit kalınlıkta çubuklar halinde kesin ve soğuk suda durulayın. Kızartmadan önce iyice kurulayın. Ayçiçeği yağını derin bir tencerede 170-175°C'ye ısıtın. Patatesleri yağı soğutmayacak küçük partiler halinde, altın rengi ve çıtır olana kadar kızartın. Yağını süzdürüp sıcakken tuzlayın.",
    role: ["side"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 15,
    name: "Havuç Tarator",
    ingredient: [
      { name: "Havuç", quantity: 200 },
      { name: "Süzme yoğurt", quantity: 150 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Ceviz içi", quantity: 15 },
      { name: "Tuz", quantity: 2 }
    ],
    instructions: "Havuçları rendeleyin. Tavada zeytinyağını ısıtıp havuçları yumuşayana kadar 5-6 dakika soteleyin ve soğumaya bırakın. Süzme yoğurdu ezilmiş sarımsak ve tuzla karıştırın. Soğuyan havuçları yoğurda ekleyip karıştırın. Üzerine iri kıyılmış ceviz serperek servis edin.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 16,
    name: "Yoğurtlu Havuçlu Kabak Mezesi",
    ingredient: [
      { name: "Kabak", quantity: 300 },
      { name: "Havuç", quantity: 100 },
      { name: "Yoğurt", quantity: 180 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Ceviz içi", quantity: 15 },
      { name: "Dereotu", quantity: 5 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Kabak ve havucu rendeleyin. Tavada zeytinyağını ısıtıp sebzeleri suyunu çekip yumuşayana kadar yaklaşık 10 dakika soteleyin. Karışımı tamamen soğumaya bırakın. Yoğurdu tuzla karıştırıp soğuyan sebzelerle birleştirin. İnce kıyılmış dereotu ve iri dövülmüş ceviz ekleyin. Servisten önce buzdolabında 20 dakika dinlendirin.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 17,
    name: "Etsiz Çiğ Köfte",
    ingredient: [
      { name: "Çiğ köftelik ince bulgur", quantity: 150 },
      { name: "Rendelenmiş domates", quantity: 100 },
      { name: "Domates salçası", quantity: 25 },
      { name: "Biber salçası", quantity: 20 },
      { name: "İsot", quantity: 15 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Nar ekşisi", quantity: 20 },
      { name: "Kuru soğan", quantity: 30 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Maydanoz", quantity: 15 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "İnce bulguru rendelenmiş domatesle karıştırıp bulgur yumuşayana kadar yaklaşık 20 dakika bekletin; kaynar su kullanmayın. Rendelenmiş soğanı, ezilmiş sarımsağı, domates ve biber salçasını ekleyip yoğurmaya başlayın. İsot, tuz, zeytinyağı, nar ekşisi ve limon suyunu azar azar ekleyerek karışım kıvam alana kadar 15-20 dakika yoğurun. İnce kıyılmış maydanozu ekleyip kısa süre daha yoğurun. Elinizle sıkarak şekil verin.",
    role: ["side"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 18,
    name: "Mercimek Köftesi",
    ingredient: [
      { name: "Kırmızı mercimek", quantity: 120 },
      { name: "İnce bulgur", quantity: 60 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Taze soğan", quantity: 20 },
      { name: "Maydanoz", quantity: 10 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Tuz", quantity: 3 },
      { name: "Kimyon", quantity: 1 }
    ],
    instructions: "Kırmızı mercimeği yıkayıp suyla birlikte tencereye alın. Mercimekler iyice yumuşayıp suyunu büyük ölçüde çekene kadar pişirin. Ocağı kapatıp ince bulguru ekleyin; kapağı kapalı şekilde 15 dakika dinlendirin. Tavada zeytinyağıyla ince doğranmış soğanı yumuşatın, domates salçasını ekleyip kısa süre kavurun. Bu karışımı mercimekli bulgura ekleyin. Tuz, kimyon ve limon suyunu karıştırın. Ilınınca ince kıyılmış taze soğan ve maydanozu ekleyip yoğurun; küçük köfteler şeklinde sıkın.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 19,
    name: "Mücver",
    ingredient: [
      { name: "Kabak", quantity: 350 },
      { name: "Yumurta", quantity: 100 },
      { name: "Un", quantity: 60 },
      { name: "Beyaz peynir", quantity: 80 },
      { name: "Dereotu", quantity: 10 },
      { name: "Maydanoz", quantity: 10 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Ayçiçeği yağı", quantity: 250 }
    ],
    instructions: "Kabakları rendeleyip tuzlayın; 10 dakika beklettikten sonra suyunu iyice sıkın. Yumurtaları çırpıp un, ufalanmış beyaz peynir, ince kıyılmış dereotu, maydanoz ve karabiberle karıştırın. Kabakları ekleyip harcı birleştirin. Tavada ayçiçeği yağını ısıtın. Harçtan kaşıkla parçalar alıp tavaya bırakın; mücverlerin iki yüzünü orta ateşte altın rengi olana kadar kızartın. Fazla yağını süzdürüp servis edin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 20,
    name: "Kısır",
    ingredient: [
      { name: "İnce bulgur", quantity: 150 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Domates salçası", quantity: 10 },
      { name: "Biber salçası", quantity: 10 },
      { name: "Zeytinyağı", quantity: 25 },
      { name: "Salatalık", quantity: 100 },
      { name: "Domates", quantity: 120 },
      { name: "Maydanoz", quantity: 15 },
      { name: "Marul", quantity: 30 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Nar ekşisi", quantity: 20 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Pul biber", quantity: 1 },
      { name: "Kimyon", quantity: 1 }
    ],
    instructions: "İnce bulguru bir kaba alıp sıcak suyu ekleyin. Üzerini kapatıp 15 dakika şişmeye bırakın. Tavada zeytinyağını ısıtıp ince doğranmış soğanı yumuşatın; domates ve biber salçasını ekleyip 2-3 dakika kavurun. Salçalı karışımı şişen bulgura ekleyin. Tuz, karabiber, pul biber, kimyon, limon suyu ve nar ekşisini karıştırın. Küp doğranmış salatalık ve domatesle ince kıyılmış maydanoz ve marulu ekleyip harmanlayın.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 21,
    name: "Kuru Fasulye",
    ingredient: [
      { name: "Kuru fasulye", quantity: 160 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Biber salçası", quantity: 10 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 },
      { name: "Kimyon", quantity: 1 }
    ],
    instructions: "Kuru fasulyeyi bir gece önceden bol suda bekletin ve süzün. Tencerede zeytinyağını ısıtıp yemeklik doğranmış soğanı yumuşayana kadar kavurun. Domates ve biber salçasını ekleyip kokusu çıkana kadar kavurun. Fasulyeyi, sıcak suyu ve baharatları ilave edin. Fasulyeler yumuşayana kadar kısık ateşte pişirin; gerekirse pişerken sıcak su ekleyin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 22,
    name: "Etli Nohut Yemeği",
    ingredient: [
      { name: "Kuru nohut", quantity: 150 },
      { name: "Dana kuşbaşı", quantity: 150 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 },
      { name: "Pul biber", quantity: 1 }
    ],
    instructions: "Nohudu bir gece önceden bol suda bekletip süzün. Dana etini tencerede kendi suyunu salıp çekene kadar pişirin. Zeytinyağını ve yemeklik doğranmış soğanı ekleyip kavurun. Domates salçasını ilave ederek kısa süre kavurduktan sonra nohudu ve sıcak suyu ekleyin. Nohutlar ve et yumuşayana kadar kısık ateşte pişirin; tuz ve baharatları pişmenin sonuna doğru ekleyin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 23,
    name: "Mercimek Çorbası",
    ingredient: [
      { name: "Kırmızı mercimek", quantity: 120 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Havuç", quantity: 60 },
      { name: "Patates", quantity: 80 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Tuz", quantity: 4 },
      { name: "Kimyon", quantity: 1 },
      { name: "Karabiber", quantity: 1 },
      { name: "Limon suyu", quantity: 10 }
    ],
    instructions: "Mercimeği yıkayıp süzün. Tencerede zeytinyağını ısıtın; doğranmış soğanı, havucu ve patatesi birkaç dakika kavurun. Mercimeği ve sıcak suyu ekleyin. Sebzeler ve mercimek yumuşayana kadar yaklaşık 25 dakika pişirin. Çorbayı pürüzsüz olana kadar blenderdan geçirin; tuz, kimyon ve karabiberi ekleyip limon suyuyla servis edin.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 24,
    name: "Domates Çorbası",
    ingredient: [
      { name: "Olgun domates", quantity: 400 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Buğday unu", quantity: 15 },
      { name: "Süt", quantity: 100 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Domatesleri rendeleyin veya kabuklarını soyup doğrayın. Tencerede tereyağını eritip ince doğranmış soğanı yumuşatın. Unu ekleyip kokusu çıkana kadar kavurun. Domatesleri ilave edip birkaç dakika pişirin; sıcak suyu yavaşça eklerken karıştırın. Kısık ateşte 15 dakika pişirin, blenderdan geçirin ve sütü ekleyin. Bir taşım kaynatıp tuz ve karabiberle tatlandırın.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 25,
    name: "Brokoli Çorbası",
    ingredient: [
      { name: "Brokoli", quantity: 250 },
      { name: "Patates", quantity: 80 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Süt", quantity: 100 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Brokoliyi küçük çiçeklere ayırıp yıkayın. Tencerede tereyağını eritip doğranmış soğanı yumuşatın. Küp doğranmış patatesi, brokoliyi ve sıcak suyu ekleyin. Sebzeler yumuşayana kadar yaklaşık 15 dakika pişirin. Blenderdan geçirin, sütü ekleyip birkaç dakika ısıtın; tuz ve karabiberle tatlandırın.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 26,
    name: "Mantar Çorbası",
    ingredient: [
      { name: "Kültür mantarı", quantity: 200 },
      { name: "Kuru soğan", quantity: 40 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Buğday unu", quantity: 15 },
      { name: "Süt", quantity: 150 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Mantarları temizleyip ince dilimleyin, soğanı doğrayın. Tencerede tereyağını eritip soğanı yumuşatın; mantarları ekleyip suyunu salıp çekene kadar pişirin. Unu ilave edip bir dakika kavurun. Sıcak suyu azar azar ekleyerek karıştırın ve 10 dakika pişirin. Sütü ekleyip birkaç dakika daha ısıtın. İsteğe göre çorbayı blenderdan geçirin; tuz ve karabiberle tatlandırın.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 27,
    name: "Balkabağı Çorbası",
    ingredient: [
      { name: "Balkabağı", quantity: 350 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Havuç", quantity: 50 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Süt", quantity: 60 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Toz zencefil", quantity: 1 }
    ],
    instructions: "Balkabağını ve havucu küp doğrayın, soğanı ince doğrayın. Tencerede zeytinyağını ısıtıp soğanı yumuşatın. Balkabağı ve havucu ekleyip birkaç dakika kavurun. Sıcak suyu ekleyerek sebzeler yumuşayana kadar yaklaşık 20 dakika pişirin. Blenderdan geçirin, sütü ve baharatları ekleyip kısa süre ısıtın.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 28,
    name: "Tarhana Çorbası",
    ingredient: [
      { name: "Toz tarhana", quantity: 40 },
      { name: "Domates salçası", quantity: 10 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Kuru nane", quantity: 3 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Tarhanayı bir kasede soğuk suyun bir kısmıyla pürüzsüz olana kadar açın. Tencerede tereyağını eritip domates salçasını kısa süre kavurun. Kalan suyu ve açılmış tarhanayı azar azar eklerken sürekli karıştırın. Kaynayana kadar karıştırmayı sürdürün; ardından kısık ateşte 10-15 dakika pişirin. Tuz ve kuru naneyi ekleyip servis edin.",
    role: ["side"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 29,
    name: "Buharda Sebze",
    ingredient: [
      { name: "Brokoli", quantity: 150 },
      { name: "Havuç", quantity: 150 },
      { name: "Karnabahar", quantity: 150 },
      { name: "Tuz", quantity: 3 },
      { name: "Limon suyu", quantity: 10 }
    ],
    instructions: "Havuçları ince dilimleyin; brokoli ve karnabaharı küçük çiçeklere ayırın. Tencereye suyu koyup kaynatın ve sebzeleri suya değmeyecek buhar sepetine yerleştirin. Önce havuçları 5 dakika buharda pişirin, ardından brokoli ve karnabaharı ekleyip sebzeler yumuşayıp diri kalana kadar yaklaşık 10-15 dakika daha pişirin. Tuz ve limon suyuyla servis edin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 30,
    name: "Kabak Yemeği",
    ingredient: [
      { name: "Kabak", quantity: 400 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Domates", quantity: 150 },
      { name: "Pirinç", quantity: 25 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Tuz", quantity: 3 },
      { name: "Kuru nane", quantity: 1 }
    ],
    instructions: "Soğanı zeytinyağında yumuşayana kadar kavurun. Küp doğranmış domatesi ekleyip birkaç dakika pişirin. Doğranmış kabakları ve yıkanmış pirinci ilave edin. Sıcak suyu ve tuzu ekleyip tencerenin kapağını kapatın. Kabaklar ve pirinç yumuşayana kadar kısık ateşte yaklaşık 20 dakika pişirin; kuru naneyi ekleyin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 31,
    name: "Taze Fasulye",
    ingredient: [
      { name: "Taze fasulye", quantity: 400 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Domates", quantity: 150 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Tuz", quantity: 3 },
      { name: "Toz şeker", quantity: 2 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Fasulyelerin uçlarını temizleyip ortadan ikiye kesin. Tencerede zeytinyağını ısıtıp doğranmış soğanı yumuşatın. Domates salçasını ekleyip kısa süre kavurun. Fasulyeleri ve rendelenmiş domatesi ilave ederek karıştırın. Sıcak su, tuz, şeker ve karabiberi ekleyin; kapağı kapalı şekilde fasulyeler yumuşayana kadar kısık ateşte yaklaşık 35-45 dakika pişirin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 32,
    name: "Ispanak Yemeği",
    ingredient: [
      { name: "Ispanak", quantity: 400 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Pirinç", quantity: 25 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Ispanakları bol suyla birkaç kez yıkayıp doğrayın. Tencerede zeytinyağını ısıtıp yemeklik doğranmış soğanı kavurun. Domates salçasını ekleyip kısa süre kavurduktan sonra ıspanakları ilave edin. Yıkanmış pirinci, sıcak suyu, tuzu ve karabiberi ekleyin. Kapağı kapalı şekilde pirinçler yumuşayana kadar yaklaşık 15-20 dakika pişirin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 33,
    name: "Kereviz Yemeği",
    ingredient: [
      { name: "Kereviz", quantity: 400 },
      { name: "Havuç", quantity: 100 },
      { name: "Patates", quantity: 100 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Portakal suyu", quantity: 100 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Kerevizleri soyup küp doğrayın ve kararmaması için limonlu suda bekletin. Tencerede zeytinyağını ısıtıp doğranmış soğanı ve havucu birkaç dakika kavurun. Patates ve kerevizi ekleyin. Portakal suyu, sıcak su ve tuzu ilave edin. Kapağı kapalı şekilde sebzeler yumuşayana kadar kısık ateşte yaklaşık 30-35 dakika pişirin; ılık veya soğuk servis edin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 34,
    name: "Menemen",
    ingredient: [
      { name: "Domates", quantity: 350 },
      { name: "Yeşil biber", quantity: 120 },
      { name: "Yumurta", quantity: 200 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Pul biber", quantity: 1 }
    ],
    instructions: "Biberleri ince doğrayın, domatesleri rendeleyin veya küçük küpler halinde kesin. Tavada zeytinyağı ve tereyağını ısıtıp biberleri yumuşayana kadar kavurun. Domatesleri ve tuzu ekleyin; suyunun bir kısmı çekilene kadar 6-8 dakika pişirin. Yumurtaları kırıp hafifçe karıştırın ve yumurtalar istediğiniz kıvama gelene kadar pişirin. Karabiber ve pul biberle servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 35,
    name: "Kaşarlı Sucuklu Tost",
    ingredient: [
      { name: "Tost ekmeği", quantity: 160 },
      { name: "Sucuk", quantity: 80 },
      { name: "Kaşar peyniri", quantity: 80 },
      { name: "Tereyağı", quantity: 10 }
    ],
    instructions: "Sucuğu ince dilimleyip tavada yağ eklemeden kısa süre pişirin. Ekmek dilimlerinin iç yüzlerine kaşar peyniri ve sucukları paylaştırıp sandviçleri kapatın. Dış yüzlerine ince bir kat tereyağı sürün. Tost makinesinde ekmekler kızarıp kaşar eriyene kadar yaklaşık 4-6 dakika pişirin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 36,
    name: "Patates Yemeği",
    ingredient: [
      { name: "Patates", quantity: 450 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Yeşil biber", quantity: 60 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 },
      { name: "Pul biber", quantity: 1 }
    ],
    instructions: "Patatesleri soyup iri küpler halinde doğrayın. Tencerede zeytinyağını ısıtıp doğranmış soğan ve biberi yumuşayana kadar kavurun. Domates salçasını ekleyip bir dakika kavurun. Patatesleri ve sıcak suyu ilave edin. Kapağı kapalı şekilde patatesler yumuşayana kadar kısık ateşte yaklaşık 25 dakika pişirin. Tuz ve baharatları ekleyip birkaç dakika dinlendirin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 37,
    name: "Antrikot",
    ingredient: [
      { name: "Dana antrikot", quantity: 300 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Antrikotları pişirmeden önce buzdolabından çıkarıp 20-30 dakika bekletin ve yüzeylerini kâğıt havluyla kurulayın. Tavayı iyice ısıtın. Etleri zeytinyağıyla hafifçe yağlayıp tuz ve karabiberle tatlandırın. Kalınlıklarına göre her yüzünü yaklaşık 2-4 dakika yüksek ateşte mühürleyin. Tavadan aldıktan sonra kesmeden önce 5 dakika dinlendirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 38,
    name: "Sarımsaklı Tereyağlı Steak",
    ingredient: [
      { name: "Dana bonfile", quantity: 300 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Tereyağı", quantity: 25 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Maydanoz", quantity: 5 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Bonfileleri kâğıt havluyla kurulayın, tuz ve karabiberle tatlandırın. Tavayı yüksek ateşte iyice ısıtıp zeytinyağını ekleyin. Etleri kalınlıklarına göre her yüzünü yaklaşık 2-4 dakika pişirip mühürleyin. Ateşi kısın; tereyağı ve ince kıyılmış sarımsağı tavaya ekleyin. Köpüren tereyağını kaşıkla etlerin üzerine gezdirin. İnce kıyılmış maydanozu ekleyip etleri tavadan alın ve 5 dakika dinlendirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 39,
    name: "Izgara Balık",
    ingredient: [
      { name: "Levrek fileto", quantity: 400 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Kuru kekik", quantity: 2 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Levrek filetolarını temizleyip kâğıt havluyla kurulayın. Zeytinyağı, limon suyu, ezilmiş sarımsak, kekik, tuz ve karabiberi karıştırıp balıklara sürün. Izgarayı iyice ısıtıp hafifçe yağlayın. Filetoları derili tarafı alta gelecek şekilde yerleştirip ilk birkaç dakika çevirmeden pişirin. Balıkları nazikçe çevirin ve etleri opaklaşıp kolayca ayrılana kadar diğer yüzlerini de pişirin. Servisten önce 2-3 dakika dinlendirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 40,
    name: "Fırında Somon",
    ingredient: [
      { name: "Somon fileto", quantity: 360 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Dereotu", quantity: 3 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Fırını 200°C'ye ısıtın. Somon filetolarını fırın kâğıdı serilmiş tepsiye yerleştirin. Zeytinyağı, limon suyu, ezilmiş sarımsak, tuz ve karabiberi karıştırıp balıkların üzerine sürün. İnce kıyılmış dereotunu serpin. Somonları kalınlıklarına göre yaklaşık 15-20 dakika, içleri opaklaşıp kolayca ayrılana kadar pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 41,
    name: "Şinitzel",
    ingredient: [
      { name: "Şinitzel", quantity: 300 },
      { name: "Ayçiçeği yağı", quantity: 15 }
    ],
    instructions: "Şinitzelleri paketteki saklama ve pişirme talimatına göre hazırlayın. Tavada pişirmeye uygunsa yağı orta ateşte ısıtın. Şinitzelleri tavaya yerleştirip iki yüzünü de altın rengi olana ve içi tamamen pişene kadar çevirerek pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 42,
    name: "Cordon Bleu",
    ingredient: [
      { name: "Cordon Bleu", quantity: 300 },
      { name: "Ayçiçeği yağı", quantity: 15 }
    ],
    instructions: "Cordon Bleu ürünlerini paketteki talimata göre, gerekiyorsa buzdolabında çözdürün. Tavada pişirmeye uygunsa yağı orta ateşte ısıtın. Ürünleri sık sık çevirerek dışı kızarıp içi tamamen ısınana ve pişene kadar pişirin. İçi dolgulu ürünlerde ambalajdaki pişirme süresini ve yöntemini esas alın.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 43,
    name: "Chicken Tenders",
    ingredient: [
      { name: "Chicken tenders", quantity: 300 },
      { name: "Ayçiçeği yağı", quantity: 20 }
    ],
    instructions: "Chicken tenders ürünlerini ambalajındaki pişirme talimatına göre hazırlayın. Tavada pişirmeye uygunsa yağı orta ateşte ısıtın. Parçaları tavaya tek sıra halinde koyup ara sıra çevirerek dışı çıtır, içi tamamen pişmiş olana kadar pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 44,
    name: "Pane Balık",
    ingredient: [
      { name: "Pane balık", quantity: 300 },
      { name: "Ayçiçeği yağı", quantity: 15 }
    ],
    instructions: "Pane balığı ambalajındaki pişirme talimatına göre hazırlayın. Tavada pişirmeye uygunsa yağı orta ateşte ısıtın. Filetoları tavaya yerleştirip kaplaması kızarana ve balık içi tamamen pişene kadar iki yüzünü de çevirerek pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 45,
    name: "Pizza",
    ingredient: [
      { name: "Hazır pizza", quantity: 350 }
    ],
    instructions: "Pizzayı ambalajından çıkarın ve pakette belirtilen fırın sıcaklığı ile pişirme süresini uygulayın. Peynir eriyip kenarları kızarınca fırından çıkarın. Dilimlemeden önce 2 dakika dinlendirin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 46,
    name: "Şehriye Çorbası",
    ingredient: [
      { name: "Arpa şehriye", quantity: 50 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Sıcak su veya tavuk suyu", quantity: 700 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 },
      { name: "Kuru nane", quantity: 2 }
    ],
    instructions: "Tencerede zeytinyağını ısıtıp domates salçasını kısa süre kavurun. Sıcak suyu veya tavuk suyunu ekleyip kaynatın. Arpa şehriyeyi ilave edin ve ara sıra karıştırarak yumuşayana kadar yaklaşık 10-12 dakika pişirin. Tuz, karabiber ve kuru naneyi ekleyip sıcak servis edin.",
    role: ["side"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 47,
    name: "Kıymalı Lazanya",
    ingredient: [
      { name: "Lazanya yaprağı", quantity: 120 },
      { name: "Dana kıyma", quantity: 200 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Domates", quantity: 150 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Buğday unu", quantity: 20 },
      { name: "Süt", quantity: 300 },
      { name: "Kaşar peyniri", quantity: 60 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Fırını 180°C'ye ısıtın. Tavada zeytinyağıyla ince doğranmış soğanı kavurun. Kıymayı ekleyip rengi dönene kadar pişirin; domates salçasını ve rendelenmiş domatesi ekleyip 10 dakika kısık ateşte pişirin. Beşamel için tereyağını eritip unu ekleyin ve bir dakika kavurun. Sütü azar azar ekleyerek pürüzsüz ve koyu bir sos elde edene kadar karıştırın; tuz ve karabiberle tatlandırın. Fırın kabına biraz beşamel sürün, lazanya yapraklarını dizin; kıymalı harç ve beşamelden katlar oluşturarak malzemeleri bitirin. Üzerine rendelenmiş kaşarı serpin. Lazanya yaprakları yumuşayıp üstü kızarana kadar yaklaşık 30-35 dakika pişirin; dilimlemeden önce 10 dakika dinlendirin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 48,
    name: "Kıymalı/Peynirli Pide",
    ingredient: [
      { name: "Buğday unu", quantity: 250 },
      { name: "Kuru maya", quantity: 4 },
      { name: "Toz şeker", quantity: 3 },
      { name: "Tuz", quantity: 4 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Dana kıyma veya beyaz peynir", quantity: 150 },
      { name: "Kuru soğan", quantity: 40 },
      { name: "Domates", quantity: 50 },
      { name: "Yeşil biber", quantity: 30 },
      { name: "Maydanoz", quantity: 10 }
    ],
    instructions: "Ilık su, maya ve şekeri karıştırıp birkaç dakika bekletin. Un ve tuzu ekleyip yumuşak bir hamur yoğurun; zeytinyağını ekleyerek toparlayın ve üzeri kapalı şekilde 40 dakika mayalandırın. İç harcı için iki seçenekten yalnızca birini kullanın: kıymalı pide için kıymayı doğranmış soğan, domates ve biberle tavada pişirin; peynirli pide için peyniri ince kıyılmış maydanozla karıştırın. Hamuru iki parçaya ayırıp oval şekilde açın, seçtiğiniz 150 g iç harcını paylaştırın ve kenarlarını içe kıvırın. Önceden ısıtılmış 220°C fırında kenarları kızarana kadar yaklaşık 12-15 dakika pişirin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 49,
    name: "Adana Kebap",
    ingredient: [
      { name: "Yağlı kuzu kıyma", quantity: 300 },
      { name: "Kapya biber", quantity: 50 },
      { name: "Pul biber", quantity: 4 },
      { name: "İsot", quantity: 2 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Kuru soğan", quantity: 100 },
      { name: "Sumak", quantity: 2 },
      { name: "Maydanoz", quantity: 10 },
      { name: "Lavaş", quantity: 100 }
    ],
    instructions: "Kapya biberi çok ince kıyıp suyunu sıkın. Kuzu kıyma, biber, pul biber, isot, tuz ve karabiberi yapışkan bir kıvam alana kadar iyice yoğurun. Üzerini kapatıp buzdolabında 30 dakika dinlendirin. Harcı ikiye bölüp yassı şişlere veya uzun yassı kebap şekline getirin. İyice ısıtılmış ızgarada veya döküm tavada çevirerek tamamen pişirin. İnce piyazlık soğanı sumak ve maydanozla harmanlayıp kebapları lavaşla servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 50,
    name: "Beyti",
    ingredient: [
      { name: "Dana kıyma", quantity: 250 },
      { name: "Lavaş", quantity: 120 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Yoğurt", quantity: 120 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Tereyağı", quantity: 20 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Pul biber", quantity: 1 }
    ],
    instructions: "Kıymayı ezilmiş sarımsak, tuz ve karabiberle yoğurup uzun köfteler hazırlayın. Köfteleri tavada veya ızgarada tamamen pişirin. Lavaşlara sarıp ruloları 3-4 cm kalınlığında dilimleyin ve fırın kabına dizin. Tereyağını küçük tavada eritip salçayı ve pul biberi ekleyin; biraz sıcak suyla açın. Sosu beytinin üzerine gezdirip 200°C fırında 8-10 dakika ısıtın. Sarımsaklı yoğurtla servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 51,
    name: "Sulu Köfte",
    ingredient: [
      { name: "Dana kıyma", quantity: 200 },
      { name: "Pirinç", quantity: 25 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Patates", quantity: 150 },
      { name: "Havuç", quantity: 70 },
      { name: "Buğday unu", quantity: 15 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Ayçiçeği yağı", quantity: 15 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Pirinçleri yıkayıp süzün. Kıymayı pirinç, rendelenmiş soğanın yarısı, tuz ve karabiberle yoğurun. Küçük köfteler yapıp una bulayın. Tencerede yağı ısıtıp kalan soğanı kavurun; salçayı ekleyip kısa süre kavurmaya devam edin. Küp doğranmış patates ve havucu ekleyin, sıcak suyu ilave edip kaynatın. Köfteleri tencereye bırakıp kısık ateşte sebzeler ve köfteler pişene kadar yaklaşık 25-30 dakika pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 52,
    name: "Terbiyeli Tavuk Çorbası",
    ingredient: [
      { name: "Tavuk göğsü", quantity: 200 },
      { name: "Pirinç", quantity: 40 },
      { name: "Havuç", quantity: 60 },
      { name: "Yumurta sarısı", quantity: 20 },
      { name: "Buğday unu", quantity: 10 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 },
      { name: "Maydanoz", quantity: 5 }
    ],
    instructions: "Tavuk göğsünü ve küçük doğranmış havucu suda tamamen pişene kadar haşlayın. Tavuğu çıkarıp didikleyin. Pirinci süzülen tavuk suyuna ekleyip yumuşayana kadar pişirin. Bir kasede yumurta sarısı, un ve limon suyunu çırpın. Sıcak çorbadan birkaç kaşık alıp karışıma yavaşça ekleyerek ılıştırın. Terbiyeyi tencereye azar azar dökerken sürekli karıştırın; didiklenmiş tavuğu ekleyip kaynatmadan birkaç dakika ısıtın. Tuz, karabiber ve maydanozla tamamlayın.",
    role: ["side"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 53,
    name: "Mantı",
    ingredient: [
      { name: "Hazır mantı", quantity: 300 },
      { name: "Tuz", quantity: 3 },
      { name: "Yoğurt", quantity: 150 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Tereyağı", quantity: 20 },
      { name: "Domates salçası", quantity: 10 },
      { name: "Pul biber", quantity: 1 }
    ],
    instructions: "Mantıyı paketteki haşlama talimatına göre tuzlu suda pişirin; paket farklı bir süre veriyorsa onu uygulayın. Sarımsağı ezip yoğurtla karıştırın. Küçük bir tavada tereyağını eritip salçayı ve pul biberi kısa süre kavurun. Pişen mantıyı süzüp sarımsaklı yoğurt ve tereyağlı salçalı sosla servis edin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 54,
    name: "İskender",
    ingredient: [
      { name: "Hazır et döner", quantity: 250 },
      { name: "Hazır kızarmış ekmek parçaları", quantity: 100 },
      { name: "Yoğurt", quantity: 120 },
      { name: "Domates", quantity: 150 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Tereyağı", quantity: 25 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Domatesleri rendeleyin. Küçük bir tavada tereyağının yarısını eritip salçayı kavurun; rendelenmiş domatesi, sıcak suyu ve tuzu ekleyerek koyu bir sos olana kadar pişirin. Ekmek parçalarını tabaklara paylaştırın. Döneri ambalajındaki talimata göre tavada ısıtıp ekmeklerin üzerine koyun. Domates sosunu dönerin üzerine gezdirin. Kalan tereyağını eritip köpürterek üzerine dökün ve yoğurtla servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 55,
    name: "Et/Tavuk Döner",
    ingredient: [
      { name: "Et veya tavuk döner", quantity: 250 }
    ],
    instructions: "Seçtiğiniz et veya tavuk döneri ambalajındaki saklama ve pişirme talimatına göre hazırlayın. Tavada pişirmeye uygunsa orta ateşte ara sıra karıştırarak tamamen ısınana ve pişene kadar çevirin. Sıcak servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 56,
    name: "Yeşillik Salatası",
    ingredient: [
      { name: "Marul", quantity: 100 },
      { name: "Roka", quantity: 40 },
      { name: "Maydanoz", quantity: 30 },
      { name: "Salatalık", quantity: 100 },
      { name: "Domates", quantity: 100 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Marul, roka ve maydanozu yıkayıp iyice kurulayın. Marulu elinizle parçalayıp yeşillikleri servis kasesine alın. Salatalık ve domatesi doğrayıp ekleyin. Limon suyu, zeytinyağı ve tuzu karıştırıp salataya servis etmeden hemen önce dökün.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 57,
    name: "Yeşil Mercimekli Kuskus Salatası",
    ingredient: [
      { name: "Yeşil mercimek", quantity: 100 },
      { name: "Kuskus makarna", quantity: 80 },
      { name: "Mısır", quantity: 80 },
      { name: "Salatalık turşusu", quantity: 100 },
      { name: "Taze soğan", quantity: 30 },
      { name: "Maydanoz", quantity: 15 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Yeşil mercimeği yıkayıp yumuşayana kadar haşlayın ve süzün. Kuskus makarnayı paketteki süreye göre haşlayıp süzün, soğuk sudan geçirin. Mercimek ve kuskus soğuyunca mısır, küçük doğranmış turşu, taze soğan ve maydanozu ekleyin. Limon suyu, zeytinyağı, tuz ve karabiberi karıştırıp salataya ekleyin. Harmanlayıp soğuk servis edin.",
    role: ["side"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 58,
    name: "Çoban Salatası",
    ingredient: [
      { name: "Domates", quantity: 200 },
      { name: "Salatalık", quantity: 150 },
      { name: "Yeşil biber", quantity: 60 },
      { name: "Kuru soğan", quantity: 40 },
      { name: "Maydanoz", quantity: 15 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Domates, salatalık, yeşil biber ve soğanı küçük küpler halinde doğrayın. Maydanozu ince kıyıp sebzelere ekleyin. Limon suyu, zeytinyağı ve tuzu karıştırın. Salatayı sulanmaması için soslayıp hemen servis edin.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 59,
    name: "Gavurdağ Salatası",
    ingredient: [
      { name: "Domates", quantity: 200 },
      { name: "Salatalık", quantity: 100 },
      { name: "Yeşil biber", quantity: 60 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Maydanoz", quantity: 15 },
      { name: "Ceviz içi", quantity: 30 },
      { name: "Nar ekşisi", quantity: 20 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Sumak", quantity: 2 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Domates, salatalık, biber ve soğanı çok küçük küpler halinde doğrayın. Maydanozu ince kıyıp sebzelere ekleyin. Nar ekşisi, zeytinyağı, sumak ve tuzu karıştırıp salataya ekleyin. Cevizleri iri parçalar halinde kırıp üzerine serpin ve servis etmeden hemen önce harmanlayın.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 60,
    name: "Teriyaki Soslu Tavuk Fried Rice",
    ingredient: [
      { name: "Tavuk göğsü", quantity: 250 },
      { name: "Soğuk pişmiş pirinç", quantity: 300 },
      { name: "Yumurta", quantity: 100 },
      { name: "Havuç", quantity: 60 },
      { name: "Bezelye", quantity: 50 },
      { name: "Taze soğan", quantity: 30 },
      { name: "Soya sosu", quantity: 30 },
      { name: "Bal", quantity: 25 },
      { name: "Mısır nişastası", quantity: 5 },
      { name: "Pirinç sirkesi", quantity: 10 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Taze zencefil", quantity: 5 },
      { name: "Ayçiçeği yağı", quantity: 15 },
      { name: "Susam yağı", quantity: 5 }
    ],
    instructions: "Tavuk göğsünü küçük parçalara doğrayın. Soya sosu, bal, su, mısır nişastası, pirinç sirkesi, ezilmiş sarımsak ve rendelenmiş zencefili karıştırın. Tavada ayçiçeği yağının yarısını ısıtıp tavuğu tamamen pişirin. Hazırladığınız sosu ekleyip koyulaşana kadar karıştırın, sonra tavuğu tavadan alın. Kalan yağda çırpılmış yumurtayı pişirip küçük parçalara ayırın. Havuç ve bezelyeyi ekleyip birkaç dakika soteleyin. Soğuk pirinci ve soya sosunu ekleyerek yüksek ateşte karıştırın. Tavuğu tekrar tavaya alın; susam yağı ve doğranmış taze soğanı ekleyip harmanlayarak servis edin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 61,
    name: "Satay Soslu Tavuk Fried Rice",
    ingredient: [
      { name: "Tavuk göğsü", quantity: 250 },
      { name: "Soğuk pişmiş pirinç", quantity: 300 },
      { name: "Yumurta", quantity: 100 },
      { name: "Havuç", quantity: 60 },
      { name: "Bezelye", quantity: 50 },
      { name: "Taze soğan", quantity: 30 },
      { name: "Soya sosu", quantity: 20 },
      { name: "Şekersiz yer fıstığı ezmesi", quantity: 40 },
      { name: "Hindistan cevizi sütü", quantity: 60 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Bal", quantity: 10 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Taze zencefil", quantity: 5 },
      { name: "Ayçiçeği yağı", quantity: 15 },
      { name: "Susam yağı", quantity: 5 }
    ],
    instructions: "Tavuk göğsünü küçük parçalara doğrayın. Yer fıstığı ezmesi, hindistan cevizi sütü, soya sosu, limon suyu, bal, sıcak su, ezilmiş sarımsak ve rendelenmiş zencefili pürüzsüz olana kadar karıştırın. Tavada ayçiçeği yağının yarısını ısıtıp tavuğu tamamen pişirin. Satay sosunu ekleyip tavukları sosla kaplayın; birkaç dakika kısık ateşte pişirin ve tavadan alın. Kalan yağda çırpılmış yumurtayı pişirip küçük parçalara ayırın. Havuç ve bezelyeyi ekleyip birkaç dakika soteleyin. Soğuk pirinci ve kalan soya sosunu ekleyerek yüksek ateşte karıştırın. Tavuğu tekrar tavaya alın; susam yağı ve doğranmış taze soğanı ekleyip harmanlayarak servis edin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 62,
    name: "Kalamar Tava",
    ingredient: [
      { name: "Pane kalamar", quantity: 300 },
      { name: "Ayçiçeği yağı", quantity: 20 },
      { name: "Tarator sos", quantity: 50 },
      { name: "Limon", quantity: 30 }
    ],
    instructions: "Pane kalamarı dondurulmuşsa ambalaj talimatına göre çözdürün veya donmuş halde pişirin. Tavada pişirmeye uygunsa yağı ısıtıp kalamarları az miktarda olacak şekilde tavaya koyun. Kaplaması altın rengi ve içi tamamen pişmiş olana kadar ambalajda belirtilen süre boyunca pişirin. Fazla yağını süzdürüp tarator sos ve limonla servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 63,
    name: "Mozzarella Sticks",
    ingredient: [
      { name: "Mozzarella sticks", quantity: 250 },
      { name: "Ayçiçeği yağı", quantity: 20 }
    ],
    instructions: "Mozzarella sticks ürünlerini donmuş halde tutun ve ambalajındaki pişirme talimatını izleyin. Tavada pişirmeye uygunsa yağı orta ateşte ısıtın. Ürünleri tavaya tek sıra halinde koyup kaplaması kızarana kadar ara sıra çevirin. Peynir dışarı akmadan sıcak servis edin.",
    role: ["side"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 64,
    name: "Soğan Halkası",
    ingredient: [
      { name: "Soğan halkası", quantity: 300 },
      { name: "Ayçiçeği yağı", quantity: 20 }
    ],
    instructions: "Soğan halkalarını ambalajındaki pişirme talimatına göre hazırlayın. Tavada pişirmeye uygunsa yağı ısıtıp halkaları tek sıra halinde tavaya dizin. Ara sıra çevirerek dışı çıtır ve altın rengi olana kadar pişirin. Sıcak servis edin.",
    role: ["side"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 65,
    name: "Pinsa",
    ingredient: [
      { name: "Hazır pinsa tabanı", quantity: 230 },
      { name: "Domates sosu", quantity: 100 },
      { name: "Kaşar peyniri", quantity: 100 },
      { name: "Domates", quantity: 100 },
      { name: "Kuru kekik", quantity: 2 },
      { name: "Zeytinyağı", quantity: 5 }
    ],
    instructions: "Pinsa tabanının üzerine domates sosunu yayın. Rendelenmiş kaşar peynirini ve ince dilimlenmiş domatesleri ekleyin. Kuru kekik serpip zeytinyağını gezdirin. Pinsa tabanının ambalajındaki sıcaklık ve süre talimatına göre, peynir eriyip kenarları kızarana kadar fırında pişirin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 66,
    name: "Flammkuchen",
    ingredient: [
      { name: "Hazır Flammkuchen hamuru", quantity: 250 },
      { name: "Crème fraîche", quantity: 100 },
      { name: "Füme bacon", quantity: 60 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Kültür mantarı", quantity: 60 },
      { name: "Kırmızı biber", quantity: 50 },
      { name: "Kaşar peyniri", quantity: 50 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Fırını hamurun ambalajında belirtilen sıcaklığa göre önceden ısıtın. Hamuru tepsiye yayın ve üzerine crème fraîche'i ince bir tabaka halinde sürün. İnce doğranmış soğanı, dilimlenmiş mantarı, küçük doğranmış kırmızı biberi ve bacon parçalarını hamurun üzerine dağıtın. Kaşar peynirini ve karabiberi ekleyin. Hamurun ambalajındaki süre boyunca, kenarları çıtırlaşıp üst malzemeler pişene kadar fırında pişirin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 67,
    name: "Karnabahar/Kabak/Patates Graten",
    ingredient: [
      { name: "Karnabahar, kabak veya patates", quantity: 500 },
      { name: "Tereyağı", quantity: 20 },
      { name: "Buğday unu", quantity: 20 },
      { name: "Süt", quantity: 250 },
      { name: "Kaşar peyniri", quantity: 80 },
      { name: "Tuz", quantity: 3 },
      { name: "Karabiber", quantity: 1 },
      { name: "Muskat", quantity: 1 }
    ],
    instructions: "Karnabahar kullanıyorsanız çiçeklere ayırıp diri kalacak şekilde 5-6 dakika haşlayın ve iyice süzün. Kabak kullanıyorsanız dilimleyip suyunu bırakması için kısa süre tuzlayın, ardından kurulayın. Patates kullanıyorsanız ince dilimleyip 5 dakika haşlayın. Beşamel için tereyağını eritip unu kokusu çıkana kadar kavurun; sütü azar azar ekleyerek koyulaşana kadar karıştırın. Tuz, karabiber ve muskatı ekleyin. Seçtiğiniz sebzeyi fırın kabına alın, beşameli üzerine dökün ve kaşar peynirini serpin. 200°C fırında üstü kızarana kadar yaklaşık 20 dakika pişirin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 68,
    name: "Karnıyarık",
    ingredient: [
      { name: "Patlıcan", quantity: 400 },
      { name: "Dana kıyma", quantity: 150 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Yeşil biber", quantity: 50 },
      { name: "Domates", quantity: 150 },
      { name: "Domates salçası", quantity: 10 },
      { name: "Sarımsak", quantity: 10 },
      { name: "Zeytinyağı", quantity: 25 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Patlıcanları alacalı soyup boyuna yarın; tuzlu suda 15 dakika bekletip kurulayın. Üzerlerine zeytinyağının bir kısmını sürüp 200°C fırında yumuşayana kadar yaklaşık 25 dakika pişirin. Kalan yağda doğranmış soğan ve biberi kavurun. Kıymayı ekleyip rengi dönene kadar pişirin; doğranmış domates, salça, sarımsak, tuz ve karabiberi ekleyip 5 dakika daha pişirin. Patlıcanların ortasını açıp harcı paylaştırın. Sıcak suyu fırın kabına ekleyip 190°C fırında yaklaşık 20 dakika pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 69,
    name: "Patlıcan Musakka",
    ingredient: [
      { name: "Patlıcan", quantity: 350 },
      { name: "Dana kıyma", quantity: 150 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Yeşil biber", quantity: 50 },
      { name: "Domates", quantity: 150 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Patlıcanları küp doğrayıp tuzlu suda 15 dakika bekletin, durulayıp kurulayın. Tavada zeytinyağının yarısıyla patlıcanları yumuşayıp hafif renk alana kadar pişirin ve fırın kabına alın. Aynı tavada kalan yağla soğan ve biberi kavurun. Kıymayı ekleyip pişirin; salça, doğranmış domates, tuz ve karabiberi ilave edip birkaç dakika daha kavurun. Harcı patlıcanların üzerine yayın, sıcak suyu ekleyin ve 190°C fırında yaklaşık 25 dakika pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 70,
    name: "İmam Bayıldı",
    ingredient: [
      { name: "Patlıcan", quantity: 400 },
      { name: "Kuru soğan", quantity: 120 },
      { name: "Domates", quantity: 200 },
      { name: "Yeşil biber", quantity: 60 },
      { name: "Sarımsak", quantity: 10 },
      { name: "Zeytinyağı", quantity: 35 },
      { name: "Toz şeker", quantity: 3 },
      { name: "Tuz", quantity: 4 },
      { name: "Maydanoz", quantity: 10 }
    ],
    instructions: "Patlıcanları alacalı soyup boyuna yarın; tuzlu suda 15 dakika bekletip kurulayın. Zeytinyağının bir kısmıyla tavada veya fırında yumuşatın. Kalan yağda ince doğranmış soğanı ve biberi yumuşayana kadar kavurun. Sarımsak, doğranmış domates, tuz ve şekeri ekleyip domates suyunu çekene kadar pişirin. Harcı patlıcanların içine doldurun. Sıcak suyu ekleyip kapağı kapalı şekilde kısık ateşte yaklaşık 25 dakika pişirin. Soğuduktan sonra maydanozla servis edin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 71,
    name: "Zeytinyağlı Pırasa",
    ingredient: [
      { name: "Pırasa", quantity: 500 },
      { name: "Havuç", quantity: 100 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Pirinç", quantity: 25 },
      { name: "Zeytinyağı", quantity: 25 },
      { name: "Limon suyu", quantity: 20 },
      { name: "Toz şeker", quantity: 3 },
      { name: "Tuz", quantity: 4 }
    ],
    instructions: "Pırasaları ve havucu yıkayıp verev doğrayın. Tencerede zeytinyağını ısıtıp soğanı yumuşatın; havuç ve pırasayı ekleyip birkaç dakika kavurun. Yıkanmış pirinç, sıcak su, limon suyu, şeker ve tuzu ekleyin. Kapağı kapalı şekilde kısık ateşte sebzeler yumuşayana kadar yaklaşık 25 dakika pişirin. Ilık veya soğuk servis edin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 72,
    name: "Enginar Yemeği",
    ingredient: [
      { name: "Enginar kalbi", quantity: 400 },
      { name: "Havuç", quantity: 80 },
      { name: "Patates", quantity: 80 },
      { name: "Bezelye", quantity: 50 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Zeytinyağı", quantity: 25 },
      { name: "Limon suyu", quantity: 20 },
      { name: "Toz şeker", quantity: 3 },
      { name: "Tuz", quantity: 4 },
      { name: "Dereotu", quantity: 5 }
    ],
    instructions: "Enginarları limonlu suda bekletin. Soğanı ince doğrayın; havuç ve patatesi küçük küpler halinde kesin. Tencerede zeytinyağını ısıtıp soğan ve havucu birkaç dakika kavurun. Patates, bezelye ve enginarları ekleyin. Sıcak su, limon suyu, şeker ve tuzu ilave edin. Kapağı kapalı şekilde sebzeler yumuşayana kadar kısık ateşte yaklaşık 25-30 dakika pişirin. Dereotuyla tamamlayıp ılık veya soğuk servis edin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 73,
    name: "Karnabahar Kızartma",
    ingredient: [
      { name: "Karnabahar", quantity: 400 },
      { name: "Yumurta", quantity: 100 },
      { name: "Buğday unu", quantity: 60 },
      { name: "Süt", quantity: 50 },
      { name: "Galeta unu", quantity: 120 },
      { name: "Ayçiçeği yağı", quantity: 180 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 },
      { name: "Yoğurt", quantity: 150 },
      { name: "Sarımsak", quantity: 5 }
    ],
    instructions: "Karnabaharı çiçeklere ayırıp tuzlu suda 5-6 dakika hafif diri kalacak şekilde haşlayın ve iyice süzün. Yumurtaları süt, tuz ve karabiberle çırpın. Karnabaharları önce una, sonra yumurtalı karışıma ve galeta ununa bulayın. Ayçiçeği yağını tavada ısıtıp karnabaharları partiler halinde altın rengi olana kadar kızartın. Sarımsağı ezip yoğurtla karıştırın ve yanında servis edin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 74,
    name: "Karışık Kızartma",
    ingredient: [
      { name: "Patlıcan", quantity: 150 },
      { name: "Kabak", quantity: 150 },
      { name: "Patates", quantity: 150 },
      { name: "Yeşil biber", quantity: 100 },
      { name: "Ayçiçeği yağı", quantity: 180 },
      { name: "Domates", quantity: 150 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Yoğurt", quantity: 150 },
      { name: "Tuz", quantity: 4 }
    ],
    instructions: "Patlıcanı küp doğrayıp tuzlu suda bekletin; ardından tüm sebzeleri kurulayın. Patates, patlıcan, kabak ve biberleri ayrı ayrı, kızgın yağda yumuşayıp renk alana kadar kızartın ve fazla yağını süzdürün. Domatesi rendeleyip ezilmiş sarımsak ve tuzla tavada koyulaşana kadar pişirin. Sebzeleri domates sosuyla harmanlayıp sarımsaklı yoğurtla servis edin.",
    role: ["helper"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 75,
    name: "Patates Püresi",
    ingredient: [
      { name: "Patates", quantity: 500 },
      { name: "Tereyağı", quantity: 30 },
      { name: "Süt", quantity: 120 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Patatesleri soyup eşit büyüklükte doğrayın. Tuzlu suda tamamen yumuşayana kadar yaklaşık 20 dakika haşlayıp süzün. Patatesleri sıcakken ezin. Tereyağı ve ılık sütü azar azar ekleyerek pürüzsüz olana kadar karıştırın. Tuz ve karabiberle tatlandırıp sıcak servis edin.",
    role: ["side"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 76,
    name: "Etli Patates Yemeği",
    ingredient: [
      { name: "Patates", quantity: 300 },
      { name: "Dana kuşbaşı", quantity: 150 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Yeşil biber", quantity: 50 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 },
      { name: "Pul biber", quantity: 1 }
    ],
    instructions: "Tencerede zeytinyağını ısıtıp dana etini suyunu salıp çekene kadar kavurun. Doğranmış soğan ve biberi ekleyip yumuşatın. Salçayı ilave edip kısa süre kavurun. İri doğranmış patatesleri ve sıcak suyu ekleyin. Kapağı kapalı şekilde et ve patatesler yumuşayana kadar kısık ateşte yaklaşık 35-45 dakika pişirin. Tuz ve baharatları ekleyip sıcak servis edin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 77,
    name: "Biber Dolması",
    ingredient: [
      { name: "Dolmalık biber", quantity: 400 },
      { name: "Pirinç", quantity: 120 },
      { name: "Kuru soğan", quantity: 80 },
      { name: "Domates", quantity: 100 },
      { name: "Domates salçası", quantity: 15 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Maydanoz", quantity: 10 },
      { name: "Kuru nane", quantity: 3 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Pirinçleri yıkayıp süzün. Soğanı zeytinyağında yumuşatın; salçayı ekleyip kısa süre kavurun. Pirinç, küçük doğranmış domates, maydanoz, kuru nane, tuz ve karabiberi ekleyip karıştırın. Biberlerin içini temizleyip harçla gevşekçe doldurun ve kapak olarak domates parçası kullanın. Tencereye dizip sıcak suyu ekleyin. Kapağı kapalı şekilde pirinç yumuşayana kadar kısık ateşte yaklaşık 35-40 dakika pişirin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 78,
    name: "Yaprak Sarma",
    ingredient: [
      { name: "Salamura asma yaprağı", quantity: 200 },
      { name: "Pirinç", quantity: 100 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Zeytinyağı", quantity: 25 },
      { name: "Kuş üzümü", quantity: 10 },
      { name: "Dolmalık fıstık", quantity: 10 },
      { name: "Maydanoz", quantity: 10 },
      { name: "Dereotu", quantity: 5 },
      { name: "Kuru nane", quantity: 3 },
      { name: "Limon suyu", quantity: 15 },
      { name: "Tuz", quantity: 3 },
      { name: "Yenibahar", quantity: 1 }
    ],
    instructions: "Salamura yaprakları tuzunu azaltmak için sıcak suda kısa süre bekletip süzün. Soğanı zeytinyağında yumuşatın; dolmalık fıstık, yıkanmış pirinç ve kuş üzümünü ekleyip birkaç dakika kavurun. Maydanoz, dereotu, nane, yenibahar ve tuzu ekleyin. Harçtan az miktarda yaprağın içine koyup kenarlarını kapatarak sarın. Tencereye sıkıca dizin, limon suyu ve sıcak suyu ekleyin. Üzerine tabak kapatıp kısık ateşte pirinç yumuşayana kadar yaklaşık 35-40 dakika pişirin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 79,
    name: "Börek",
    ingredient: [
      { name: "Börek", quantity: 400 }
    ],
    instructions: "Böreği ambalajından çıkarın ve pakette belirtilen fırın sıcaklığı ile pişirme süresini uygulayın. Üzeri kızarıp içi tamamen ısındığında fırından çıkarıp dilimleyin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 80,
    name: "Sigara Böreği",
    ingredient: [
      { name: "Hazır yufka", quantity: 150 },
      { name: "Beyaz peynir", quantity: 120 },
      { name: "Maydanoz", quantity: 10 },
      { name: "Yumurta", quantity: 10 },
      { name: "Ayçiçeği yağı", quantity: 150 }
    ],
    instructions: "Beyaz peyniri ezip ince kıyılmış maydanozla karıştırın. Yufkaları üst üste koyup üçgen parçalara kesin. Her parçanın geniş ucuna az miktarda peynirli harç koyun, kenarlarını içe katlayıp sıkıca sarın ve uç kısmını yumurta ile kapatın. Ayçiçeği yağını tavada ısıtıp börekleri partiler halinde iki yüzü de altın rengi olana kadar kızartın. Fazla yağını süzdürüp sıcak servis edin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 81,
    name: "Şakşuka",
    ingredient: [
      { name: "Patlıcan", quantity: 300 },
      { name: "Kabak", quantity: 150 },
      { name: "Kapya biber", quantity: 75 },
      { name: "Domates", quantity: 150 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Ayçiçeği yağı", quantity: 150 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 },
      { name: "Pul biber", quantity: 1 }
    ],
    instructions: "Patlıcanı alacalı soyup küp doğrayın ve tuzlu suda 15 dakika bekletin; ardından kurulayın. Patlıcan, kabak ve biberi ayrı ayrı kızgın yağda yumuşayıp hafifçe kızarana kadar pişirin ve fazla yağını süzdürün. Domatesi rendeleyip ezilmiş sarımsakla tavada koyulaşana kadar pişirin; tuz ve baharatları ekleyin. Kızarmış sebzeleri domates sosuyla harmanlayıp soğuk veya ılık servis edin.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  }

,
  {
    id: 82,
    name: "Fırında Makarna",
    ingredient: [
      { name: "Fırın makarnası", quantity: 250 },
      { name: "Süt", quantity: 400 },
      { name: "Tereyağı", quantity: 30 },
      { name: "Un", quantity: 25 },
      { name: "Rendelenmiş kaşar peyniri", quantity: 150 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Makarnayı tuzlu suda pakette yazan süreden 2 dakika daha az haşlayıp süzün. Tereyağını eritip unu kokusu çıkana kadar kavurun. Sütü azar azar ekleyip topaklanmaması için çırpın; koyulaşınca tuz ve karabiberi ekleyin. Makarnayı sosla karıştırıp fırın kabına alın, üzerine kaşar peyniri serpin. Önceden ısıtılmış 200 °C fırında üzeri kızarana kadar yaklaşık 20 dakika pişirin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 83,
    name: "Garnitürlü Pirinç Pilavı",
    ingredient: [
      { name: "Pirinç", quantity: 180 },
      { name: "Konserve garnitür", quantity: 100 },
      { name: "Tereyağı", quantity: 25 },
      { name: "Tuz", quantity: 4 }
    ],
    instructions: "Pirinci nişastası azalana kadar yıkayıp süzün. Tencerede tereyağını eritip pirinci 2-3 dakika kavurun. Sıcak suyu ve tuzu ekleyip kapağı kapalı şekilde kısık ateşte suyunu çekene kadar pişirin. Süzülmüş garnitürü pilava ekleyip nazikçe karıştırın. Kapağı kapalı olarak 10 dakika demlendirip servis edin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 84,
    name: "Özbek Pilavı",
    ingredient: [
      { name: "Uzun taneli pirinç", quantity: 180 },
      { name: "Kuşbaşı dana eti", quantity: 200 },
      { name: "Havuç", quantity: 150 },
      { name: "Kuru soğan", quantity: 80 },
      { name: "Ayçiçeği yağı", quantity: 25 },
      { name: "Sarımsak", quantity: 30 },
      { name: "Kimyon", quantity: 2 },
      { name: "Tuz", quantity: 4 }
    ],
    instructions: "Pirinci yıkayıp 20 dakika ılık suda bekletin. Yağı tencerede kızdırıp dana etini renk alana kadar kavurun. İnce doğranmış soğanı ve jülyen doğranmış havucu ekleyip birkaç dakika daha kavurun. Tuz ve kimyonu ekleyin; üzerine süzülmüş pirinci yayın ve karıştırmayın. Sıcak suyu ekleyip ortasına bütün sarımsak başını yerleştirin. Kapağı kapalı olarak kısık ateşte pirinç suyunu çekene kadar pişirin. 10 dakika dinlendirip servis öncesi karıştırın.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 85,
    name: "Ezogelin Çorbası",
    ingredient: [
      { name: "Kırmızı mercimek", quantity: 60 },
      { name: "İnce bulgur", quantity: 20 },
      { name: "Pirinç", quantity: 20 },
      { name: "Kuru soğan", quantity: 50 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Domates salçası", quantity: 10 },
      { name: "Biber salçası", quantity: 5 },
      { name: "Kuru nane", quantity: 3 },
      { name: "Pul biber", quantity: 1 },
      { name: "Tuz", quantity: 4 }
    ],
    instructions: "Mercimek, bulgur ve pirinci yıkayıp süzün. Tencerede tereyağını eritip ince doğranmış soğanı yumuşayana kadar kavurun. Domates ve biber salçasını ekleyip kısa süre kavurun. Bakliyatları, sıcak suyu ve tuzu ekleyin; kısık ateşte hepsi yumuşayana kadar yaklaşık 30 dakika pişirin. Ayrı bir tavada kuru naneyi ve pul biberi az tereyağıyla ısıtıp çorbaya ekleyin. Taneli dokusunu koruyarak sıcak servis edin.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 86,
    name: "Yoğurt Çorbası",
    ingredient: [
      { name: "Yoğurt", quantity: 200 },
      { name: "Pirinç", quantity: 40 },
      { name: "Yumurta sarısı", quantity: 20 },
      { name: "Un", quantity: 10 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Kuru nane", quantity: 3 },
      { name: "Tuz", quantity: 4 }
    ],
    instructions: "Pirinci suyla birlikte tencereye alın ve yumuşayana kadar pişirin. Yoğurt, yumurta sarısı ve unu ayrı bir kapta pürüzsüz olana kadar çırpın. Pirincin sıcak suyundan birkaç kaşık alıp yoğurtlu karışıma yavaşça ekleyerek ılıştırın. Karışımı tencereye ince akıtarak ve sürekli karıştırarak ekleyin. Kısık ateşte, kesilmemesi için harlı kaynatmadan 5 dakika pişirin. Tereyağında naneyi kısa süre ısıtıp üzerine dökün.",
    role: ["side"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 87,
    name: "Çerkes Tavuğu",
    ingredient: [
      { name: "Tavuk göğsü", quantity: 250 },
      { name: "Ceviz içi", quantity: 80 },
      { name: "Bayat ekmek içi", quantity: 50 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Zeytinyağı", quantity: 10 },
      { name: "Toz kırmızı biber", quantity: 2 },
      { name: "Tuz", quantity: 4 }
    ],
    instructions: "Tavuğu suda tamamen pişene kadar haşlayın ve didikleyin; haşlama suyunu ayırın. Ekmek içini biraz tavuk suyuyla yumuşatın. Ceviz ve sarımsağı rondodan geçirin; ekmek içini ekleyip tavuk suyuyla sürülebilir kıvama getirin. Didiklenmiş tavukla karıştırıp tuzunu ayarlayın. Zeytinyağını toz kırmızı biberle ısıtıp üzerine gezdirin. Soğuk servis edin.",
    role: ["helper"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 88,
    name: "Girit Ezmesi",
    ingredient: [
      { name: "Beyaz peynir", quantity: 150 },
      { name: "Lor peyniri", quantity: 80 },
      { name: "Ceviz içi", quantity: 25 },
      { name: "Badem içi", quantity: 15 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Dereotu", quantity: 10 },
      { name: "Maydanoz", quantity: 5 }
    ],
    instructions: "Beyaz peyniri ve lor peynirini çatalla ezin. Ceviz ve bademi ince kıyın; dereotu ve maydanozu doğrayın. Sarımsağı ezip peynirlerle, kuruyemişlerle, yeşilliklerle ve zeytinyağıyla karıştırın. Servis etmeden önce buzdolabında en az 20 dakika dinlendirin.",
    role: ["side"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 89,
    name: "Patlıcan Ezme",
    ingredient: [
      { name: "Paketlenmiş patlıcan ezme", quantity: 250 }
    ],
    instructions: "Paketi açıp patlıcan ezmesini servis tabağına alın. İsteğe göre soğuk servis edin.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 90,
    name: "Rus Salatası",
    ingredient: [
      { name: "Patates", quantity: 200 },
      { name: "Havuç", quantity: 100 },
      { name: "Bezelye", quantity: 80 },
      { name: "Kornişon turşu", quantity: 50 },
      { name: "Mayonez", quantity: 100 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Patates ve havucu yumuşayana kadar haşlayıp soğutun, ardından küçük küpler halinde doğrayın. Bezelyeyi süzüp turşuyu küp doğrayın. Tüm malzemeleri mayonez ve tuzla nazikçe karıştırın. Servis etmeden önce buzdolabında en az 30 dakika dinlendirin.",
    role: ["side"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 91,
    name: "Antalya Piyazı",
    ingredient: [
      { name: "Haşlanmış kuru fasulye", quantity: 250 },
      { name: "Tahin", quantity: 40 },
      { name: "Limon suyu", quantity: 20 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Domates", quantity: 120 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Haşlanmış yumurta", quantity: 100 },
      { name: "Maydanoz", quantity: 10 },
      { name: "Tuz", quantity: 4 },
      { name: "Kimyon", quantity: 2 }
    ],
    instructions: "Tahin, limon suyu, su, ezilmiş sarımsak, tuz ve kimyonu pürüzsüz bir sos olana kadar çırpın. Haşlanmış fasulyeleri sosla karıştırıp servis tabağına alın. Domatesi ve soğanı doğrayıp üzerine ekleyin. Haşlanmış yumurtaları dilimleyin, piyazın üzerine yerleştirip maydanozla servis edin.",
    role: ["side"],
    category: ["fiber"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 92,
    name: "Çökertme Kebabı",
    ingredient: [
      { name: "Dana bonfile veya kontrfile", quantity: 250 },
      { name: "Patates", quantity: 300 },
      { name: "Yoğurt", quantity: 150 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Domates", quantity: 150 },
      { name: "Tereyağı", quantity: 15 },
      { name: "Ayçiçeği yağı", quantity: 300 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Patatesleri ince kibrit çöpü şeklinde doğrayıp yıkayın ve iyice kurulayın. Kızgın ayçiçeği yağında altın rengi olana kadar kızartıp süzün. Eti ince şeritler halinde kesin; tereyağında yüksek ateşte suyunu salıp çekene kadar pişirin, tuz ve karabiber ekleyin. Rendelenmiş domatesi küçük bir tavada koyulaşana kadar pişirin. Sarımsağı yoğurda karıştırın. Servis tabağına önce patatesleri, sonra sarımsaklı yoğurdu ve eti koyup domates sosunu üzerine gezdirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 93,
    name: "Tepsi Kebabı",
    ingredient: [
      { name: "Orta yağlı dana kıyma", quantity: 300 },
      { name: "Kuru soğan", quantity: 80 },
      { name: "Kırmızı kapya biber", quantity: 50 },
      { name: "Yeşil biber", quantity: 50 },
      { name: "Domates", quantity: 150 },
      { name: "Maydanoz", quantity: 15 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Biber salçası", quantity: 15 },
      { name: "Tuz", quantity: 4 },
      { name: "Pul biber", quantity: 2 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Soğanı, kapya biberi, yeşil biberi, maydanozu ve sarımsağı çok ince doğrayın. Kıyma, salça ve baharatlarla birlikte iyice yoğurun. Harcı hafifçe yağlanmış küçük bir fırın tepsisine bastırarak yayın. Üzerine dilimlenmiş domatesleri yerleştirin. Önceden ısıtılmış 200 °C fırında kıyma tamamen pişip üzeri kızarana kadar yaklaşık 30-35 dakika pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 94,
    name: "Fırında Tavuk But",
    ingredient: [
      { name: "Tavuk but", quantity: 500 },
      { name: "Patates", quantity: 250 },
      { name: "Kuru soğan", quantity: 100 },
      { name: "Zeytinyağı", quantity: 20 },
      { name: "Domates salçası", quantity: 20 },
      { name: "Yoğurt", quantity: 40 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Tuz", quantity: 4 },
      { name: "Toz kırmızı biber", quantity: 2 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Patatesi elma dilimi, soğanı iri parçalar halinde doğrayın. Zeytinyağı, salça, yoğurt, ezilmiş sarımsak ve baharatları karıştırın. Tavuk butlarını ve sebzeleri sosla harmanlayıp fırın kabına yerleştirin. Önceden ısıtılmış 200 °C fırında tavuk tamamen pişip üzeri kızarana kadar yaklaşık 45-55 dakika pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 95,
    name: "Cacık",
    ingredient: [
      { name: "Yoğurt", quantity: 250 },
      { name: "Salatalık", quantity: 150 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Kuru nane", quantity: 2 },
      { name: "Zeytinyağı", quantity: 5 },
      { name: "Tuz", quantity: 3 }
    ],
    instructions: "Yoğurdu soğuk suyla pürüzsüz olana kadar çırpın. Salatalığı küçük küpler halinde doğrayın; sarımsağı ezin. Salatalık, sarımsak ve tuzu yoğurda ekleyip karıştırın. Üzerine kuru nane ve zeytinyağı gezdirin. Soğuk servis edin.",
    role: ["side"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 96,
    name: "Lahmacun",
    ingredient: [
      { name: "Hazır lahmacun", quantity: 360 }
    ],
    instructions: "Lahmacunları ambalajından çıkarın ve ürünün üzerindeki pişirme talimatlarına göre önceden ısıtılmış fırında ısıtın. Sıcak servis edin.",
    role: ["main"],
    category: ["carbohydrate"],
    canCombine: false,
    canHaveSide: false,
    canSA: true,
    image: ""
  },
  {
    id: 97,
    name: "Blooming Onion",
    ingredient: [
      { name: "Büyük kuru soğan", quantity: 300 },
      { name: "Un", quantity: 60 },
      { name: "Mısır nişastası", quantity: 15 },
      { name: "Yumurta", quantity: 50 },
      { name: "Süt", quantity: 100 },
      { name: "Galeta unu", quantity: 50 },
      { name: "Toz kırmızı biber", quantity: 3 },
      { name: "Sarımsak tozu", quantity: 2 },
      { name: "Tuz", quantity: 3 },
      { name: "Ayçiçeği yağı", quantity: 500 },
      { name: "Mayonez", quantity: 50 },
      { name: "Ketçap", quantity: 15 }
    ],
    instructions: "Soğanın kök kısmını kesmeden üst tarafından başlayarak dilimlere ayırın ve katlarını çiçek gibi açın. Un, mısır nişastası ve baharatları karıştırın. Soğanı önce unlu karışıma bulayın; çırpılmış yumurta ve süt karışımına batırıp galeta unuyla kaplayın. Kızgın ayçiçeği yağında dışı altın rengi ve içi yumuşayana kadar dikkatlice kızartıp süzün. Mayonez ve ketçabı karıştırarak yanında servis edin.",
    role: ["helper"],
    category: ["carbohydrate"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  },
  {
    id: 98,
    name: "Tavuk Şiş",
    ingredient: [
      { name: "Tavuk göğsü", quantity: 300 },
      { name: "Kuru soğan", quantity: 60 },
      { name: "Yoğurt", quantity: 50 },
      { name: "Zeytinyağı", quantity: 15 },
      { name: "Domates salçası", quantity: 10 },
      { name: "Sarımsak", quantity: 5 },
      { name: "Toz kırmızı biber", quantity: 3 },
      { name: "Kimyon", quantity: 2 },
      { name: "Tuz", quantity: 4 },
      { name: "Karabiber", quantity: 1 }
    ],
    instructions: "Tavuğu iri küpler halinde doğrayın. Soğanı rendeleyip suyunu sıkın; yoğurt, zeytinyağı, salça, ezilmiş sarımsak ve baharatlarla karıştırın. Tavukları bu sosta buzdolabında en az 30 dakika marine edin. Tavukları şişlere dizip ızgarada veya kızgın tavada, her tarafı kızarıp tamamen pişene kadar çevirerek pişirin.",
    role: ["main"],
    category: ["protein"],
    canCombine: true,
    canHaveSide: true,
    canSA: false,
    image: ""
  }
] 




export const desserts = [
  {
    id: 1,
    name: "Havuçlu Kek",
    ingredient: [
      { name: "Yumurta", quantity: 150 },
      { name: "Havuç", quantity: 300 },
      { name: "Ceviz", quantity: 100 },
      { name: "Ayçiçek yağı", quantity: 200 },
      { name: "Süt", quantity: 100 },
      { name: "Şeker", quantity: 200 },
      { name: "Un", quantity: 300 },
      { name: "Limon kabuğu", quantity: 5 },
      { name: "Tarçın", quantity: 5 },
      { name: "Kabartma tozu", quantity: 10 },
      { name: "Vanilin", quantity: 5 }
    ],
    instructions: "Fırını 180°C'ye ısıtın. Havuçları rendeleyip fazla suyunu sıkın. Yumurtaları şekerle açık renk alana kadar çırpın; sütü ve ayçiçek yağını ekleyin. Un, kabartma tozu, vanilin ve tarçını karıştırıp sıvı karışıma ekleyin. Havuç, ceviz ve limon kabuğunu spatulayla karıştırın. Yağlanmış kek kalıbına döküp yaklaşık 35-40 dakika, ortasına batırılan kürdan temiz çıkana kadar pişirin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 2,
    name: "Sütlaç",
    ingredient: [
      { name: "Pirinç", quantity: 40 },
      { name: "Sıcak su", quantity: 400 },
      { name: "Süt", quantity: 1000 },
      { name: "Şeker", quantity: 180 },
      { name: "Buğday nişastası", quantity: 20 },
      { name: "Su", quantity: 150 },
      { name: "Tarçın", quantity: 4 }
    ],
    instructions: "Pirinci yıkayıp sıcak suyla kısık ateşte yumuşayana ve suyun çoğunu çekene kadar pişirin. Sütü ve şekeri ekleyip ara sıra karıştırarak kaynatın. Buğday nişastasını 150 g suyla pürüzsüz olana kadar açın ve tencereye yavaşça ekleyin. Kıvam alana kadar birkaç dakika karıştırarak pişirin. Kaselere paylaştırıp soğutun; servis ederken tarçın serpin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 3,
    name: "Brownie",
    ingredient: [
      { name: "Yumurta", quantity: 100 },
      { name: "Tereyağı", quantity: 100 },
      { name: "Şeker", quantity: 90 },
      { name: "Bitter çikolata", quantity: 150 },
      { name: "Un", quantity: 60 }
    ],
    instructions: "Fırını 180°C'ye ısıtın. Tereyağını kısık ateşte eritin, ocaktan alıp parçalanmış bitter çikolatayı içinde karıştırarak eritin ve ılımaya bırakın. Yumurtaları şekerle kısa süre çırpın; çikolatalı karışımı ekleyin. Unu eleyip spatulayla sadece birleşene kadar karıştırın. Karışımı küçük bir fırın kabına dökün ve ortası hafif nemli kalacak şekilde yaklaşık 20-25 dakika pişirin. Dilimlemeden önce soğutun.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 4,
    name: "Elmalı Crumble",
    ingredient: [
      { name: "Elma", quantity: 600 },
      { name: "Tereyağı", quantity: 125 },
      { name: "Un", quantity: 150 },
      { name: "Şeker", quantity: 100 },
      { name: "Vanilin", quantity: 5 },
      { name: "Tarçın", quantity: 2 },
      { name: "Tuz", quantity: 1 }
    ],
    instructions: "Fırını 190°C'ye ısıtın. Elmaları soyup küp doğrayın ve tarçınla karıştırarak fırın kabına yayın. Un, şeker, vanilin ve tuzu karıştırın. Soğuk tereyağını küp küp ekleyip parmak uçlarınızla iri kırıntılar oluşana kadar ufalayın. Kırıntıları elmaların üzerine eşitçe yayın. Üzeri altın rengi olup elmalar yumuşayana kadar yaklaşık 30-35 dakika pişirin; ılık servis edin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 5,
    name: "İrmik Helvası",
    ingredient: [
      { name: "İrmik", quantity: 80 },
      { name: "Şeker", quantity: 85 },
      { name: "Su", quantity: 200 },
      { name: "Tereyağı", quantity: 50 },
      { name: "Zeytinyağı", quantity: 65 }
    ],
    instructions: "Şeker ile suyu bir kapta şeker eriyene kadar karıştırın. Tereyağı ve zeytinyağını tencerede ısıtın, irmiği ekleyip orta-kısık ateşte sürekli karıştırarak rengi koyulaşıp kokusu çıkana kadar kavurun. Şekerli suyu dikkatlice ve yavaşça ekleyin; sıçramaya karşı yüzünüzü tencereden uzak tutun. Kısık ateşte karıştırarak suyunu çekmesini bekleyin. Ocağı kapatıp kapağı örtün ve 10 dakika dinlendirin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 6,
    name: "Muzlu Puding",
    ingredient: [
      { name: "Süt", quantity: 1000 },
      { name: "Şeker", quantity: 270 },
      { name: "Un", quantity: 100 },
      { name: "Muz", quantity: 240 },
      { name: "Tereyağı", quantity: 7 },
      { name: "Vanilin", quantity: 5 },
      { name: "Krema", quantity: 200 }
    ],
    instructions: "Süt, şeker ve unu tencerede topak kalmayana kadar çırpın. Orta ateşte sürekli karıştırarak koyulaşıp kaynamaya başlayana kadar pişirin. Ocaktan alıp tereyağı ve vanilini ekleyin; ılınana kadar ara sıra karıştırın. Muzları ezin ve pudinge karıştırın. Kremayı ayrı kapta hafifçe çırpıp pudinge spatulayla yedirin. Kaselere paylaştırın ve buzdolabında soğutun.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 7,
    name: "Pankek",
    ingredient: [
      { name: "Yumurta", quantity: 100 },
      { name: "Şeker", quantity: 90 },
      { name: "Un", quantity: 240 },
      { name: "Süt", quantity: 375 },
      { name: "Ayçiçek yağı", quantity: 56 },
      { name: "Kabartma tozu", quantity: 10 },
      { name: "Vanilin", quantity: 5 },
      { name: "Tuz", quantity: 1 }
    ],
    instructions: "Yumurtaları ve şekeri çırpın. Sütü ve ayçiçek yağını ekleyin. Un, kabartma tozu, vanilin ve tuzu ayrı kapta karıştırıp sıvılara ekleyin; pürüzsüz, akışkan ama yoğun bir hamur elde edene kadar çırpın. Yapışmaz tavayı hafifçe yağlayıp orta ateşte ısıtın. Hamurdan küçük kepçeler dökün. Üst yüzeyde kabarcıklar oluşunca çevirin ve diğer tarafını da altın rengi olana kadar pişirin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 8,
    name: "Magnolia",
    ingredient: [
      { name: "Süt", quantity: 1000 },
      { name: "Şeker", quantity: 200 },
      { name: "Un", quantity: 16 },
      { name: "Nişasta", quantity: 20 },
      { name: "Su", quantity: 200 },
      { name: "Vanilin", quantity: 10 },
      { name: "Bisküvi", quantity: 200 },
      { name: "Muz", quantity: 240 }
    ],
    instructions: "Süt, şeker ve unu tencerede çırpın. Nişastayı 200 g suyla pürüzsüz olana kadar açıp tencereye ekleyin. Orta ateşte sürekli karıştırarak koyulaşana kadar pişirin. Ocaktan alıp vanilini ekleyin ve muhallebiyi ılınana kadar ara sıra karıştırın. Bisküvileri ufalayın, muzları dilimleyin. Kuplara bisküvi, muhallebi ve muz katları yaparak doldurun. Buzdolabında en az 2 saat soğutun.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  }
];
