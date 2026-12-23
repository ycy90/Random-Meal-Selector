export const meals = [
  {
    id: 1,
    name: "Hamburger",
    ingredient: [
      { name: "dana kıyma", quantity: 300 },
      { name: "hamburger ekmeği", quantity: 120 },
      { name: "cheddar peyniri", quantity: 40 },
      { name: "domates", quantity: 60 },
      { name: "kırmızı soğan", quantity: 30 },
      { name: "marul", quantity: 20 },
      { name: "kornişon turşu", quantity: 30 },
      { name: "ketçap", quantity: 20 },
      { name: "sıvı yağ", quantity: 5 },
      { name: "tuz", quantity: 2 },
      { name: "karabiber", quantity: 1 }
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
      { name: "un", quantity: 250 },
      { name: "kuru maya", quantity: 3 },
      { name: "tuz", quantity: 5 },
      { name: "şeker", quantity: 5 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "domates sosu", quantity: 100 },
      { name: "mozzarella", quantity: 125 },
      { name: "hindi jambon", quantity: 50 },
      { name: "mantar", quantity: 50 },
      { name: "siyah zeytin", quantity: 25 },
      { name: "kuru kekik", quantity: 1 }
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
      { name: "dana antrikot", quantity: 400 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 }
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
      { name: "baldo pirinç", quantity: 180 },
      { name: "arpa şehriye", quantity: 20 },
      { name: "tereyağı", quantity: 25 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "tuz", quantity: 4 }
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
      { name: "pilavlık bulgur", quantity: 150 },
      { name: "kuru soğan", quantity: 60 },
      { name: "domates salçası", quantity: 15 },
      { name: "biber salçası", quantity: 10 },
      { name: "tereyağı", quantity: 15 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "kuru nane", quantity: 1 }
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
      { name: "kuru makarna", quantity: 200 },
      { name: "domates", quantity: 250 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "sarımsak", quantity: 5 },
      { name: "tuz", quantity: 3 },
      { name: "kuru kekik", quantity: 1 },
      { name: "karabiber", quantity: 1 }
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
      { name: "kuru makarna", quantity: 200 },
      { name: "kültür mantarı", quantity: 200 },
      { name: "kaşar peyniri", quantity: 100 },
      { name: "kuru soğan", quantity: 50 },
      { name: "sarımsak", quantity: 5 },
      { name: "tereyağı", quantity: 15 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 }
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
      { name: "kemiksiz hindi eti", quantity: 350 },
      { name: "patates", quantity: 180 },
      { name: "havuç", quantity: 100 },
      { name: "kuru soğan", quantity: 60 },
      { name: "sarımsak", quantity: 5 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "limon suyu", quantity: 15 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 }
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
      { name: "dana kıyma", quantity: 250 },
      { name: "bayat ekmek içi", quantity: 40 },
      { name: "kuru soğan", quantity: 50 },
      { name: "yumurta", quantity: 50 },
      { name: "maydanoz", quantity: 10 },
      { name: "ayçiçeği yağı", quantity: 20 },
      { name: "tuz", quantity: 3 },
      { name: "kimyon", quantity: 1 },
      { name: "karabiber", quantity: 1 }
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
      { name: "dana kıyma", quantity: 250 },
      { name: "kuru soğan", quantity: 50 },
      { name: "yumurta", quantity: 50 },
      { name: "galeta unu", quantity: 30 },
      { name: "maydanoz", quantity: 10 },
      { name: "patates", quantity: 350 },
      { name: "domates", quantity: 150 },
      { name: "sivri biber", quantity: 70 },
      { name: "domates salçası", quantity: 15 },
      { name: "sıvı yağ", quantity: 25 },
      { name: "tuz", quantity: 3 },
      { name: "kimyon", quantity: 1 },
      { name: "karabiber", quantity: 1 }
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
      { name: "kemikli tavuk parçaları", quantity: 500 },
      { name: "kefir", quantity: 150 },
      { name: "un", quantity: 100 },
      { name: "mısır nişastası", quantity: 35 },
      { name: "kızartma yağı", quantity: 500 },
      { name: "tuz", quantity: 4 },
      { name: "tatlı toz kırmızı biber", quantity: 2 },
      { name: "sarımsak tozu", quantity: 2 },
      { name: "soğan tozu", quantity: 2 },
      { name: "karabiber", quantity: 1 },
      { name: "beyaz biber", quantity: 1 },
      { name: "kuru kekik", quantity: 1 }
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
      { name: "tavuk göğsü", quantity: 300 },
      { name: "kuru soğan", quantity: 50 },
      { name: "sivri biber", quantity: 60 },
      { name: "kırmızı biber", quantity: 60 },
      { name: "domates", quantity: 150 },
      { name: "domates salçası", quantity: 10 },
      { name: "sıvı yağ", quantity: 15 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "toz kırmızı biber", quantity: 1 }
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
      { name: "dana kuşbaşı", quantity: 300 },
      { name: "kuru soğan", quantity: 80 },
      { name: "sivri biber", quantity: 70 },
      { name: "domates", quantity: 150 },
      { name: "sarımsak", quantity: 5 },
      { name: "domates salçası", quantity: 10 },
      { name: "sıvı yağ", quantity: 15 },
      { name: "tereyağı", quantity: 10 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "pul biber", quantity: 1 }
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
      { name: "patates", quantity: 400 },
      { name: "ayçiçeği yağı", quantity: 500 },
      { name: "tuz", quantity: 3 }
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
      { name: "havuç", quantity: 200 },
      { name: "süzme yoğurt", quantity: 150 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "sarımsak", quantity: 5 },
      { name: "ceviz içi", quantity: 15 },
      { name: "tuz", quantity: 2 }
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
      { name: "kabak", quantity: 300 },
      { name: "havuç", quantity: 100 },
      { name: "yoğurt", quantity: 180 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "ceviz içi", quantity: 15 },
      { name: "dereotu", quantity: 5 },
      { name: "tuz", quantity: 3 }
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
      { name: "çiğ köftelik ince bulgur", quantity: 150 },
      { name: "rendelenmiş domates", quantity: 100 },
      { name: "domates salçası", quantity: 25 },
      { name: "biber salçası", quantity: 20 },
      { name: "isot", quantity: 15 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "nar ekşisi", quantity: 20 },
      { name: "kuru soğan", quantity: 30 },
      { name: "sarımsak", quantity: 5 },
      { name: "maydanoz", quantity: 15 },
      { name: "limon suyu", quantity: 15 },
      { name: "tuz", quantity: 3 }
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
      { name: "kırmızı mercimek", quantity: 120 },
      { name: "ince bulgur", quantity: 60 },
      { name: "kuru soğan", quantity: 50 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "taze soğan", quantity: 20 },
      { name: "maydanoz", quantity: 10 },
      { name: "limon suyu", quantity: 15 },
      { name: "tuz", quantity: 3 },
      { name: "kimyon", quantity: 1 }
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
      { name: "kabak", quantity: 350 },
      { name: "yumurta", quantity: 100 },
      { name: "un", quantity: 60 },
      { name: "beyaz peynir", quantity: 80 },
      { name: "dereotu", quantity: 10 },
      { name: "maydanoz", quantity: 10 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "ayçiçeği yağı", quantity: 250 }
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
      { name: "ince bulgur", quantity: 150 },
      { name: "kuru soğan", quantity: 50 },
      { name: "domates salçası", quantity: 10 },
      { name: "biber salçası", quantity: 10 },
      { name: "zeytinyağı", quantity: 25 },
      { name: "salatalık", quantity: 100 },
      { name: "domates", quantity: 120 },
      { name: "maydanoz", quantity: 15 },
      { name: "marul", quantity: 30 },
      { name: "limon suyu", quantity: 15 },
      { name: "nar ekşisi", quantity: 20 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "pul biber", quantity: 1 },
      { name: "kimyon", quantity: 1 }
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
      { name: "kuru fasulye", quantity: 160 },
      { name: "kuru soğan", quantity: 60 },
      { name: "domates salçası", quantity: 15 },
      { name: "biber salçası", quantity: 10 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 },
      { name: "kimyon", quantity: 1 }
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
      { name: "kuru nohut", quantity: 150 },
      { name: "dana kuşbaşı", quantity: 150 },
      { name: "kuru soğan", quantity: 60 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 },
      { name: "pul biber", quantity: 1 }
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
      { name: "kırmızı mercimek", quantity: 120 },
      { name: "kuru soğan", quantity: 50 },
      { name: "havuç", quantity: 60 },
      { name: "patates", quantity: 80 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "tuz", quantity: 4 },
      { name: "kimyon", quantity: 1 },
      { name: "karabiber", quantity: 1 },
      { name: "limon suyu", quantity: 10 }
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
      { name: "olgun domates", quantity: 400 },
      { name: "kuru soğan", quantity: 50 },
      { name: "tereyağı", quantity: 15 },
      { name: "buğday unu", quantity: 15 },
      { name: "süt", quantity: 100 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "brokoli", quantity: 250 },
      { name: "patates", quantity: 80 },
      { name: "kuru soğan", quantity: 50 },
      { name: "tereyağı", quantity: 15 },
      { name: "süt", quantity: 100 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "kültür mantarı", quantity: 200 },
      { name: "kuru soğan", quantity: 40 },
      { name: "tereyağı", quantity: 15 },
      { name: "buğday unu", quantity: 15 },
      { name: "süt", quantity: 150 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "balkabağı", quantity: 350 },
      { name: "kuru soğan", quantity: 50 },
      { name: "havuç", quantity: 50 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "süt", quantity: 60 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "toz zencefil", quantity: 1 }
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
      { name: "toz tarhana", quantity: 40 },
      { name: "domates salçası", quantity: 10 },
      { name: "tereyağı", quantity: 15 },
      { name: "kuru nane", quantity: 3 },
      { name: "tuz", quantity: 3 }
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
      { name: "brokoli", quantity: 150 },
      { name: "havuç", quantity: 150 },
      { name: "karnabahar", quantity: 150 },
      { name: "tuz", quantity: 3 },
      { name: "limon suyu", quantity: 10 }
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
      { name: "kabak", quantity: 400 },
      { name: "kuru soğan", quantity: 50 },
      { name: "domates", quantity: 150 },
      { name: "pirinç", quantity: 25 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "tuz", quantity: 3 },
      { name: "kuru nane", quantity: 1 }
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
      { name: "taze fasulye", quantity: 400 },
      { name: "kuru soğan", quantity: 60 },
      { name: "domates", quantity: 150 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "tuz", quantity: 3 },
      { name: "toz şeker", quantity: 2 },
      { name: "karabiber", quantity: 1 }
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
      { name: "ıspanak", quantity: 400 },
      { name: "kuru soğan", quantity: 60 },
      { name: "pirinç", quantity: 25 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 }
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
      { name: "kereviz", quantity: 400 },
      { name: "havuç", quantity: 100 },
      { name: "patates", quantity: 100 },
      { name: "kuru soğan", quantity: 50 },
      { name: "portakal suyu", quantity: 100 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "limon suyu", quantity: 15 },
      { name: "tuz", quantity: 3 }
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
      { name: "domates", quantity: 350 },
      { name: "yeşil biber", quantity: 120 },
      { name: "yumurta", quantity: 200 },
      { name: "tereyağı", quantity: 15 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "pul biber", quantity: 1 }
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
      { name: "tost ekmeği", quantity: 160 },
      { name: "sucuk", quantity: 80 },
      { name: "kaşar peyniri", quantity: 80 },
      { name: "tereyağı", quantity: 10 }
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
      { name: "patates", quantity: 450 },
      { name: "kuru soğan", quantity: 60 },
      { name: "yeşil biber", quantity: 60 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 },
      { name: "pul biber", quantity: 1 }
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
      { name: "dana antrikot", quantity: 300 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 }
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
      { name: "dana bonfile", quantity: 300 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "tereyağı", quantity: 25 },
      { name: "sarımsak", quantity: 5 },
      { name: "maydanoz", quantity: 5 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 }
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
      { name: "levrek fileto", quantity: 400 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "limon suyu", quantity: 15 },
      { name: "sarımsak", quantity: 5 },
      { name: "kuru kekik", quantity: 2 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 }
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
      { name: "somon fileto", quantity: 360 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "limon suyu", quantity: 15 },
      { name: "sarımsak", quantity: 5 },
      { name: "dereotu", quantity: 3 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 }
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
      { name: "şinitzel", quantity: 300 },
      { name: "ayçiçeği yağı", quantity: 15 }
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
      { name: "ayçiçeği yağı", quantity: 15 }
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
      { name: "chicken tenders", quantity: 300 },
      { name: "ayçiçeği yağı", quantity: 20 }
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
      { name: "pane balık", quantity: 300 },
      { name: "ayçiçeği yağı", quantity: 15 }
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
      { name: "hazır pizza", quantity: 350 }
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
      { name: "arpa şehriye", quantity: 50 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "sıcak su veya tavuk suyu", quantity: 700 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 },
      { name: "kuru nane", quantity: 2 }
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
      { name: "lazanya yaprağı", quantity: 120 },
      { name: "dana kıyma", quantity: 200 },
      { name: "kuru soğan", quantity: 50 },
      { name: "domates", quantity: 150 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "tereyağı", quantity: 15 },
      { name: "buğday unu", quantity: 20 },
      { name: "süt", quantity: 300 },
      { name: "kaşar peyniri", quantity: 60 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "buğday unu", quantity: 250 },
      { name: "kuru maya", quantity: 4 },
      { name: "toz şeker", quantity: 3 },
      { name: "tuz", quantity: 4 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "dana kıyma veya beyaz peynir", quantity: 150 },
      { name: "kuru soğan", quantity: 40 },
      { name: "domates", quantity: 50 },
      { name: "yeşil biber", quantity: 30 },
      { name: "maydanoz", quantity: 10 }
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
      { name: "yağlı kuzu kıyma", quantity: 300 },
      { name: "kapya biber", quantity: 50 },
      { name: "pul biber", quantity: 4 },
      { name: "isot", quantity: 2 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "kuru soğan", quantity: 100 },
      { name: "sumak", quantity: 2 },
      { name: "maydanoz", quantity: 10 },
      { name: "lavaş", quantity: 100 }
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
      { name: "dana kıyma", quantity: 250 },
      { name: "lavaş", quantity: 120 },
      { name: "sarımsak", quantity: 5 },
      { name: "yoğurt", quantity: 120 },
      { name: "domates salçası", quantity: 15 },
      { name: "tereyağı", quantity: 20 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "pul biber", quantity: 1 }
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
      { name: "dana kıyma", quantity: 200 },
      { name: "pirinç", quantity: 25 },
      { name: "kuru soğan", quantity: 50 },
      { name: "patates", quantity: 150 },
      { name: "havuç", quantity: 70 },
      { name: "buğday unu", quantity: 15 },
      { name: "domates salçası", quantity: 15 },
      { name: "ayçiçeği yağı", quantity: 15 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "tavuk göğsü", quantity: 200 },
      { name: "pirinç", quantity: 40 },
      { name: "havuç", quantity: 60 },
      { name: "yumurta sarısı", quantity: 20 },
      { name: "buğday unu", quantity: 10 },
      { name: "limon suyu", quantity: 15 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 },
      { name: "maydanoz", quantity: 5 }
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
      { name: "hazır mantı", quantity: 300 },
      { name: "tuz", quantity: 3 },
      { name: "yoğurt", quantity: 150 },
      { name: "sarımsak", quantity: 5 },
      { name: "tereyağı", quantity: 20 },
      { name: "domates salçası", quantity: 10 },
      { name: "pul biber", quantity: 1 }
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
      { name: "hazır et döner", quantity: 250 },
      { name: "hazır kızarmış ekmek parçaları", quantity: 100 },
      { name: "yoğurt", quantity: 120 },
      { name: "domates", quantity: 150 },
      { name: "domates salçası", quantity: 15 },
      { name: "tereyağı", quantity: 25 },
      { name: "tuz", quantity: 3 }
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
      { name: "et veya tavuk döner", quantity: 250 }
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
      { name: "marul", quantity: 100 },
      { name: "roka", quantity: 40 },
      { name: "maydanoz", quantity: 30 },
      { name: "salatalık", quantity: 100 },
      { name: "domates", quantity: 100 },
      { name: "limon suyu", quantity: 15 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "tuz", quantity: 3 }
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
      { name: "yeşil mercimek", quantity: 100 },
      { name: "kuskus makarna", quantity: 80 },
      { name: "mısır", quantity: 80 },
      { name: "salatalık turşusu", quantity: 100 },
      { name: "taze soğan", quantity: 30 },
      { name: "maydanoz", quantity: 15 },
      { name: "limon suyu", quantity: 15 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 }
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
      { name: "domates", quantity: 200 },
      { name: "salatalık", quantity: 150 },
      { name: "yeşil biber", quantity: 60 },
      { name: "kuru soğan", quantity: 40 },
      { name: "maydanoz", quantity: 15 },
      { name: "limon suyu", quantity: 15 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "tuz", quantity: 3 }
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
      { name: "domates", quantity: 200 },
      { name: "salatalık", quantity: 100 },
      { name: "yeşil biber", quantity: 60 },
      { name: "kuru soğan", quantity: 50 },
      { name: "maydanoz", quantity: 15 },
      { name: "ceviz içi", quantity: 30 },
      { name: "nar ekşisi", quantity: 20 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "sumak", quantity: 2 },
      { name: "tuz", quantity: 3 }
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
      { name: "tavuk göğsü", quantity: 250 },
      { name: "soğuk pişmiş pirinç", quantity: 300 },
      { name: "yumurta", quantity: 100 },
      { name: "havuç", quantity: 60 },
      { name: "bezelye", quantity: 50 },
      { name: "taze soğan", quantity: 30 },
      { name: "soya sosu", quantity: 30 },
      { name: "bal", quantity: 25 },
      { name: "mısır nişastası", quantity: 5 },
      { name: "pirinç sirkesi", quantity: 10 },
      { name: "sarımsak", quantity: 5 },
      { name: "taze zencefil", quantity: 5 },
      { name: "ayçiçeği yağı", quantity: 15 },
      { name: "susam yağı", quantity: 5 }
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
      { name: "tavuk göğsü", quantity: 250 },
      { name: "soğuk pişmiş pirinç", quantity: 300 },
      { name: "yumurta", quantity: 100 },
      { name: "havuç", quantity: 60 },
      { name: "bezelye", quantity: 50 },
      { name: "taze soğan", quantity: 30 },
      { name: "soya sosu", quantity: 20 },
      { name: "şekersiz yer fıstığı ezmesi", quantity: 40 },
      { name: "hindistan cevizi sütü", quantity: 60 },
      { name: "limon suyu", quantity: 15 },
      { name: "bal", quantity: 10 },
      { name: "sarımsak", quantity: 5 },
      { name: "taze zencefil", quantity: 5 },
      { name: "ayçiçeği yağı", quantity: 15 },
      { name: "susam yağı", quantity: 5 }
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
      { name: "pane kalamar", quantity: 300 },
      { name: "ayçiçeği yağı", quantity: 20 },
      { name: "tarator sos", quantity: 50 },
      { name: "limon", quantity: 30 }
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
      { name: "mozzarella sticks", quantity: 250 },
      { name: "ayçiçeği yağı", quantity: 20 }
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
      { name: "soğan halkası", quantity: 300 },
      { name: "ayçiçeği yağı", quantity: 20 }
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
      { name: "hazır pinsa tabanı", quantity: 230 },
      { name: "domates sosu", quantity: 100 },
      { name: "kaşar peyniri", quantity: 100 },
      { name: "domates", quantity: 100 },
      { name: "kuru kekik", quantity: 2 },
      { name: "zeytinyağı", quantity: 5 }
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
      { name: "hazır Flammkuchen hamuru", quantity: 250 },
      { name: "crème fraîche", quantity: 100 },
      { name: "füme bacon", quantity: 60 },
      { name: "kuru soğan", quantity: 50 },
      { name: "kültür mantarı", quantity: 60 },
      { name: "kırmızı biber", quantity: 50 },
      { name: "kaşar peyniri", quantity: 50 },
      { name: "karabiber", quantity: 1 }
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
      { name: "karnabahar, kabak veya patates", quantity: 500 },
      { name: "tereyağı", quantity: 20 },
      { name: "buğday unu", quantity: 20 },
      { name: "süt", quantity: 250 },
      { name: "kaşar peyniri", quantity: 80 },
      { name: "tuz", quantity: 3 },
      { name: "karabiber", quantity: 1 },
      { name: "muskat", quantity: 1 }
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
      { name: "patlıcan", quantity: 400 },
      { name: "dana kıyma", quantity: 150 },
      { name: "kuru soğan", quantity: 60 },
      { name: "yeşil biber", quantity: 50 },
      { name: "domates", quantity: 150 },
      { name: "domates salçası", quantity: 10 },
      { name: "sarımsak", quantity: 10 },
      { name: "zeytinyağı", quantity: 25 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "patlıcan", quantity: 350 },
      { name: "dana kıyma", quantity: 150 },
      { name: "kuru soğan", quantity: 60 },
      { name: "yeşil biber", quantity: 50 },
      { name: "domates", quantity: 150 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "patlıcan", quantity: 400 },
      { name: "kuru soğan", quantity: 120 },
      { name: "domates", quantity: 200 },
      { name: "yeşil biber", quantity: 60 },
      { name: "sarımsak", quantity: 10 },
      { name: "zeytinyağı", quantity: 35 },
      { name: "toz şeker", quantity: 3 },
      { name: "tuz", quantity: 4 },
      { name: "maydanoz", quantity: 10 }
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
      { name: "pırasa", quantity: 500 },
      { name: "havuç", quantity: 100 },
      { name: "kuru soğan", quantity: 50 },
      { name: "pirinç", quantity: 25 },
      { name: "zeytinyağı", quantity: 25 },
      { name: "limon suyu", quantity: 20 },
      { name: "toz şeker", quantity: 3 },
      { name: "tuz", quantity: 4 }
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
      { name: "enginar kalbi", quantity: 400 },
      { name: "havuç", quantity: 80 },
      { name: "patates", quantity: 80 },
      { name: "bezelye", quantity: 50 },
      { name: "kuru soğan", quantity: 50 },
      { name: "zeytinyağı", quantity: 25 },
      { name: "limon suyu", quantity: 20 },
      { name: "toz şeker", quantity: 3 },
      { name: "tuz", quantity: 4 },
      { name: "dereotu", quantity: 5 }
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
      { name: "karnabahar", quantity: 400 },
      { name: "yumurta", quantity: 100 },
      { name: "buğday unu", quantity: 60 },
      { name: "süt", quantity: 50 },
      { name: "galeta unu", quantity: 120 },
      { name: "ayçiçeği yağı", quantity: 180 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 },
      { name: "yoğurt", quantity: 150 },
      { name: "sarımsak", quantity: 5 }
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
      { name: "patlıcan", quantity: 150 },
      { name: "kabak", quantity: 150 },
      { name: "patates", quantity: 150 },
      { name: "yeşil biber", quantity: 100 },
      { name: "ayçiçeği yağı", quantity: 180 },
      { name: "domates", quantity: 150 },
      { name: "sarımsak", quantity: 5 },
      { name: "yoğurt", quantity: 150 },
      { name: "tuz", quantity: 4 }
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
      { name: "patates", quantity: 500 },
      { name: "tereyağı", quantity: 30 },
      { name: "süt", quantity: 120 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "patates", quantity: 300 },
      { name: "dana kuşbaşı", quantity: 150 },
      { name: "kuru soğan", quantity: 60 },
      { name: "yeşil biber", quantity: 50 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 },
      { name: "pul biber", quantity: 1 }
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
      { name: "dolmalık biber", quantity: 400 },
      { name: "pirinç", quantity: 120 },
      { name: "kuru soğan", quantity: 80 },
      { name: "domates", quantity: 100 },
      { name: "domates salçası", quantity: 15 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "maydanoz", quantity: 10 },
      { name: "kuru nane", quantity: 3 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "salamura asma yaprağı", quantity: 200 },
      { name: "pirinç", quantity: 100 },
      { name: "kuru soğan", quantity: 60 },
      { name: "zeytinyağı", quantity: 25 },
      { name: "kuş üzümü", quantity: 10 },
      { name: "dolmalık fıstık", quantity: 10 },
      { name: "maydanoz", quantity: 10 },
      { name: "dereotu", quantity: 5 },
      { name: "kuru nane", quantity: 3 },
      { name: "limon suyu", quantity: 15 },
      { name: "tuz", quantity: 3 },
      { name: "yenibahar", quantity: 1 }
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
      { name: "börek", quantity: 400 }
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
      { name: "hazır yufka", quantity: 150 },
      { name: "beyaz peynir", quantity: 120 },
      { name: "maydanoz", quantity: 10 },
      { name: "yumurta", quantity: 10 },
      { name: "ayçiçeği yağı", quantity: 150 }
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
      { name: "patlıcan", quantity: 300 },
      { name: "kabak", quantity: 150 },
      { name: "kapya biber", quantity: 75 },
      { name: "domates", quantity: 150 },
      { name: "sarımsak", quantity: 5 },
      { name: "ayçiçeği yağı", quantity: 150 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 },
      { name: "pul biber", quantity: 1 }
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
      { name: "fırın makarnası", quantity: 250 },
      { name: "süt", quantity: 400 },
      { name: "tereyağı", quantity: 30 },
      { name: "un", quantity: 25 },
      { name: "rendelenmiş kaşar peyniri", quantity: 150 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "pirinç", quantity: 180 },
      { name: "konserve garnitür", quantity: 100 },
      { name: "tereyağı", quantity: 25 },
      { name: "tuz", quantity: 4 }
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
      { name: "uzun taneli pirinç", quantity: 180 },
      { name: "kuşbaşı dana eti", quantity: 200 },
      { name: "havuç", quantity: 150 },
      { name: "kuru soğan", quantity: 80 },
      { name: "ayçiçeği yağı", quantity: 25 },
      { name: "sarımsak", quantity: 30 },
      { name: "kimyon", quantity: 2 },
      { name: "tuz", quantity: 4 }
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
      { name: "kırmızı mercimek", quantity: 60 },
      { name: "ince bulgur", quantity: 20 },
      { name: "pirinç", quantity: 20 },
      { name: "kuru soğan", quantity: 50 },
      { name: "tereyağı", quantity: 15 },
      { name: "domates salçası", quantity: 10 },
      { name: "biber salçası", quantity: 5 },
      { name: "kuru nane", quantity: 3 },
      { name: "pul biber", quantity: 1 },
      { name: "tuz", quantity: 4 }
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
      { name: "yoğurt", quantity: 200 },
      { name: "pirinç", quantity: 40 },
      { name: "yumurta sarısı", quantity: 20 },
      { name: "un", quantity: 10 },
      { name: "tereyağı", quantity: 15 },
      { name: "kuru nane", quantity: 3 },
      { name: "tuz", quantity: 4 }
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
      { name: "tavuk göğsü", quantity: 250 },
      { name: "ceviz içi", quantity: 80 },
      { name: "bayat ekmek içi", quantity: 50 },
      { name: "sarımsak", quantity: 5 },
      { name: "zeytinyağı", quantity: 10 },
      { name: "toz kırmızı biber", quantity: 2 },
      { name: "tuz", quantity: 4 }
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
      { name: "beyaz peynir", quantity: 150 },
      { name: "lor peyniri", quantity: 80 },
      { name: "ceviz içi", quantity: 25 },
      { name: "badem içi", quantity: 15 },
      { name: "sarımsak", quantity: 5 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "dereotu", quantity: 10 },
      { name: "maydanoz", quantity: 5 }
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
      { name: "paketlenmiş patlıcan ezme", quantity: 250 }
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
      { name: "patates", quantity: 200 },
      { name: "havuç", quantity: 100 },
      { name: "bezelye", quantity: 80 },
      { name: "kornişon turşu", quantity: 50 },
      { name: "mayonez", quantity: 100 },
      { name: "tuz", quantity: 3 }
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
      { name: "haşlanmış kuru fasulye", quantity: 250 },
      { name: "tahin", quantity: 40 },
      { name: "limon suyu", quantity: 20 },
      { name: "sarımsak", quantity: 5 },
      { name: "domates", quantity: 120 },
      { name: "kuru soğan", quantity: 60 },
      { name: "haşlanmış yumurta", quantity: 100 },
      { name: "maydanoz", quantity: 10 },
      { name: "tuz", quantity: 4 },
      { name: "kimyon", quantity: 2 }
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
      { name: "dana bonfile veya kontrfile", quantity: 250 },
      { name: "patates", quantity: 300 },
      { name: "yoğurt", quantity: 150 },
      { name: "sarımsak", quantity: 5 },
      { name: "domates", quantity: 150 },
      { name: "tereyağı", quantity: 15 },
      { name: "ayçiçeği yağı", quantity: 300 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
      { name: "orta yağlı dana kıyma", quantity: 300 },
      { name: "kuru soğan", quantity: 80 },
      { name: "kırmızı kapya biber", quantity: 50 },
      { name: "yeşil biber", quantity: 50 },
      { name: "domates", quantity: 150 },
      { name: "maydanoz", quantity: 15 },
      { name: "sarımsak", quantity: 5 },
      { name: "biber salçası", quantity: 15 },
      { name: "tuz", quantity: 4 },
      { name: "pul biber", quantity: 2 },
      { name: "karabiber", quantity: 1 }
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
      { name: "tavuk but", quantity: 500 },
      { name: "patates", quantity: 250 },
      { name: "kuru soğan", quantity: 100 },
      { name: "zeytinyağı", quantity: 20 },
      { name: "domates salçası", quantity: 20 },
      { name: "yoğurt", quantity: 40 },
      { name: "sarımsak", quantity: 5 },
      { name: "tuz", quantity: 4 },
      { name: "toz kırmızı biber", quantity: 2 },
      { name: "karabiber", quantity: 1 }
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
      { name: "yoğurt", quantity: 250 },
      { name: "salatalık", quantity: 150 },
      { name: "sarımsak", quantity: 5 },
      { name: "kuru nane", quantity: 2 },
      { name: "zeytinyağı", quantity: 5 },
      { name: "tuz", quantity: 3 }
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
      { name: "hazır lahmacun", quantity: 360 }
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
      { name: "büyük kuru soğan", quantity: 300 },
      { name: "un", quantity: 60 },
      { name: "mısır nişastası", quantity: 15 },
      { name: "yumurta", quantity: 50 },
      { name: "süt", quantity: 100 },
      { name: "galeta unu", quantity: 50 },
      { name: "toz kırmızı biber", quantity: 3 },
      { name: "sarımsak tozu", quantity: 2 },
      { name: "tuz", quantity: 3 },
      { name: "ayçiçeği yağı", quantity: 500 },
      { name: "mayonez", quantity: 50 },
      { name: "ketçap", quantity: 15 }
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
      { name: "tavuk göğsü", quantity: 300 },
      { name: "kuru soğan", quantity: 60 },
      { name: "yoğurt", quantity: 50 },
      { name: "zeytinyağı", quantity: 15 },
      { name: "domates salçası", quantity: 10 },
      { name: "sarımsak", quantity: 5 },
      { name: "toz kırmızı biber", quantity: 3 },
      { name: "kimyon", quantity: 2 },
      { name: "tuz", quantity: 4 },
      { name: "karabiber", quantity: 1 }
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
    ingredient: ["Havuç", "Un", "Yumurta", "Şeker", "Sıvı yağ", "Tarçın", "Kabartma tozu"],
    instructions: "Yumurtayı şekerle çırpın. Rendelenmiş havuç ve diğer malzemeleri ekleyip karıştırın. Kalıba dökün ve 180°C fırında yaklaşık 35 dakika pişirin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 2,
    name: "Sütlaç",
    ingredient: ["Süt", "Pirinç", "Şeker", "Su", "Tarçın"],
    instructions: "Pirinci suda yumuşayana kadar pişirin. Süt ve şekeri ekleyip kıvam alana kadar kaynatın. Kaselere paylaştırıp soğuk servis edin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 3,
    name: "Brownie",
    ingredient: ["Bitter çikolata", "Tereyağı", "Yumurta", "Şeker", "Un", "Kakao"],
    instructions: "Çikolata ve tereyağını eritin. Yumurta ve şekeri çırpıp çikolatayla karıştırın; un ve kakaoyu ekleyin. 180°C fırında yaklaşık 20 dakika pişirin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 4,
    name: "Elmalı Crumble",
    ingredient: ["Elma", "Un", "Yulaf", "Tereyağı", "Şeker", "Tarçın"],
    instructions: "Doğranmış elmaları tarçınla fırın kabına alın. Un, yulaf, tereyağı ve şekeri ufalayarak üstüne serpin. 180°C fırında üzeri kızarana kadar pişirin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 5,
    name: "İrmik Helvası",
    ingredient: ["İrmik", "Tereyağı", "Şeker", "Süt", "Su"],
    instructions: "İrmiği tereyağında kokusu çıkana kadar kavurun. Süt, su ve şekeri ekleyip karıştırın. Suyunu çekince ocaktan alıp dinlendirin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 6,
    name: "Muzlu Puding",
    ingredient: ["Muz", "Süt", "Şeker", "Mısır nişastası", "Vanilin"],
    instructions: "Süt, şeker ve nişastayı tencerede karıştırarak koyulaşana kadar pişirin. Vanilin ekleyin, kaselere muz dilimleriyle birlikte paylaştırıp soğutun.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 7,
    name: "Pankek",
    ingredient: ["Un", "Süt", "Yumurta", "Şeker", "Kabartma tozu"],
    instructions: "Tüm malzemeleri pürüzsüz olana kadar çırpın. Hamurdan küçük porsiyonlar alıp yağlanmış tavada iki tarafını da pişirin.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  },
  {
    id: 8,
    name: "Magnolia",
    ingredient: ["Süt", "Un", "Şeker", "Bisküvi", "Muz", "Vanilin"],
    instructions: "Süt, un ve şekeri karıştırarak koyulaşana kadar pişirin; vanilin ekleyip soğutun. Bardaklara bisküvi kırıntısı ve muzla kat kat doldurun.",
    role: ["dessert"],
    category: ["carbohydrate"],
    image: ""
  }
];
