(function() {
  // Порядок переводов: en, kk, tr, uz, de, fr, es, zh, ko
  var LANGS = ['en', 'kk', 'tr', 'uz', 'de', 'fr', 'es', 'zh', 'ko'];

  var CATEGORIES = {
    'Завтраки': ['Breakfast', 'Таңғы астар', 'Kahvaltılar', 'Nonushtalar', 'Frühstück', 'Petit-déjeuner', 'Desayunos', '早餐', '조식'],
    'Закуски': ['Appetizers', 'Тіскебасарлар', 'Mezeler', 'Gazaklar', 'Vorspeisen', 'Entrées', 'Entrantes', '开胃菜', '전채 요리'],
    'Салаты': ['Salads', 'Салаттар', 'Salatalar', 'Salatlar', 'Salate', 'Salades', 'Ensaladas', '沙拉', '샐러드'],
    'Супы': ['Soups', 'Сорпалар', 'Çorbalar', 'Sho‘rvalar', 'Suppen', 'Soupes', 'Sopas', '汤', '수프'],
    'Горячие блюда': ['Main Dishes', 'Ыстық тағамдар', 'Ana Yemekler', 'Issiq taomlar', 'Hauptgerichte', 'Plats Principaux', 'Platos Principales', '主菜', '메인 요리'],
    'Фастфуд': ['Fast Food', 'Фастфуд', 'Fast Food', 'Fast-fud', 'Fast Food', 'Restauration rapide', 'Comida rápida', '快餐', '패스트푸드'],
    'Гарниры': ['Side Dishes', 'Гарнирлер', 'Garnitürler', 'Garnirlar', 'Beilagen', 'Accompagnements', 'Guarniciones', '配菜', '사이드 메뉴'],
    'Безалкогольные напитки': ['Soft Drinks', 'Алкогольсіз сусындар', 'Alkolsüz İçecekler', 'Alkogolsiz ichimliklar', 'Alkoholfreie Getränke', 'Boissons sans alcool', 'Bebidas sin alcohol', '无酒精饮料', '무알코올 음료'],
    'Лимонады': ['Lemonades', 'Лимонадтар', 'Limonatalar', 'Limonadlar', 'Limonaden', 'Limonades', 'Limonadas', '柠檬水', '레모네이드'],
    'Вино': ['Wine', 'Шарап', 'Şarap', 'Vino', 'Wein', 'Vin', 'Vino', '葡萄酒', '와인'],
    'Шампанское': ['Champagne', 'Шампан', 'Şampanya', 'Shampan', 'Champagner', 'Champagne', 'Champán', '香槟', '샴페인'],
    'Пиво': ['Beer', 'Сыра', 'Bira', 'Pivo', 'Bier', 'Bière', 'Cerveza', '啤酒', '맥주'],
    'Водка': ['Vodka', 'Арақ', 'Votka', 'Aroq', 'Wodka', 'Vodka', 'Vodka', '伏特加', '보드카'],
    'Коньяк': ['Cognac', 'Коньяк', 'Konyak', 'Konyak', 'Cognac', 'Cognac', 'Coñac', '白兰地', '코냑'],
    'Виски': ['Whisky', 'Виски', 'Viski', 'Viski', 'Whisky', 'Whisky', 'Whisky', '威士忌', '위스키'],
    'Сигареты и товары': ['Cigarettes & Goods', 'Темекі және тауарлар', 'Sigara ve Ürünler', 'Sigaretlar va tovarlar', 'Zigaretten & Waren', 'Cigarettes et articles', 'Cigarrillos y artículos', '香烟及商品', '담배 및 상품'],
    'Чай': ['Tea', 'Шай', 'Çay', 'Choy', 'Tee', 'Thé', 'Té', '茶', '차'],
    'Кофе': ['Coffee', 'Кофе', 'Kahve', 'Qahva', 'Kaffee', 'Café', 'Café', '咖啡', '커피'],
    'Десерты': ['Desserts', 'Тәттілер', 'Tatlılar', 'Desertlar', 'Desserts', 'Desserts', 'Postres', '甜点', '디저트'],
    'К пиву': ['Beer Snacks', 'Сыраға арналған тіскебасарлар', 'Bira Yanı', 'Pivoga gazak', 'Bierbegleiter', 'Pour la bière', 'Para la cerveza', '啤酒小食', '맥주 안주'],
    'Коктейли': ['Cocktails', 'Коктейльдер', 'Kokteyller', 'Kokteyllar', 'Cocktails', 'Cocktails', 'Cócteles', '鸡尾酒', '칵테일'],
    'Апперитивы': ['Aperitifs', 'Аперитивтер', 'Aperatifler', 'Aperitivlar', 'Aperitifs', 'Apéritifs', 'Aperitivos', '开胃酒', '아페리티프'],
    'Текила / Ром / Джин': ['Tequila / Rum / Gin', 'Текила / Ром / Джин', 'Tekila / Rom / Cin', 'Tekila / Rom / Jin', 'Tequila / Rum / Gin', 'Tequila / Rhum / Gin', 'Tequila / Ron / Ginebra', '龙舌兰/朗姆酒/金酒', '데킬라 / 럼 / 진']
  };

  var BASES = {
    'Каша': ['Porridge', 'Ботқа', 'Yulaf lapası', 'Bo‘tqa', 'Haferbrei', 'Bouillie', 'Gachas', '粥', '죽'],
    'Глазунья/омлет/скрэмбл': ['Fried eggs / omelette / scramble', 'Қуырылған жұмыртқа / омлет / скрембл', 'Sahanda yumurta / omlet / scramble', 'Qovurilgan tuxum / omlet / skrembl', 'Spiegelei / Omelett / Rührei', 'Œufs au plat / omelette / brouillés', 'Huevos fritos / tortilla / revueltos', '煎蛋/煎蛋卷/炒蛋', '계란 프라이 / 오믈렛 / 스크램블'],
    'Творог со сметаной': ['Cottage cheese with sour cream', 'Қаймақ қосылған сүзбе', 'Ekşi kremalı lor peyniri', 'Qaymoqli tvorog', 'Quark mit saurer Sahne', 'Fromage blanc à la crème aigre', 'Requesón con crema agria', '酸奶油奶酪', '사워크림을 곁들인 코티지치즈'],
    'Сырники со сметаной': ['Syrniki with sour cream', 'Қаймақ қосылған сырник', 'Ekşi kremalı syrniki', 'Qaymoqli sirnik', 'Syrniki mit saurer Sahne', 'Syrniki à la crème aigre', 'Syrniki con crema agria', '酸奶油奶酪饼', '사워크림을 곁들인 시르니키'],
    'Блинчики с творогом': ['Cottage cheese pancakes', 'Сүзбелі құймақ', 'Lor peynirli krep', 'Tvorogli quymoq', 'Pfannkuchen mit Quark', 'Crêpes au fromage blanc', 'Crepes de requesón', '奶酪煎饼', '코티지치즈 팬케이크'],
    'Шакшука': ['Shakshuka', 'Шакшука', 'Şakşuka', 'Shakshuka', 'Shakshuka', 'Chakchouka', 'Shakshuka', '沙克舒卡', '샥슈카'],
    'Английский завтрак': ['English breakfast', 'Ағылшын таңғы асы', 'İngiliz kahvaltısı', 'Inglizcha nonushta', 'Englisches Frühstück', 'Petit-déjeuner anglais', 'Desayuno inglés', '英式早餐', '잉글리시 브렉퍼스트'],
    'Казахский завтрак': ['Kazakh breakfast', 'Қазақша таңғы ас', 'Kazak kahvaltısı', 'Qozoqcha nonushta', 'Kasachisches Frühstück', 'Petit-déjeuner kazakh', 'Desayuno kazajo', '哈萨克早餐', '카자흐 조식'],
    'Скрэмбл с лососем и авокадо': ['Scramble with salmon and avocado', 'Албырт пен авокадолы скрембл', 'Somon ve avokadolu scramble', 'Losos va avokadoli skrembl', 'Rührei mit Lachs und Avocado', 'Œufs brouillés au saumon et avocat', 'Revuelto con salmón y aguacate', '三文鱼牛油果炒蛋', '연어와 아보카도 스크램블'],
    'Холодец с горчицей и хреном': ['Aspic with mustard and horseradish', 'Қыша мен ашыттырғы қосылған тұздалған ет', 'Hardal ve yaban turpu ile et jölesi', 'Xantal va xren bilan sovuq go‘sht', 'Sülze mit Senf und Meerrettich', 'Viande en gelée à la moutarde et au raifort', 'Gelatina de carne con mostaza y rábano picante', '配芥末和辣根的肉冻', '겨자와 서양고추냉이를 곁들인 젤리 고기'],
    'Брускетта с лососем': ['Bruschetta with salmon', 'Албыртты брускетта', 'Somonlu bruschetta', 'Lososli brusketta', 'Bruschetta mit Lachs', 'Bruschetta au saumon', 'Bruschetta con salmón', '三文鱼意式烤面包', '연어 브루스케타'],
    'Кавказская нарезка': ['Caucasian cold cuts platter', 'Кавказдық кесінділер', 'Kafkas mezesi tabağı', 'Kavkaz assortisi', 'Kaukasische Aufschnittplatte', 'Assortiment caucasien', 'Surtido caucásico', '高加索拼盘', '코카서스 모둠 플래터'],
    'Погребок': ['Pickles platter', 'Тұздалған көкөністер', 'Turşu tabağı', 'Tuzlamalar', 'Eingelegtes Gemüse', 'Assortiment de conserves', 'Encurtidos', '腌菜拼盘', '절임 모둠'],
    'Русская закуска': ['Russian appetizer platter', 'Орыс тіскебасары', 'Rus meze tabağı', 'Rus gazagi', 'Russische Vorspeisenplatte', 'Assiette d’entrées russes', 'Aperitivo ruso', '俄式冷盘', '러시안 전채 모둠'],
    'Салат свежий': ['Fresh salad', 'Жаңа салат', 'Taze salata', 'Yangi salat', 'Frischer Salat', 'Salade fraîche', 'Ensalada fresca', '新鲜蔬菜沙拉', '신선 샐러드'],
    'Салат греческий': ['Greek salad', 'Грек салаты', 'Yunan salatası', 'Yunon salati', 'Griechischer Salat', 'Salade grecque', 'Ensalada griega', '希腊沙拉', '그리스 샐러드'],
    'Оливье с курицей': ['Olivier salad with chicken', 'Тауық қосылған Оливье', 'Tavuklu Olivier salatası', 'Tovuqli Olivye', 'Olivier-Salat mit Hähnchen', 'Salade Olivier au poulet', 'Ensalada Olivier con pollo', '鸡肉奥利维耶沙拉', '치킨 올리비에 샐러드'],
    'Сельдь под шубой': ['Herring under a fur coat', 'Сельдь «Тон астындағы»', 'Kürk mantolu ringa', 'Seld “Shuba” ostida', 'Hering im Pelzmantel', 'Hareng sous la fourrure', 'Arenque bajo abrigo', '“皮草大衣”鲱鱼沙拉', '청어 샐러드 (셀도 포드 슈보이)'],
    'Цезарь с курицей': ['Chicken Caesar salad', 'Тауық қосылған Цезарь салаты', 'Tavuklu Sezar salatası', 'Tovuqli Sezar salati', 'Caesar Salat mit Hähnchen', 'Salade César au poulet', 'Ensalada César con pollo', '鸡肉凯撒沙拉', '치킨 시저 샐러드'],
    'Цезарь с креветками': ['Shrimp Caesar salad', 'Асшаян қосылған Цезарь салаты', 'Karidesli Sezar salatası', 'Krevetkali Sezar salati', 'Caesar Salat mit Garnelen', 'Salade César aux crevettes', 'Ensalada César con gambas', '虾仁凯撒沙拉', '새우 시저 샐러드'],
    'Салат с жареными баклажанами': ['Salad with fried eggplant', 'Қуырылған баялды салат', 'Kızarmış patlıcanlı salata', 'Qovurilgan baqlajonli salat', 'Salat mit gebratener Aubergine', 'Salade aux aubergines frites', 'Ensalada con berenjena frita', '炸茄子沙拉', '튀긴 가지 샐러드'],
    'Теплый салат с телятиной': ['Warm veal salad', 'Бұзау еті қосылған жылы салат', 'Ilık dana eti salatası', 'Iliq buzoq go‘shtli salat', 'Warmer Kalbfleischsalat', 'Salade tiède au veau', 'Ensalada templada de ternera', '温小牛肉沙拉', '따뜻한 송아지 고기 샐러드'],
    'Лапша по-домашнему': ['Homemade noodle soup', 'Үй кеспесі', 'Ev usulü erişte çorbası', 'Uy usulidagi lag‘mon sho‘rva', 'Hausgemachte Nudelsuppe', 'Soupe de nouilles maison', 'Sopa de fideos casera', '家常面汤', '수제 국수'],
    'Чечевичный суп': ['Lentil soup', 'Жасымық сорпасы', 'Mercimek çorbası', 'Yasmiq sho‘rva', 'Linsensuppe', 'Soupe de lentilles', 'Sopa de lentejas', '扁豆汤', '렌틸콩 수프'],
    'Борщ со сметаной': ['Borscht with sour cream', 'Қаймақ қосылған борщ', 'Ekşi kremalı borş', 'Qaymoqli borsh', 'Borschtsch mit saurer Sahne', 'Bortsch à la crème aigre', 'Borscht con crema agria', '酸奶油罗宋汤', '사워크림을 곁들인 보르시'],
    'Пельмени с/без бульона': ['Pelmeni with/without broth', 'Сорпалы/сорпасыз тұшпара', 'Çorbalı/çorbasız pelmeni', 'Sho‘rvali/sho‘rvasiz chuchvara', 'Pelmeni mit/ohne Brühe', 'Pelmeni avec/sans bouillon', 'Pelmeni con/sin caldo', '饺子（带汤/不带汤）', '펠메니 (국물 포함/제외)'],
    'Пельмени с/без бульона со сметаной': ['Pelmeni with/without broth, with sour cream', 'Сорпалы/сорпасыз қаймақ қосылған тұшпара', 'Çorbalı/çorbasız ekşi kremalı pelmeni', 'Qaymoqli sho‘rvali/sho‘rvasiz chuchvara', 'Pelmeni mit/ohne Brühe, mit saurer Sahne', 'Pelmeni avec/sans bouillon, à la crème aigre', 'Pelmeni con/sin caldo y crema agria', '酸奶油饺子（带汤/不带汤）', '사워크림 펠메니 (국물 포함/제외)'],
    'Рамен курица/говядина': ['Ramen chicken/beef', 'Тауық/сиыр еті қосылған рамен', 'Ramen tavuk/dana', 'Ramen tovuq/mol go‘shti', 'Ramen Hähnchen/Rind', 'Ramen poulet/bœuf', 'Ramen pollo/ternera', '拉面（鸡肉/牛肉）', '라멘 (닭고기/소고기)'],
    'Том ям с рисом': ['Tom Yum with rice', 'Күріш қосылған Том ям', 'Pilavlı Tom Yum', 'Guruchli Tom Yam', 'Tom Yum mit Reis', 'Tom Yum au riz', 'Tom Yum con arroz', '冬阴功汤配米饭', '밥을 곁들인 똠얌'],
    'Том ям с морепродуктами': ['Tom Yum with seafood', 'Теңіз өнімдері қосылған Том ям', 'Deniz ürünlü Tom Yum', 'Dengiz mahsulotli Tom Yam', 'Tom Yum mit Meeresfrüchten', 'Tom Yum aux fruits de mer', 'Tom Yum con mariscos', '海鲜冬阴功汤', '해산물 똠얌'],
    'Котлеты из говядины с картофельным пюре': ['Beef cutlets with mashed potatoes', 'Картоп езбесі қосылған сиыр еті котлеті', 'Patates püreli dana köfte', 'Kartoshka pyureli mol go‘shti kotleti', 'Rindfleischfrikadellen mit Kartoffelpüree', 'Galettes de bœuf avec purée de pommes de terre', 'Albóndigas de ternera con puré de patatas', '牛肉饼配土豆泥', '매시드 포테이토를 곁들인 소고기 커틀릿'],
    'Лагман цомян/гуйру': ['Lagman (tsomyan/guiru)', 'Лағман (цомян/гуйру)', 'Lagman (tsomyan/guiru)', 'Lag‘mon (tsomyan/guyru)', 'Lagman (Tsomyan/Guiru)', 'Lagman (tsomyan/guiru)', 'Lagman (tsomyan/guiru)', '拉条子（炒面/盖浇）', '라그만 (촘얀/구이루)'],
    'Бефстроганов с рисом': ['Beef stroganoff with rice', 'Күріш қосылған бефстроганов', 'Pilavlı beef stroganoff', 'Guruchli befstroganov', 'Rindsstroganoff mit Reis', 'Bœuf Stroganov au riz', 'Strogonoff de ternera con arroz', '牛肉斯特罗加诺夫配米饭', '밥을 곁들인 비프 스트로가노프'],
    'Бефтроганов с рисом': ['Beef stroganoff with rice', 'Күріш қосылған бефстроганов', 'Pilavlı beef stroganoff', 'Guruchli befstroganov', 'Rindsstroganoff mit Reis', 'Bœuf Stroganov au riz', 'Strogonoff de ternera con arroz', '牛肉斯特罗加诺夫配米饭', '밥을 곁들인 비프 스트로가노프'],
    'Жареный картофель с мясом по-домашнему': ['Home-style fried potatoes with meat', 'Үй үлгісіндегі етті қуырылған картоп', 'Ev usulü etli kızarmış patates', 'Uy usulidagi go‘shtli qovurilgan kartoshka', 'Bratkartoffeln mit Fleisch nach Hausart', 'Pommes de terre sautées à la viande façon maison', 'Patatas fritas con carne a la casera', '家常肉炒土豆', '집밥 스타일 고기 감자볶음'],
    'Бешбармак': ['Beshbarmak', 'Бесбармақ', 'Beşbarmak', 'Beshbarmoq', 'Beschbarmak', 'Bechbarmak', 'Beshbarmak', '手抓面', '베슈바르막'],
    'Стейк ти-бон/рибай': ['T-bone / ribeye steak', 'Ти-бон / рибай стейкі', 'T-bone / ribeye biftek', 'T-bone / ribay steyki', 'T-Bone- / Ribeye-Steak', 'Steak T-bone / ribeye', 'Filete T-bone / ribeye', 'T骨/肋眼牛排', '티본 / 립아이 스테이크'],
    'Стейк ти-бон / рибай': ['T-bone / ribeye steak', 'Ти-бон / рибай стейкі', 'T-bone / ribeye biftek', 'T-bone / ribay steyki', 'T-Bone- / Ribeye-Steak', 'Steak T-bone / ribeye', 'Filete T-bone / ribeye', 'T骨/肋眼牛排', '티본 / 립아이 스테이크'],
    'Антрекот из конины': ['Horse meat entrecôte', 'Жылқы етінің антрекоты', 'At eti antrikot', 'Ot go‘shti antrekoti', 'Entrecôte vom Pferd', 'Entrecôte de cheval', 'Entrecot de caballo', '马肉肋排', '말고기 앙트르코트'],
    'Бычьи хвосты на жаровне': ['Braised oxtails', 'Қуырғышта пісірілген бұқа құйрығы', 'Mangalda öküz kuyruğu', 'Qovurg‘ichda buqa dumi', 'Ochsenschwanz vom Rost', 'Queues de bœuf à la braise', 'Rabo de toro a la brasa', '炭烤牛尾', '그릴에 구운 소꼬리'],
    'Паста болоньезе': ['Pasta Bolognese', 'Болоньезе пастасы', 'Bolonez makarna', 'Bolonez pastasi', 'Pasta Bolognese', 'Pâtes bolognaise', 'Pasta boloñesa', '肉酱意面', '볼로네제 파스타'],
    'Паста альфредо': ['Pasta Alfredo', 'Альфредо пастасы', 'Alfredo makarna', 'Alfredo pastasi', 'Pasta Alfredo', 'Pâtes Alfredo', 'Pasta Alfredo', '阿尔弗雷多意面', '알프레도 파스타'],
    'Паста карбонара': ['Pasta Carbonara', 'Карбонара пастасы', 'Karbonara makarna', 'Karbonara pastasi', 'Pasta Carbonara', 'Pâtes carbonara', 'Pasta carbonara', '卡邦尼意面', '까르보나라 파스타'],
    'Паста с морепродуктами': ['Seafood pasta', 'Теңіз өнімдері қосылған паста', 'Deniz ürünlü makarna', 'Dengiz mahsulotli pasta', 'Pasta mit Meeresfrüchten', 'Pâtes aux fruits de mer', 'Pasta con mariscos', '海鲜意面', '해산물 파스타'],
    'Куриная грудка в соусе терияки с рисом': ['Chicken breast in teriyaki sauce with rice', 'Күріш қосылған терияки тұздығындағы тауық төсі', 'Pilavlı teriyaki soslu tavuk göğsü', 'Guruchli teriyaki sousidagi tovuq ko‘kragi', 'Hähnchenbrust in Teriyaki-Sauce mit Reis', 'Blanc de poulet sauce teriyaki avec riz', 'Pechuga de pollo en salsa teriyaki con arroz', '照烧鸡胸配米饭', '밥을 곁들인 데리야끼 소스 닭가슴살'],
    'Куриное филе в сливочном соусе со шпинатом': ['Chicken fillet in creamy sauce with spinach', 'Шпинат қосылған кілегейлі тұздықтағы тауық филесі', 'Ispanaklı krema soslu tavuk fileto', 'Ismaloqli qaymoqli sousdagi tovuq filesi', 'Hähnchenfilet in Sahnesauce mit Spinat', 'Filet de poulet à la crème et aux épinards', 'Filete de pollo en salsa de nata con espinacas', '奶油菠菜鸡肉', '시금치를 곁들인 크림소스 닭고기'],
    'Куриное филе со шпинатом': ['Chicken fillet with spinach', 'Шпинат қосылған тауық филесі', 'Ispanaklı tavuk fileto', 'Ismaloqli tovuq filesi', 'Hähnchenfilet mit Spinat', 'Filet de poulet aux épinards', 'Filete de pollo con espinacas', '菠菜鸡肉', '시금치를 곁들인 닭고기'],
    'Лосось со шпинатом в сливочном соусе': ['Salmon with spinach in creamy sauce', 'Шпинат қосылған кілегейлі тұздықтағы албырт', 'Ispanaklı krema soslu somon', 'Ismaloqli qaymoqli sousdagi losos', 'Lachs mit Spinat in Sahnesauce', 'Saumon aux épinards à la crème', 'Salmón con espinacas en salsa de nata', '奶油菠菜三文鱼', '시금치를 곁들인 크림소스 연어'],
    'Креветки в чесночно-сливочном соусе': ['Shrimp in garlic cream sauce', 'Сарымсақты-кілегейлі тұздықтағы асшаяндар', 'Sarımsaklı krema soslu karides', 'Sarimsoqli qaymoqli sousdagi krevetkalar', 'Garnelen in Knoblauch-Sahnesauce', 'Crevettes sauce crème à l’ail', 'Gambas en salsa de nata y ajo', '蒜香奶油虾', '마늘 크림소스 새우'],
    'Форель на гриле': ['Grilled trout', 'Гриль форель', 'Izgara alabalık', 'Grilda forel', 'Gegrillte Forelle', 'Truite grillée', 'Trucha a la parrilla', '烤鳟鱼', '구운 송어'],
    'Бургер с курицей и картофелем фри': ['Chicken burger with fries', 'Тауық бургері және картоп фри', 'Tavuk burger ve patates kızartması', 'Tovuqli burger va kartoshka fri', 'Hähnchenburger mit Pommes', 'Burger au poulet avec frites', 'Hamburguesa de pollo con patatas fritas', '鸡肉汉堡配薯条', '감자튀김을 곁들인 치킨 버거'],
    'Бургер с говядиной и картофелем фри': ['Beef burger with fries', 'Сиыр еті бургері және картоп фри', 'Dana burger ve patates kızartması', 'Mol go‘shtli burger va kartoshka fri', 'Rindfleischburger mit Pommes', 'Burger au bœuf avec frites', 'Hamburguesa de ternera con patatas fritas', '牛肉汉堡配薯条', '감자튀김을 곁들인 비프 버거'],
    'Бургер двойной с курицей и картофелем фри': ['Double chicken burger with fries', 'Қос тауық бургері және картоп фри', 'Çift tavuk burger ve patates kızartması', 'Ikki qavatli tovuqli burger va kartoshka fri', 'Doppelter Hähnchenburger mit Pommes', 'Double burger au poulet avec frites', 'Hamburguesa doble de pollo con patatas fritas', '双层鸡肉汉堡配薯条', '감자튀김을 곁들인 더블 치킨 버거'],
    'Бургер двойной с говядиной и картофелем фри': ['Double beef burger with fries', 'Қос сиыр еті бургері және картоп фри', 'Çift dana burger ve patates kızartması', 'Ikki qavatli mol go‘shtli burger va kartoshka fri', 'Doppelter Rindfleischburger mit Pommes', 'Double burger au bœuf avec frites', 'Hamburguesa doble de ternera con patatas fritas', '双层牛肉汉堡配薯条', '감자튀김을 곁들인 더블 비프 버거'],
    'Бургер с курицей и фри': ['Chicken burger with fries', 'Тауық бургері және фри', 'Tavuk burger ve patates kızartması', 'Tovuqli burger va fri', 'Hähnchenburger mit Pommes', 'Burger au poulet avec frites', 'Hamburguesa de pollo con patatas fritas', '鸡肉汉堡配薯条', '감자튀김을 곁들인 치킨 버거'],
    'Бургер с говядиной и фри': ['Beef burger with fries', 'Сиыр еті бургері және фри', 'Dana burger ve patates kızartması', 'Mol go‘shtli burger va fri', 'Rindfleischburger mit Pommes', 'Burger au bœuf avec frites', 'Hamburguesa de ternera con patatas fritas', '牛肉汉堡配薯条', '감자튀김을 곁들인 비프 버거'],
    'Бургер двойной с курицей и фри': ['Double chicken burger with fries', 'Қос тауық бургері және фри', 'Çift tavuk burger ve patates kızartması', 'Ikki qavatli tovuqli burger va fri', 'Doppelter Hähnchenburger mit Pommes', 'Double burger au poulet avec frites', 'Hamburguesa doble de pollo con patatas fritas', '双层鸡肉汉堡配薯条', '감자튀김을 곁들인 더블 치킨 버거'],
    'Бургер двойной с говядиной и фри': ['Double beef burger with fries', 'Қос сиыр еті бургері және фри', 'Çift dana burger ve patates kızartması', 'Ikki qavatli mol go‘shtli burger va fri', 'Doppelter Rindfleischburger mit Pommes', 'Double burger au bœuf avec frites', 'Hamburguesa doble de ternera con patatas fritas', '双层牛肉汉堡配薯条', '감자튀김을 곁들인 더블 비프 버거'],
    'Клаб-сэндвич с курицей и картофелем фри': ['Chicken club sandwich with fries', 'Тауық қосылған клаб-сэндвич және картоп фри', 'Tavuklu club sandviç ve patates kızartması', 'Tovuqli klub-sendvich va kartoshka fri', 'Club Sandwich mit Hähnchen und Pommes', 'Club sandwich au poulet avec frites', 'Club sándwich de pollo con patatas fritas', '鸡肉总汇三明治配薯条', '감자튀김을 곁들인 치킨 클럽 샌드위치'],
    'Клаб-сэндвич с лососем и картофелем фри': ['Salmon club sandwich with fries', 'Албырт қосылған клаб-сэндвич және картоп фри', 'Somonlu club sandviç ve patates kızartması', 'Lososli klub-sendvich va kartoshka fri', 'Club Sandwich mit Lachs und Pommes', 'Club sandwich au saumon avec frites', 'Club sándwich de salmón con patatas fritas', '三文鱼总汇三明治配薯条', '감자튀김을 곁들인 연어 클럽 샌드위치'],
    'Клаб сендвич с курицей': ['Chicken club sandwich', 'Тауық қосылған клаб сэндвич', 'Tavuklu club sandviç', 'Tovuqli klub-sendvich', 'Club Sandwich mit Hähnchen', 'Club sandwich au poulet', 'Club sándwich de pollo', '鸡肉总汇三明治', '치킨 클럽 샌드위치'],
    'Клаб сендвич с лососем': ['Salmon club sandwich', 'Албырт қосылған клаб сэндвич', 'Somonlu club sandviç', 'Lososli klub-sendvich', 'Club Sandwich mit Lachs', 'Club sandwich au saumon', 'Club sándwich de salmón', '三文鱼总汇三明治', '연어 클럽 샌드위치'],
    'Наггетсы куриные': ['Chicken nuggets', 'Тауық наггетстері', 'Tavuk nugget', 'Tovuq naggetslari', 'Chicken Nuggets', 'Nuggets de poulet', 'Nuggets de pollo', '鸡块', '치킨 너겟'],
    'Пицца маргарита': ['Margherita pizza', 'Маргарита пиццасы', 'Margherita pizza', 'Margarita pitsasi', 'Pizza Margherita', 'Pizza Margherita', 'Pizza Margarita', '玛格丽特披萨', '마르게리타 피자'],
    'Пицца пепперони': ['Pepperoni pizza', 'Пепперони пиццасы', 'Pepperoni pizza', 'Pepperoni pitsasi', 'Pizza Pepperoni', 'Pizza pepperoni', 'Pizza de pepperoni', '意式辣香肠披萨', '페퍼로니 피자'],
    'Пицца с курицей и грибами': ['Chicken and mushroom pizza', 'Тауық пен саңырауқұлақты пицца', 'Tavuklu ve mantarlı pizza', 'Tovuq va qo‘ziqorinli pitsa', 'Pizza mit Hähnchen und Pilzen', 'Pizza au poulet et aux champignons', 'Pizza de pollo y champiñones', '鸡肉蘑菇披萨', '치킨 버섯 피자'],
    'Пицца четыре сыра': ['Four cheese pizza', 'Төрт ірімшікті пицца', 'Dört peynirli pizza', 'To‘rt pishloqli pitsa', 'Pizza Quattro Formaggi', 'Pizza quatre fromages', 'Pizza cuatro quesos', '四种芝士披萨', '콰트로 포르마지 피자'],
    'Пицца с бураттой': ['Burrata pizza', 'Буррата қосылған пицца', 'Burrata pizza', 'Burratali pitsa', 'Pizza mit Burrata', 'Pizza à la burrata', 'Pizza con burrata', '布拉塔奶酪披萨', '부라타 피자'],
    'Чебурек-великан': ['Giant cheburek', 'Алып чебурек', 'Dev çiböreği', 'Ulkan cheburek', 'Riesen-Tscheburek', 'Tchebourek géant', 'Cheburek gigante', '巨型恰布列克', '자이언트 체부레크'],
    'Мини чебуреки с острым соусом': ['Mini chebureki with spicy sauce', 'Ащы тұздықпен шағын чебуректер', 'Acı soslu mini çibörekler', 'Achchiq sousli mini chebureklar', 'Mini-Tscheburekis mit scharfer Sauce', 'Mini tchebourek avec sauce piquante', 'Mini chebureki con salsa picante', '迷你恰布列克配辣酱', '매운 소스를 곁들인 미니 체부레키'],
    'Круассан с курицей': ['Chicken croissant', 'Тауық қосылған круассан', 'Tavuklu kruvasan', 'Tovuqli kruassan', 'Croissant mit Hähnchen', 'Croissant au poulet', 'Cruasán de pollo', '鸡肉羊角面包', '치킨 크루아상'],
    'Круассан с лососем': ['Salmon croissant', 'Албырт қосылған круассан', 'Somonlu kruvasan', 'Lososli kruassan', 'Croissant mit Lachs', 'Croissant au saumon', 'Cruasán de salmón', '三文鱼羊角面包', '연어 크루아상'],
    'Кутабы с тыквой': ['Kutabs with pumpkin', 'Асқабақты кутаб', 'Balkabaklı kutab', 'Qovoqli kutab', 'Kutaby mit Kürbis', 'Koutabs au potiron', 'Kutabs de calabaza', '南瓜库塔布', '호박 쿠탑'],
    'Кутабы с брынзой и шпинатом': ['Kutabs with feta cheese and spinach', 'Брынза мен шпинатты кутаб', 'Beyaz peynirli ve ıspanaklı kutab', 'Brinza va ismaloqli kutab', 'Kutaby mit Schafskäse und Spinat', 'Koutabs à la brynza et aux épinards', 'Kutabs de queso feta y espinacas', '羊奶酪菠菜库塔布', '브린자 치즈와 시금치 쿠탑'],
    'Хлебная корзина': ['Bread basket', 'Нан себеті', 'Ekmek sepeti', 'Non savati', 'Brotkorb', 'Corbeille de pain', 'Cesta de pan', '面包篮', '빵 바구니'],
    'Рис': ['Rice', 'Күріш', 'Pilav', 'Guruch', 'Reis', 'Riz', 'Arroz', '米饭', '밥'],
    'Гречка отварная': ['Boiled buckwheat', 'Піскен қарақұмық', 'Haşlanmış karabuğday', 'Qaynatilgan grechka', 'Gekochter Buchweizen', 'Sarrasin bouilli', 'Trigo sarraceno hervido', '水煮荞麦', '삶은 메밀'],
    'Картофельное пюре': ['Mashed potatoes', 'Картоп езбесі', 'Patates püresi', 'Kartoshka pyuresi', 'Kartoffelpüree', 'Purée de pommes de terre', 'Puré de patatas', '土豆泥', '매시드 포테이토'],
    'Картофель фри': ['French fries', 'Картоп фри', 'Patates kızartması', 'Kartoshka fri', 'Pommes frites', 'Frites', 'Patatas fritas', '炸薯条', '감자튀김'],
    'Картофель по-деревенски': ['Country-style potatoes', 'Ауыл үлгісіндегі картоп', 'Köy usulü patates', 'Qishloqcha kartoshka', 'Kartoffeln nach Landart', 'Pommes de terre rustiques', 'Patatas rústicas', '乡村风味土豆', '시골풍 감자'],
    'Овощи-гриль': ['Grilled vegetables', 'Гриль көкөністер', 'Izgara sebzeler', 'Grilda sabzavotlar', 'Gegrilltes Gemüse', 'Légumes grillés', 'Verduras a la parrilla', '烤蔬菜', '구운 채소'],
    'Омлет с сыром': ['Cheese omelette', 'Ірімшікті омлет', 'Peynirli omlet', 'Pishloqli omlet', 'Käseomelett', 'Omelette au fromage', 'Tortilla de queso', '奶酪煎蛋卷', '치즈 오믈렛'],
    'Брускетта с лососем и яйцом пашот': ['Bruschetta with salmon and poached egg', 'Албырт пен пашот жұмыртқасы қосылған брускетта', 'Somonlu ve poşe yumurtalı bruschetta', 'Losos va poached tuxumli brusketta', 'Bruschetta mit Lachs und pochiertem Ei', 'Bruschetta au saumon et œuf poché', 'Bruschetta con salmón y huevo poché', '三文鱼水波蛋意式烤面包', '연어와 수란 브루스케타'],
    'Брускетта с креветками и гуакамоле': ['Bruschetta with shrimp and guacamole', 'Асшаян мен гуакамоле қосылған брускетта', 'Karidesli ve guacamole’li bruschetta', 'Krevetka va guakamoleli brusketta', 'Bruschetta mit Garnelen und Guacamole', 'Bruschetta aux crevettes et guacamole', 'Bruschetta con gambas y guacamole', '虾仁牛油果酱意式烤面包', '새우와 과카몰리 브루스케타'],
    'Гречка с курицей, грибами и яйцом пашот': ['Buckwheat with chicken, mushrooms and poached egg', 'Тауық, саңырауқұлақ және пашот жұмыртқасы қосылған қарақұмық', 'Tavuklu, mantarlı ve poşe yumurtalı karabuğday', 'Tovuq, qo‘ziqorin va poached tuxumli grechka', 'Buchweizen mit Hähnchen, Pilzen und pochiertem Ei', 'Sarrasin au poulet, champignons et œuf poché', 'Trigo sarraceno con pollo, champiñones y huevo poché', '鸡肉蘑菇水波蛋荞麦', '닭고기, 버섯, 수란을 곁들인 메밀'],
    'Мозговые косточки запеченные': ['Baked marrow bones', 'Пісірілген кемік майы', 'Fırında iliği kemikleri', 'Pishirilgan ilikli suyaklar', 'Gebackene Markknochen', 'Os à moelle rôtis', 'Huesos de tuétano al horno', '烤骨髓', '구운 사골 뼈골'],
    'Ассорти из разносолов': ['Assorted pickles', 'Тұздалған көкөністер ассорти', 'Karışık turşu', 'Assorti tuzlamalar', 'Gemischte eingelegte Spezialitäten', 'Assortiment de saumures', 'Surtido de encurtidos', '腌菜拼盘', '모둠 절임'],
    'Сырное плато': ['Cheese platter', 'Ірімшік табағы', 'Peynir tabağı', 'Pishloq assortisi', 'Käseplatte', 'Plateau de fromages', 'Tabla de quesos', '奶酪拼盘', '치즈 플래터'],
    'Мясное ассорти': ['Meat platter', 'Ет ассорти', 'Et tabağı', 'Go‘sht assortisi', 'Fleischplatte', 'Assortiment de viandes', 'Surtido de carnes', '肉类拼盘', '모둠 고기 플래터'],
    'Салат оливье классический': ['Classic Olivier salad', 'Классикалық Оливье салаты', 'Klasik Olivier salatası', 'Klassik Olivye salati', 'Klassischer Olivier-Salat', 'Salade Olivier classique', 'Ensalada Olivier clásica', '经典奥利维耶沙拉', '클래식 올리비에 샐러드'],
    'Салат сельдь под шубой': ['Herring under a fur coat salad', 'Сельдь «Тон астындағы» салаты', 'Kürk mantolu ringa salatası', 'Seld “Shuba” ostida salati', 'Hering im Pelzmantel', 'Salade de hareng sous la fourrure', 'Ensalada de arenque bajo abrigo', '“皮草大衣”鲱鱼沙拉', '청어 샐러드 (셀도 포드 슈보이)'],
    'Салат с жареным баклажаном': ['Salad with fried eggplant', 'Қуырылған баялды салат', 'Kızarmış patlıcanlı salata', 'Qovurilgan baqlajonli salat', 'Salat mit gebratener Aubergine', 'Salade à l’aubergine frite', 'Ensalada con berenjena frita', '炸茄子沙拉', '튀긴 가지 샐러드'],
    'Салат с бураттой и томатами': ['Burrata and tomato salad', 'Буррата мен қызанақ қосылған салат', 'Burrata ve domates salatası', 'Burrata va pomidorli salat', 'Salat mit Burrata und Tomaten', 'Salade burrata et tomates', 'Ensalada de burrata y tomate', '布拉塔奶酪番茄沙拉', '부라타 토마토 샐러드'],
    'Салат с креветками и авокадо': ['Shrimp and avocado salad', 'Асшаян мен авокадо салаты', 'Karides ve avokado salatası', 'Krevetka va avokadoli salat', 'Salat mit Garnelen und Avocado', 'Salade crevettes et avocat', 'Ensalada de gambas y aguacate', '虾仁牛油果沙拉', '새우 아보카도 샐러드'],
    'Чечевичный крем-суп': ['Lentil cream soup', 'Жасымық крем-сорпасы', 'Mercimek kremalı çorba', 'Yasmiq krem-sho‘rva', 'Linsencremesuppe', 'Velouté de lentilles', 'Crema de lentejas', '扁豆奶油汤', '렌틸콩 크림 수프'],
    'Тыквенный крем-суп': ['Pumpkin cream soup', 'Асқабақ крем-сорпасы', 'Balkabağı kremalı çorba', 'Qovoq krem-sho‘rva', 'Kürbiscremesuppe', 'Velouté de potiron', 'Crema de calabaza', '南瓜奶油汤', '호박 크림 수프'],
    'Солянка со сметаной': ['Solyanka with sour cream', 'Қаймақ қосылған солянка', 'Ekşi kremalı solyanka', 'Qaymoqli solyanka', 'Soljanka mit saurer Sahne', 'Solyanka à la crème aigre', 'Solyanka con crema agria', '酸奶油酸辣汤', '사워크림을 곁들인 솔랸카'],
    'Казан-кебаб': ['Kazan kebab', 'Қазан-кебаб', 'Kazan kebap', 'Qozon-kabob', 'Kasan-Kebab', 'Kazan-kebab', 'Kazán kebab', '铁锅烤肉', '카잔 케밥'],
    'Жульен в горшочке': ['Julienne in a pot', 'Құмырадағы жульен', 'Güveçte jülyen', 'Idishdagi jyulen', 'Julienne im Töpfchen', 'Julienne en cocotte', 'Juliana en cazuela', '焗烤奶油蘑菇', '뚝배기 쥘리엔'],
    'Шампиньоны фаршированные под корочкой сыра': ['Stuffed mushrooms with a cheese crust', 'Ірімшік қабығымен толтырылған шампиньондар', 'Peynir kabuklu dolma mantar', 'Pishloq qobig‘i ostidagi to‘ldirilgan shampinonlar', 'Gefüllte Champignons mit Käsekruste', 'Champignons farcis gratinés au fromage', 'Champiñones rellenos gratinados', '芝士焗酿蘑菇', '치즈 크러스트 속을 채운 양송이'],
    'Долма по-азербайджански': ['Azerbaijani dolma', 'Әзірбайжан долмасы', 'Azerbaycan usulü dolma', 'Ozarbayjoncha dolma', 'Aserbaidschanische Dolma', 'Dolma azerbaïdjanaise', 'Dolma azerbaiyana', '阿塞拜疆多尔玛', '아제르바이잔식 돌마'],
    'Креветки в кляре': ['Battered shrimp', 'Қамырдағы асшаяндар', 'Kaplamalı karides', 'Xamirdagi krevetkalar', 'Garnelen im Backteig', 'Crevettes en beignet', 'Gambas rebozadas', '炸虾', '튀김옷 새우'],
    'Дорадо на картофельной подушке': ['Dorado on a potato cushion', 'Картоп жастығындағы дорадо', 'Patates yatağında çipura', 'Kartoshka yostiqchasidagi dorado', 'Dorade auf Kartoffelbett', 'Daurade sur lit de pommes de terre', 'Dorada sobre cama de patatas', '土豆垫金枪鱼', '감자 위에 올린 도미'],
    'Bonaqua с/без газа': ['Bonaqua still/sparkling', 'Bonaqua газбен/газсыз', 'Bonaqua gazlı/gazsız', 'Bonaqua gazli/gazsiz', 'Bonaqua mit/ohne Kohlensäure', 'Bonaqua gazeuse/plate', 'Bonaqua con/sin gas', 'Bonaqua（含气/无气）', 'Bonaqua (탄산/무탄산)'],
    'Манго-маракуйя': ['Mango-passion fruit', 'Манго-маракуйя', 'Mango-çarkıfelek', 'Mango-marakuya', 'Mango-Passionsfrucht', 'Mangue-fruit de la passion', 'Mango y maracuyá', '芒果百香果', '망고 패션프루트'],
    'Мохито': ['Mojito', 'Мохито', 'Mojito', 'Moxito', 'Mojito', 'Mojito', 'Mojito', '莫吉托', '모히또'],
    'Ягодный': ['Berry', 'Жидекті', 'Orman meyveli', 'Rezavorli', 'Beeren', 'Fruits rouges', 'Frutos rojos', '浆果', '베리'],
    'Яблоко-киви': ['Apple-kiwi', 'Алма-киви', 'Elma-kivi', 'Olma-kivi', 'Apfel-Kiwi', 'Pomme-kiwi', 'Manzana y kiwi', '苹果猕猴桃', '사과 키위'],
    'Лимонад в стаканчике': ['Lemonade in a cup', 'Стақандағы лимонад', 'Bardakta limonata', 'Stakandagi limonad', 'Limonade im Becher', 'Limonade en gobelet', 'Limonada en vaso', '杯装柠檬水', '컵 레모네이드'],
    'Долины Грузии': ['Georgian Valleys', 'Грузия алқаптары', 'Gürcistan Vadileri', 'Gruziya vodiylari', 'Georgische Täler', 'Vallées de Géorgie', 'Valles de Georgia', '格鲁吉亚山谷', '조지아 밸리'],
    'Вино по бокалам': ['Wine by the glass', 'Бокалмен шарап', 'Kadehle şarap', 'Qadahda vino', 'Wein im Glas', 'Vin au verre', 'Vino por copas', '杯装葡萄酒', '글라스 와인'],
    'Советское шампанское': ['Soviet champagne', 'Кеңестік шампан', 'Sovyet şampanyası', 'Sovet shampani', 'Sowjetischer Sekt', 'Champagne soviétique', 'Champán soviético', '苏联香槟', '소비에트 샴페인'],
    'Молочный коктейль': ['Milkshake', 'Сүт коктейлі', 'Milkshake', 'Sutli kokteyl', 'Milchshake', 'Milk-shake', 'Batido', '奶昔', '밀크셰이크'],
    'Русский стандарт': ['Russian Standard', 'Русский стандарт', 'Russian Standard', 'Russkiy standart', 'Russian Standard', 'Russian Standard', 'Russian Standard', '俄罗斯标准伏特加', '러시안 스탠더드'],
    'Казахстанский 3*': ['Kazakhstan 3*', 'Қазақстандық 3*', 'Kazakistan 3*', 'Qozog‘iston 3*', 'Kasachstan 3*', 'Kazakhstan 3*', 'Kazajistán 3*', '哈萨克斯坦 3*', '카자흐스탄 3*'],
    'Казахстанский 5*': ['Kazakhstan 5*', 'Қазақстандық 5*', 'Kazakistan 5*', 'Qozog‘iston 5*', 'Kasachstan 5*', 'Kazakhstan 5*', 'Kazajistán 5*', '哈萨克斯坦 5*', '카자흐스탄 5*'],
    'Зажигалка': ['Lighter', 'Оттық', 'Çakmak', 'Zajigalka', 'Feuerzeug', 'Briquet', 'Encendedor', '打火机', '라이터'],
    'Зеленый/черный чай': ['Green/black tea', 'Жасыл/қара шай', 'Yeşil/siyah çay', 'Yashil/qora choy', 'Grüner/schwarzer Tee', 'Thé vert/noir', 'Té verde/negro', '绿茶/红茶', '녹차/홍차'],
    'Зеленый/черный чай с молоком/лимоном': ['Green/black tea with milk/lemon', 'Сүт/лимон қосылған жасыл/қара шай', 'Sütlü/limonlu yeşil/siyah çay', 'Sut/limonli yashil/qora choy', 'Grüner/schwarzer Tee mit Milch/Zitrone', 'Thé vert/noir au lait/citron', 'Té verde/negro con leche/limón', '绿茶/红茶（配牛奶/柠檬）', '우유/레몬을 곁들인 녹차/홍차'],
    'Турецкий чай': ['Turkish tea', 'Түрік шайы', 'Türk çayı', 'Turk choyi', 'Türkischer Tee', 'Thé turc', 'Té turco', '土耳其茶', '터키 차'],
    'Марокканский чай': ['Moroccan tea', 'Марокко шайы', 'Fas çayı', 'Marokash choyi', 'Marokkanischer Tee', 'Thé marocain', 'Té marroquí', '摩洛哥茶', '모로코 차'],
    'Ташкентский чай': ['Tashkent tea', 'Ташкент шайы', 'Taşkent çayı', 'Toshkent choyi', 'Taschkenter Tee', 'Thé de Tachkent', 'Té de Tashkent', '塔什干茶', '타슈켄트 차'],
    'Ягодный чай': ['Berry tea', 'Жидек шайы', 'Orman meyveli çay', 'Rezavorli choy', 'Beerentee', 'Thé aux fruits rouges', 'Té de frutos rojos', '浆果茶', '베리 차'],
    'Облепиховый чай': ['Sea buckthorn tea', 'Шырғанақ шайы', 'Deniz iğdesi çayı', 'Chakanda choyi', 'Sanddorntee', 'Thé à l’argousier', 'Té de espino amarillo', '沙棘茶', '산자나무 차'],
    'Пирожное Сан-Себастьян': ['San Sebastián cake', 'Сан-Себастьян тәттісі', 'San Sebastián pasta', 'San-Sebastyan pirojniysi', 'San-Sebastián-Kuchen', 'Gâteau San Sebastián', 'Tarta San Sebastián', '圣塞巴斯蒂安蛋糕', '산 세바스티안 케이크'],
    'Пирожное Oreo': ['Oreo cake', 'Oreo тәттісі', 'Oreo pasta', 'Oreo pirojniysi', 'Oreo-Kuchen', 'Gâteau Oreo', 'Pastel Oreo', '奥利奥蛋糕', '오레오 케이크'],
    'Пирожное Орео': ['Oreo cake', 'Oreo тәттісі', 'Oreo pasta', 'Oreo pirojniysi', 'Oreo-Kuchen', 'Gâteau Oreo', 'Pastel Oreo', '奥利奥蛋糕', '오레오 케이크'],
    'Пирожное Тирамису': ['Tiramisu cake', 'Тирамису тәттісі', 'Tiramisu pasta', 'Tiramisu pirojniysi', 'Tiramisu', 'Tiramisu', 'Tiramisú', '提拉米苏', '티라미수'],
    'Пирожное Брауни': ['Brownie', 'Брауни тәттісі', 'Brownie', 'Brauni pirojniysi', 'Brownie', 'Brownie', 'Brownie', '布朗尼', '브라우니'],
    'Пирожное Сникерс': ['Snickers cake', 'Сникерс тәттісі', 'Snickers pasta', 'Snikers pirojniysi', 'Snickers-Kuchen', 'Gâteau Snickers', 'Pastel Snickers', '士力架蛋糕', '스니커즈 케이크'],
    'Мороженое': ['Ice cream', 'Балмұздақ', 'Dondurma', 'Muzqaymoq', 'Eiscreme', 'Glace', 'Helado', '冰淇淋', '아이스크림'],
    'Пахлава маленькая': ['Baklava (small)', 'Пахлава (кіші)', 'Baklava (küçük)', 'Paxlava (kichik)', 'Baklava (klein)', 'Baklava (petit)', 'Baklava (pequeña)', '巴克拉瓦（小）', '바클라바 (소)'],
    'Пахлава большая': ['Baklava (large)', 'Пахлава (үлкен)', 'Baklava (büyük)', 'Paxlava (katta)', 'Baklava (groß)', 'Baklava (grand)', 'Baklava (grande)', '巴克拉瓦（大）', '바클라바 (대)'],
    'Пахлава с мороженым': ['Baklava with ice cream', 'Балмұздақ қосылған пахлава', 'Dondurmalı baklava', 'Muzqaymoqli paxlava', 'Baklava mit Eiscreme', 'Baklava avec glace', 'Baklava con helado', '冰淇淋巴克拉瓦', '아이스크림을 곁들인 바클라바'],
    'Штрудель с мороженым': ['Strudel with ice cream', 'Балмұздақ қосылған штрудель', 'Dondurmalı strudel', 'Muzqaymoqli shtrudel', 'Strudel mit Eiscreme', 'Strudel avec glace', 'Strudel con helado', '冰淇淋苹果卷', '아이스크림을 곁들인 슈트루델'],
    'Курт': ['Kurt (dried cheese)', 'Құрт', 'Kurt (kurutulmuş peynir)', 'Qurt', 'Kurt (Trockenkäse)', 'Kurt (fromage séché)', 'Kurt (queso seco)', '库尔特奶酪球', '쿠르트 (건조 치즈)'],
    'Чипсы': ['Chips', 'Чипсы', 'Cips', 'Chips', 'Chips', 'Chips', 'Patatas chips', '薯片', '칩스'],
    'Чечил': ['Chechil (smoked string cheese)', 'Чечил', 'Çeçil peyniri', 'Chechil pishlog‘i', 'Tschetschil-Käse', 'Fromage chechil', 'Queso chechil', '切奇尔奶酪', '체칠 치즈'],
    'Фисташки': ['Pistachios', 'Пісте', 'Antep fıstığı', 'Pista', 'Pistazien', 'Pistaches', 'Pistachos', '开心果', '피스타치오'],
    'Гарлики': ['Garlic croutons', 'Сарымсақты кептірілген нан', 'Sarımsaklı kruton', 'Sarimsoqli suxariklar', 'Knoblauch-Croutons', 'Croûtons à l’ail', 'Picatostes de ajo', '蒜味面包片', '마늘 크루통'],
    'Гуакамоле с чипсами': ['Guacamole with chips', 'Чипсы қосылған гуакамоле', 'Cipsli guacamole', 'Chipsli guakamole', 'Guacamole mit Chips', 'Guacamole avec chips', 'Guacamole con nachos', '牛油果酱配薯片', '칩스를 곁들인 과카몰리'],
    'Флэт уайт': ['Flat white', 'Флэт уайт', 'Flat white', 'Flat uayt', 'Flat White', 'Flat white', 'Flat white', '馥芮白', '플랫 화이트'],
    'Кружка свежего': ['Mug of fresh draft beer', 'Бір кружка жаңа сыра', 'Bir kupa taze fıçı bira', 'Bir krujka yangi pivo', 'Ein Krug frisches Fassbier', 'Chope de bière pression fraîche', 'Jarra de cerveza de barril fresca', '一杯新鲜生啤', '신선한 생맥주 한 잔'],
    'Efes (разливное)': ['Efes (draft)', 'Efes (құйма)', 'Efes (fıçı)', 'Efes (tap)', 'Efes (vom Fass)', 'Efes (pression)', 'Efes (de barril)', 'Efes（生啤）', 'Efes (생맥주)']
  };

  var GROUPS = {
    'овсяная/рисовая/манная': ['oat/rice/semolina', 'сұлы/күріш/манка', 'yulaf/pirinç/irmik', 'suli/guruch/manka', 'Hafer/Reis/Grieß', 'avoine/riz/semoule', 'avena/arroz/sémola', '燕麦/大米/粗麦', '귀리/쌀/세몰리나'],
    'говяжий': ['beef', 'сиыр етінен', 'dana', 'mol go‘shtidan', 'vom Rind', 'de bœuf', 'de ternera', '牛肉', '소고기'],
    'соленья': ['pickles', 'тұздалған көкөністер', 'turşular', 'tuzlamalar', 'Eingelegtes', 'conserves au sel', 'encurtidos', '腌菜', '절임'],
    'острый': ['spicy', 'ащы', 'acı', 'achchiq', 'scharf', 'épicé', 'picante', '辣', '매운'],
    'груша, мандарин': ['pear, mandarin', 'алмұрт, мандарин', 'armut, mandalina', 'nok, mandarin', 'Birne, Mandarine', 'poire, mandarine', 'pera, mandarina', '梨、橘子', '배, 귤'],
    'яблоко/апельсин': ['apple/orange', 'алма/апельсин', 'elma/portakal', 'olma/apelsin', 'Apfel/Orange', 'pomme/orange', 'manzana/naranja', '苹果/橙子', '사과/오렌지'],
    'красное/белое сухое': ['dry red/white', 'құрғақ қызыл/ақ', 'kuru kırmızı/beyaz', 'quruq qizil/oq', 'trocken rot/weiß', 'sec rouge/blanc', 'seco tinto/blanco', '干红/干白', '드라이 레드/화이트'],
    'розовое полусладкое': ['semi-sweet rosé', 'жартылай тәтті қызғылт', 'yarı tatlı roze', 'yarim shirin pushti', 'halbsüßer Rosé', 'rosé demi-doux', 'rosado semidulce', '半甜桃红', '세미스위트 로제'],
    'красное, полусладкое': ['semi-sweet red', 'жартылай тәтті қызыл', 'yarı tatlı kırmızı', 'yarim shirin qizil', 'halbsüß rot', 'rouge demi-doux', 'tinto semidulce', '半甜红', '세미스위트 레드'],
    'белое сухое': ['dry white', 'құрғақ ақ', 'kuru beyaz', 'quruq oq', 'trocken weiß', 'blanc sec', 'blanco seco', '干白', '드라이 화이트'],
    'разливное': ['draft', 'құйма', 'fıçı', 'tap', 'vom Fass', 'pression', 'de barril', '生啤', '생맥주'],
    'бутылка': ['bottle', 'бөтелке', 'şişe', 'shisha', 'Flasche', 'bouteille', 'botella', '瓶装', '병'],
    'чашка': ['cup', 'кесе', 'fincan', 'piyola', 'Tasse', 'tasse', 'taza', '杯', '잔'],
    'чайник': ['teapot', 'шәйнек', 'demlik', 'choynak', 'Kännchen', 'théière', 'tetera', '壶', '주전자'],
    'разливное, кружка': ['draft, mug', 'құйма, кружка', 'fıçı, kupa', 'tap, krujka', 'vom Fass, Krug', 'pression, chope', 'de barril, jarra', '生啤，杯', '생맥주, 머그'],
    'молоко/лимон, чашка': ['milk/lemon, cup', 'сүт/лимон, кесе', 'süt/limon, fincan', 'sut/limon, piyola', 'Milch/Zitrone, Tasse', 'lait/citron, tasse', 'leche/limón, taza', '牛奶/柠檬，杯', '우유/레몬, 잔'],
    'молоко/лимон, чайник': ['milk/lemon, teapot', 'сүт/лимон, шәйнек', 'süt/limon, demlik', 'sut/limon, choynak', 'Milch/Zitrone, Kännchen', 'lait/citron, théière', 'leche/limón, tetera', '牛奶/柠檬，壶', '우유/레몬, 주전자'],
    'ваниль/шоколад/банан': ['vanilla/chocolate/banana', 'ваниль/шоколад/банан', 'vanilya/çikolata/muz', 'vanil/shokolad/banan', 'Vanille/Schokolade/Banane', 'vanille/chocolat/banane', 'vainilla/chocolate/plátano', '香草/巧克力/香蕉', '바닐라/초콜릿/바나나'],
    'говядина на жаровне': ['beef on a brazier', 'қуырғышта пісірілген сиыр еті', 'mangalda dana eti', 'qovurg‘ichda mol go‘shti', 'Rindfleisch vom Rost', 'bœuf à la braise', 'ternera a la brasa', '炭烤牛肉', '화로에 구운 소고기'],
    'скрэмбл с казы и тостом': ['scramble with kazy and toast', 'қазы мен тост қосылған скрембл', 'kazı ve tost ile scramble', 'qazi va tostli skrembl', 'Rührei mit Kazy und Toast', 'œufs brouillés avec kazy et toast', 'revuelto con kazy y tostada', '炒蛋配哈萨克马肠和吐司', '카지와 토스트를 곁들인 스크램블'],
    'скрэмбл, казы, овощи, курт, тост': ['scramble, kazy, vegetables, kurt, toast', 'скрембл, қазы, көкөніс, құрт, тост', 'scramble, kazı, sebze, kurt, tost', 'skrembl, qazi, sabzavot, qurt, tost', 'Rührei, Kazy, Gemüse, Kurt, Toast', 'œufs brouillés, kazy, légumes, kurt, toast', 'revuelto, kazy, verduras, kurt, tostada', '炒蛋、哈萨克马肠、蔬菜、奶疙瘩、吐司', '스크램블, 카지, 채소, 쿠르트, 토스트'],
    '1 шарик': ['1 scoop', '1 шарик', '1 top', '1 sharik', '1 Kugel', '1 boule', '1 bola', '1球', '1스쿱']
  };

  var PIECES = ['pcs', 'дана', 'adet', 'dona', 'Stk.', 'pcs', 'uds.', '个', '개'];
  var DECIMAL_DOT = { en: true, uz: true, zh: true, ko: true };
  var HAS_CYRILLIC = /[А-Яа-яЁё]/;

  function convertGroup(group, langIndex) {
    var lang = LANGS[langIndex];
    var unit = group.match(/^(\d+(?:,\d+)?)\s*(мл|л)$/);
    if (unit) {
      var amount = DECIMAL_DOT[lang] ? unit[1].replace(',', '.') : unit[1];
      var unitLabel = unit[2] === 'мл' ? (lang === 'kk' ? 'мл' : 'ml') : (lang === 'kk' ? 'л' : 'L');
      return amount + ' ' + unitLabel;
    }
    var pieces = group.match(/^(\d+)\s*шт\.$/);
    if (pieces) return pieces[1] + ' ' + PIECES[langIndex];
    if (GROUPS[group]) return GROUPS[group][langIndex];
    return HAS_CYRILLIC.test(group) ? null : group;
  }

  function translateName(name) {
    var match = name.match(/^(.*?)((?:\s*\([^)]*\))*)$/);
    var base = match[1].trim();
    var groups = (match[2].match(/\(([^)]*)\)/g) || []).map(function(g) { return g.slice(1, -1); });
    var baseTranslations = BASES[base];
    if (!baseTranslations && HAS_CYRILLIC.test(base)) return null;

    var result = {};
    for (var i = 0; i < LANGS.length; i++) {
      var translatedGroups = [];
      for (var j = 0; j < groups.length; j++) {
        var converted = convertGroup(groups[j], i);
        if (converted === null) return null;
        translatedGroups.push('(' + converted + ')');
      }
      var translatedBase = baseTranslations ? baseTranslations[i] : base;
      result[LANGS[i]] = translatedGroups.length ? translatedBase + ' ' + translatedGroups.join(' ') : translatedBase;
    }
    return result;
  }

  function applyTranslations(menu) {
    var missing = [];
    ['food', 'bar'].forEach(function(section) {
      (menu[section] || []).forEach(function(category) {
        var titleTranslations = CATEGORIES[category.name];
        if (titleTranslations) {
          category.titles = { ru: category.name };
          LANGS.forEach(function(lang, index) { category.titles[lang] = titleTranslations[index]; });
        } else {
          missing.push('category: ' + category.name);
        }
        category.items.forEach(function(item) {
          var translations = translateName(item.name);
          if (translations) item.translations = translations;
          else missing.push(item.name);
        });
      });
    });
    return missing;
  }

  var menus = [window.OLIVKA_MENU_DATA, window.ALPONTE_MENU_DATA];
  var missing = [];
  menus.forEach(function(menu) {
    if (menu) missing = missing.concat(applyTranslations(menu));
  });
  window.MENU_TRANSLATION_GAPS = missing;
})();
