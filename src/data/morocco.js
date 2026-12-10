// Morocco travel knowledge base used by the offline fallback engine.
// Each topic has keywords (per language) and content (per language).
// The engine matches the user's message to a topic, then replies in their language
// (falling back to English if a translation is missing).

export const TOPICS = [
  {
    id: 'marrakech',
    category: 'destinations',
    title: { en: 'Marrakech', fr: 'Marrakech', es: 'Marrakech', ar: 'مراكش', de: 'Marrakesch' },
    keywords: {
      en: ['marrakech', 'marrakesh', 'medina', 'jamaa el fna', 'jemma', 'souk', 'majorelle', 'menara'],
      fr: ['marrakech', 'marrakchi', 'médina', 'souk', 'majorelle'],
      es: ['marraquech', 'marrakech', 'medina', 'zoco'],
      ar: ['مراكش', 'المنارة', 'جامع الفنا', 'سوق', 'ماجوريل'],
      de: ['marrakesch', 'medina', 'souks']
    },
    body: {
      en: 'Marrakech is Morocco’s most famous imperial city. Must-sees: the lively Jemaa el-Fna square at sunset, the maze-like Medina and souks, the blue Majorelle Garden, and the Bahia Palace. Stay in a traditional riad for the full experience.',
      fr: 'Marrakech est la ville impériale la plus célèbre du Maroc. À voir : la place Jemaa el-Fna au coucher du soleil, la médina et ses souks labyrinthiques, le Jardin Majorelle bleu et le palais Bahia. Logez dans un riad traditionnel pour vivre l’expérience complète.',
      es: 'Marrakech es la ciudad imperial más famosa de Marruecos. Imprescindibles: la plaza Jemaa el-Fna al atardecer, la medina y sus zocos, los Jardines Majorelle azules y el Palacio Bahia. Alójate en un riad tradicional.',
      ar: 'مراكش هي أشهر المدن العتيقة في المغرب. من أهم ما يجب زيارته: ساحة جامع الفنا عند الغروب، المدينة العتيقة وأسواقها، حديقة ماجوريل الزرقاء، وقصر الباهية. يُفضّل المبيت في رياض تقليدي.',
      de: 'Marrakesch ist Marokkos bekannteste imperiale Stadt. Highlights: der Platz Jemaa el-Fna bei Sonnenuntergang, die Medina mit ihren Souks, der blaue Garten Majorelle und der Bahia-Palast.'
    }
  },
  {
    id: 'chefchaouen',
    category: 'destinations',
    title: { en: 'Chefchaouen', fr: 'Chefchaouen', es: 'Chefchaouen', ar: 'شفشاون', de: 'Chefchaouen' },
    keywords: {
      en: ['chefchaouen', 'blue city', 'chaouen', 'rif'],
      fr: ['chefchaouen', 'ville bleue', 'chaouen'],
      es: ['chefchaouen', 'ciudad azul', 'xauen'],
      ar: ['شفشاون', 'المدينة الزرقاء'],
      de: ['chefchaouen', 'blaue stadt']
    },
    body: {
      en: 'Chefchaouen, the famous blue city in the Rif Mountains, is a calm and photogenic mountain town. Wander the blue-washed alleys, hike to the Spanish Mosque viewpoint, and enjoy the relaxed pace away from the big cities.',
      fr: 'Chefchaouen, la célèbre ville bleue dans le Rif, est une petite ville de montagne calme et photogénique. Flânez dans ses ruelles bleues, marchez jusqu’à la mosquée espagnole pour la vue, et profitez du calme.',
      es: 'Chefchaouen, la famosa ciudad azul en el Rif, es un pueblo de montaña tranquilo y muy fotogénico. Pasea por sus callejuelas azules y camina hasta la mezquita española para la vista.',
      ar: 'شفشاون، المدينة الزرقاء الشهيرة في جبال الريف، هي بلدة جبلية هادئة وجميلة للتصوير. تجوّل في أزقتها الزرقاء وصعّد نحو مقبرة الإسبان للإطلالة.',
      de: 'Chefchaouen, die berühmte blaue Stadt im Rif-Gebirge, ist ein ruhiges, fotogenes Bergstädtchen.'
    }
  },
  {
    id: 'sahara',
    category: 'destinations',
    title: { en: 'Sahara Desert', fr: 'Désert du Sahara', es: 'Desierto del Sahara', ar: 'صحراء المغرب', de: 'Sahara-Wüste' },
    keywords: {
      en: ['sahara', 'desert', 'merzouga', 'erg chebbi', 'dunes', 'camel', 'camp'],
      fr: ['sahara', 'désert', 'merzouga', 'erg chebbi', 'dune', 'chameau', 'bivouac'],
      es: ['sahara', 'desierto', 'merzouga', 'erg chebbi', 'dunas', 'camello'],
      ar: ['صحراء', 'الصحراء', 'مرزوكة', 'الرمال', 'جمل', 'خيمة'],
      de: ['sahara', 'wüste', 'merzouga', 'dünen', 'kamel']
    },
    body: {
      en: 'The Moroccan Sahara around Merzouga (Erg Chebbi) offers towering golden dunes. Typical trips include a 4x4 or camel ride to a desert camp, dinner under the stars, and sunrise over the dunes. Bring warm clothes — nights are cold.',
      fr: 'Le Sahara marocain autour de Merzouga (Erg Chebbi) offre de hautes dunes dorées. Les circuits incluent souvent 4x4 ou chameau jusqu’à un bivouac, un dîner sous les étoiles et le lever du soleil sur les dunes. Emportez des vêtements chauds.',
      es: 'El Sahara marroquí cerca de Merzouga (Erg Chebbi) tiene dunas doradas enormes. Los viajes suelen incluir 4x4 o camello hasta un campamento, cena bajo las estrellas y amanecer en las dunas. Lleva ropa de abrigo.',
      ar: 'صحراء المغرب قرب مرزوكة (عرق الشبي) فيها كثبان رملية ذهبية شاهقة. الرحلات تشمل عادة التنقل بـ 4x4 أو الجمل إلى خيمة في الصحراء، عشاء تحت النجوم، وشروق الشمس فوق الرمال. خود معاك حوايج سخونة.',
      de: 'Die marokkanische Sahara bei Merzouga (Erg Chebbi) hat hohe goldene Dünen. Üblich sind 4x4- oder Kamelritt zum Wüstencamp, Abendessen unter Sternen und Sonnenaufgang.'
    }
  },
  {
    id: 'casablanca',
    category: 'destinations',
    title: { en: 'Casablanca & Rabat', fr: 'Casablanca & Rabat', es: 'Casablanca y Rabat', ar: 'الدار البيضاء والرباط', de: 'Casablanca & Rabat' },
    keywords: {
      en: ['casablanca', 'rabat', 'hassan ii', 'mosque', 'capital'],
      fr: ['casablanca', 'rabat', 'hassan ii', 'mosquée', 'capitale'],
      es: ['casablanca', 'rabat', 'hassan ii', 'mezquita'],
      ar: ['الدار البيضاء', 'الرباط', 'الحسن الثاني', 'مسجد'],
      de: ['casablanca', 'rabat', 'moschee hassan ii']
    },
    body: {
      en: 'Casablanca is Morocco’s economic hub, home to the gigantic Hassan II Mosque (one of the few mosques open to non-Muslims). Rabat, the capital, is calmer and has the beautiful Kasbah of the Udayas and the Hassan Tower.',
      fr: 'Casablanca est la capitale économique, avec la gigantesque mosquée Hassan II (l’une des rares ouvertes aux non-musulmans). Rabat, la capitale, est plus calme et abrite la Kasbah des Oudayas et la Tour Hassan.',
      es: 'Casablanca es el motor económico y tiene la gran mezquita Hassan II (una de las pocas abiertas a no musulmanes). Rabat, la capital, es más tranquila y tiene la Kasbah de los Udayas.',
      ar: 'الدار البيضاء هي العاصمة الاقتصادية وتضم مسجد الحسن الثاني الضخم (من المساجد القليلة المفتوحة لغير المسلمين). الرباط العاصمة أهدأ وتضم قصبة الأوداية وصومعة حسان.',
      de: 'Casablanca ist das Wirtschaftszentrum mit der gewaltigen Hassan-II.-Moschee (eine der wenigen Moscheen für Nicht-Muslime). Rabat, die Hauptstadt, ist ruhiger.'
    }
  },
  {
    id: 'fes',
    category: 'destinations',
    title: { en: 'Fes & Meknes', fr: 'Fès & Meknès', es: 'Fez y Mequínez', ar: 'فاس ومكناس', de: 'Fes & Meknes' },
    keywords: {
      en: ['fes', 'fez', 'meknes', 'medersa', 'tannery', 'volubilis'],
      fr: ['fès', 'fez', 'meknès', 'médina', 'tannerie', 'volubilis'],
      es: ['fez', 'marruecos', 'meknes', 'teneria', 'volubilis'],
      ar: ['فاس', 'مكناس', 'المدرسة', 'الدباغة'],
      de: ['fes', 'meknes', 'medina']
    },
    body: {
      en: 'Fes has the world’s largest car-free medieval medina and the famous Chouara tanneries. Nearby Meknes and the Roman ruins of Volubilis make a great day trip. Wear good shoes — the Medina hills are steep.',
      fr: 'Fès possède la plus grande médina médiévale piétonne du monde et les célèbres tanneries de Chouara. Près de là, Meknès et les ruines romaines de Volubilis valent le détour.',
      es: 'Fez tiene la mayor medina medieval sin coches del mundo y las famosas curtidurías de Chouara. Cerca, Meknes y las ruinas romanas de Volubilis merecen una excursión.',
      ar: 'فاس فيها أكبر مدينة عتيقة وسطانية في العالم ودباغة الشواري المعروفة. قريب منها مكناس وآثار وليلي الرومانية تنجم تدير بيها نهار كامل.',
      de: 'Fes hat die größte autofreie mittelalterliche Medina der Welt und die berühmten Gerbereien von Chouara.'
    }
  },
  {
    id: 'food',
    category: 'food',
    title: { en: 'Moroccan food', fr: 'Cuisine marocaine', es: 'Comida marroquí', ar: 'المطبخ المغربي', de: 'Marokkanisches Essen' },
    keywords: {
      en: ['food', 'eat', 'tagine', 'couscous', 'mint tea', 'pastilla', 'harira', 'bread', 'recipe'],
      fr: ['nourriture', 'manger', 'tagine', 'couscous', 'thé', 'pastilla', 'harira', 'pain'],
      es: ['comida', 'comer', 'tagín', 'cuscús', 'té', 'pastela', 'harira'],
      ar: ['ماكلة', 'ماكولات', 'طاجين', 'كسكسو', 'أتاي', 'بسطيلة', 'حريرة', 'خبز'],
      de: ['essen', 'food', 'tajine', 'couscous', 'minztee', 'brot']
    },
    body: {
      en: 'Moroccan cuisine is rich and aromatic. Try a beef/lamb tagine (slow-cooked stew), Friday couscous, pastilla (savory-sweet pie), harira soup, and fresh mint tea (“Moroccan whiskey”). Meals are often shared and eaten with bread.',
      fr: 'La cuisine marocaine est parfumée. Essayez le tagine (ragoût mijoté), le couscous du vendredi, la pastilla, la soupe harira et le thé à la menthe. On partage souvent les plats et on mange avec du pain.',
      es: 'La cocina marroquí es aromática. Prueba el tagín, el cuscús de los viernes, la pastela, la sopa harira y el té de menta. Se comparte la comida y se come con pan.',
      ar: 'المطبخ المغربي غني بالرواح. جرّب الطاجين، الكسكسو نهار الجمعة، البسطيلة، حريرة، وأتاي بالنعناع. الماكلة كتكون مشركة وكياكلو بصّاف.',
      de: 'Die marokkanische Küche ist aromatisch: Tajine, Freitags-Couscous, Pastilla, Harira-Suppe und frischer Minztee.'
    }
  },
  {
    id: 'transport',
    category: 'transport',
    title: { en: 'Getting around', fr: 'Se déplacer', es: 'Cómo moverse', ar: 'التنقل', de: 'Fortbewegung' },
    keywords: {
      en: ['transport', 'train', 'taxi', 'bus', 'car', 'rent', 'drive', 'oncf', 'airport', 'get around', 'travel'],
      fr: ['transport', 'train', 'taxi', 'bus', 'voiture', 'location', 'conduire', 'oncf', 'aéroport', 'deplace', 'circuler', 'bouger', 'rendre', 'moyen', 'voyager'],
      es: ['transporte', 'tren', 'taxi', 'autobús', 'coche', 'alquilar', 'conducir', 'aeropuerto'],
      ar: ['مواصلات', 'تران', 'تاكسي', 'باص', 'كرّ', 'ساق', 'مطار', 'القاطرة'],
      de: ['transport', 'zug', 'taxi', 'bus', 'auto', 'mieten', 'flughafen']
    },
    body: {
      en: 'Trains (ONCF) connect big cities like Casablanca, Rabat, Fes and Marrakech reliably and cheaply. Use “grand taxis” for inter-city and “petit taxis” (metered, within cities) for local trips. Agree on the price before getting into an unmetered taxi, and always ask the driver to use the meter.',
      fr: 'Les trains (ONCF) relient bien les grandes villes (Casablanca, Rabat, Fès, Marrakech) à bas prix. Les “grands taxis” font l’interville, les “petits taxis” (compteur) la ville. Fixez le prix avant de monter dans un taxi sans compteur, et demandez toujours le compteur.',
      es: 'Los trenes (ONCF) unen bien las grandes ciudades (Casablanca, Rabat, Fez, Marrakech) por poco dinero. Los “grandes taxis” son interciudad y los “pequeños taxis” (con taxímetro) urbanos. Acuerda el precio antes de subir y pide el taxímetro.',
      ar: 'التران (ONCF) كيربط المدن الكبيرة (الدار البيضاء، الرباط، فاس، مراكش) بثمن رخيص. "الطران الكبير" للمدن و"الطاكسي الصغير" (بكمترو) داخل المدينة. اتّافق على الثمن قبل ما تركب وكا تطلب من الساقي يشغّل الكمترو.',
      de: 'Züge (ONCF) verbinden Großstädte günstig. “Grand taxis” fahren zwischen Städten, “Petit taxis” (mit Zähler) in der Stadt. Preis vor der Fahrt klären und Zähler verlangen.'
    }
  },
  {
    id: 'money',
    category: 'money',
    title: { en: 'Money & tipping', fr: 'Argent & pourboires', es: 'Dinero y propinas', ar: 'الفلوس والبقشيش', de: 'Geld & Trinkgeld' },
    keywords: {
      en: ['money', 'dirham', 'cash', 'atm', 'card', 'tip', 'tipping', 'price', 'bargain', 'cheap'],
      fr: ['argent', 'dirham', 'cash', 'distributeur', 'carte', 'pourboire', 'prix', 'marchander'],
      es: ['dinero', 'dirham', 'efectivo', 'cajero', 'tarjeta', 'propina', 'precio', 'regatear'],
      ar: ['فلوس', 'درهم', 'كاش', 'صرف', 'بطاقة', 'بقشيش', 'تقاطع', 'رخيص'],
      de: ['geld', 'dirham', 'bar', 'geldautomat', 'karte', 'trinkgeld', 'preis']
    },
    body: {
      en: 'The currency is the Moroccan dirham (MAD), which cannot be taken out of the country. ATMs are everywhere; cards work in hotels and big shops but carry cash for souks and taxis. Tipping 5–10% is appreciated. Bargaining is expected in souks — start around half the asking price.',
      fr: 'La monnaie est le dirham marocain (MAD), qu’on ne peut pas sortir du pays. Les distributeurs sont partout; les cartes marchent dans les hôtels et grands magasins, mais gardez du cash pour les souks et taxis. Pourboire 5–10%. Au souk, marchandez à partir de la moitié du prix.',
      es: 'La moneda es el dirham marroquí (MAD), que no puede salir del país. Hay cajeros en todas partes; la tarjeta funciona en hoteles y grandes tiendas, pero lleva efectivo para zocos y taxis. Propina 5–10%. En el zoco se regatea: empieza por la mitad.',
      ar: 'العملة هي الدرهم المغربي، وما يمكنش تخرّجو من البلاد. الصرفات كاينين فكل بلاصة؛ البطاقة كتخدم في الفنادق والمحلات الكبيرة، أما خود معاك كاش للأسواق والطاكسيات. البقشيش 5-10%. فالسوق كيتقاطعو: ابدا بنص الثمن.',
      de: 'Währung ist der Marokkanische Dirham (MAD), der nicht ausgeführt werden darf. Geldautomaten überall; Karten in Hotels/großen Läden, Bargeld für Souks/Taxis. Trinkgeld 5–10%. In Souks wird gehandelt — bei der Hälfte anfangen.'
    }
  },
  {
    id: 'safety',
    category: 'safety',
    title: { en: 'Safety & scams', fr: 'Sécurité & arnaques', es: 'Seguridad y estafas', ar: 'الأمان والنصب', de: 'Sicherheit & Betrug' },
    keywords: {
      en: ['safe', 'safety', 'scam', 'danger', 'hustler', 'police', 'rob', 'alone', 'woman'],
      fr: ['sûr', 'sécurité', 'arnaque', 'danger', 'guide', 'police', 'vol', 'femme'],
      es: ['seguro', 'seguridad', 'estafa', 'peligro', 'guía', 'policía', 'robo', 'mujer'],
      ar: ['أمان', 'آمن', 'نصب', 'خطر', 'شرطي', 'سرقة', 'وحدة', 'مرا'],
      de: ['sicher', 'sicherheit', 'betrug', 'gefahr', 'polizei', 'raub', 'allein']
    },
    body: {
      en: 'Morocco is generally safe for tourists. Common hassles: unofficial “guides” in medinas, people offering to “show you the way,” and inflated prices. A firm “la, shukran” (no, thank you) works. Keep valuables close, use official taxis, and trust your instincts at night.',
      fr: 'Le Maroc est globalement sûr pour les touristes. Les agacements courants : “guides” non officiels dans les médinas, personnes qui proposent de “vous montrer le chemin”, prix gonflés. Un ferme « la, choukran » (non merci) suffit. Gardez vos affaires près de vous et prenez des taxis officiels.',
      es: 'Marruecos es en general seguro. Molestias habituales: “guías” no oficiales en las medinas, gente que se ofrece a “enseñarte el camino” y precios inflados. Un firme « la, shukran » (no, gracias) basta. Cuida tus cosas y usa taxis oficiales.',
      ar: 'المغرب آمن بصفة عامة للسياح. المزعج المعتاد: السماسرة غير الرسميين فالأسواق، ناس كيقولو "نورّيوك الطريق"، والأسعار المرفوعة. جواب قاطع "لا شكرا" كيخلّص. راقب حوايجك وخود طاكسيات رسمية.',
      de: 'Marokko ist für Touristen meist sicher. Ärgerlich: inoffizielle „Guides“ in Medinas, Leute die den „Weg zeigen“ wollen, überhöhte Preise. Ein festes „la, shukran“ (nein danke) hilft. Auf die Sachen achten und offizielle Taxis nutzen.'
    }
  },
  {
    id: 'culture',
    category: 'culture',
    title: { en: 'Culture & customs', fr: 'Culture & coutumes', es: 'Cultura y costumbres', ar: 'الثقافة والعادات', de: 'Kultur & Sitten' },
    keywords: {
      en: ['culture', 'religion', 'islam', 'ramadan', 'dress', 'custom', 'greeting', 'respect', 'mosque'],
      fr: ['culture', 'religion', 'islam', 'ramadan', 'vêtement', 'coutume', 'salut', 'respect', 'mosquée'],
      es: ['cultura', 'religión', 'islam', 'ramadán', 'ropa', 'costumbre', 'saludo', 'respeto', 'mezquita'],
      ar: ['ثقافة', 'دين', 'إسلام', 'رمضان', 'لباس', 'عادة', 'تحية', 'احترام', 'مسجد'],
      de: ['kultur', 'religion', 'islam', 'ramadan', 'kleidung', 'sitte', 'gruß', 'moschee']
    },
    body: {
      en: 'Morocco is a Muslim country with warm, hospitable people. During Ramadan, many shops close by day and it’s polite not to eat in public. Dress modestly (cover shoulders/knees), especially near mosques. Greet with “Salam alaykum” and a smile; the right hand is used for eating and giving.',
      fr: 'Le Maroc est un pays musulman très accueillant. Pendant le Ramadan, beaucoup de commerces ferment le jour et il est poli de ne pas manger en public. Habillez-vous modestement et saluez par « Salam alaykum ». On mange et donne de la main droite.',
      es: 'Marruecos es un país musulmán muy hospitalario. En Ramadán muchos negocios cierran de día; es cortés no comer en público. Vístete con modestia y saluda con « Salam alaykum ». Se come y da con la mano derecha.',
      ar: 'المغرب بلاد مسلمة وشعبها كيّس وضيافي. فرمضان بزاف ديال المحلات كتسد نهار وكيستحسن ما تاكولش قدام الناس. البس بلباس محتشم وقرّب المساجد. سلّم بـ "السلام عليكم" واليد اليمنى هي اللي كنكولو بيها وكتعطي بيها.',
      de: 'Marokko ist ein muslimisches, gastfreundliches Land. In Ramadan schließen viele Läden tagsüber; essen Sie nicht öffentlich. Bescheiden kleiden, mit „Salam alaykum“ grüßen. Essen und Geben mit der rechten Hand.'
    }
  },
  {
    id: 'language',
    category: 'language',
    title: { en: 'Language & phrases', fr: 'Langue & expressions', es: 'Idioma y frases', ar: 'اللغة والعبارات', de: 'Sprache & Sätze' },
    keywords: {
      en: ['language', 'speak', 'arabic', 'french', 'darija', 'phrase', 'hello', 'word', 'translate'],
      fr: ['langue', 'parler', 'arabe', 'français', 'darija', 'expression', 'bonjour', 'mot'],
      es: ['idioma', 'hablar', 'árabe', 'francés', 'darija', 'frase', 'hola', 'palabra'],
      ar: ['لغة', 'كلام', 'عربية', 'فرنساوية', 'دارجة', 'عبارة', 'سلام', 'كلمة'],
      de: ['sprache', 'sprechen', 'arabisch', 'französisch', 'darija', 'satz', 'hallo']
    },
    body: {
      en: 'Morocco’s languages are Arabic and Amazigh, with French widely used in business and tourism. Locals love when you try Moroccan Arabic (Darija). Useful phrases: “Salam alaykum” (hello), “Labas?” (how are you?), “Bshhal?” (how much?), “La, shukran” (no thanks), “Afak” (please), “Machi mouchkil” (no problem).',
      fr: 'Au Maroc on parle arabe et amazigh, et le français est très utilisé. Les locaux adorent qu’on essaie le darija. Utiles : « Salam alaykum » (bonjour), « Labas ? » (ça va ?), « Bchhal ? » (combien ?), « La, choukran » (non merci), « Afak » (s’il te plaît).',
      es: 'En Marruecos se habla árabe y amazigh, y el francés se usa mucho. A la gente le encanta que pruebes el darija. Útiles: « Salam alaykum » (hola), « Labas ? » (¿qué tal?), « Bchhal ? » (¿cuánto?), « La, shukran » (no gracias), « Afak » (por favor).',
      ar: 'فالمغرب كيهضرو بالعربية والامازيغية، والفرنساوية مستعملة بزاف. الناس كيفرحو ملي تجرب الدارجة. عبارات مفيدة: "السلام عليكم"، "لباس؟" (كيداير؟)، "بشحال؟" (قداش؟)، "لا شكرا"، "عافاك" (من فضلك)، "ماشي مشكيل" (ماكاينش مشكل).',
      de: 'In Marokko spricht man Arabisch und Amazigh; Französisch ist verbreitet. Locals freuen sich über Darija-Versuche. Nützlich: „Salam alaykum“ (Hallo), „Labas?“ (Wie geht’s?), „Bshhal?“ (Wie viel?), „La, shukran“ (Nein danke), „Afak“ (Bitte).'
    }
  },
  {
    id: 'weather',
    category: 'weather',
    title: { en: 'Weather & best time', fr: 'Climat & meilleure période', es: 'Clima y mejor época', ar: 'الطقس وأحسن وقت', de: 'Wetter & Reisezeit' },
    keywords: {
      en: ['weather', 'climate', 'hot', 'cold', 'best time', 'season', 'summer', 'winter', 'rain'],
      fr: ['météo', 'climat', 'chaud', 'froid', 'meilleure période', 'saison', 'été', 'hiver', 'pluie'],
      es: ['tiempo', 'clima', 'calor', 'frío', 'mejor época', 'estación', 'verano', 'invierno', 'lluvia'],
      ar: ['طقس', 'جو', 'سخون', 'برد', 'أحسن وقت', 'فصل', 'صيف', 'شتا', 'شتاء'],
      de: ['wetter', 'klima', 'heiß', 'kalt', 'reisezeit', 'reise', 'reisen', 'jahreszeit', 'sommer', 'winter', 'regen', 'warm']
    },
    body: {
      en: 'The best time to visit is spring (Mar–May) and autumn (Sep–Nov) — warm and pleasant. Summers are very hot inland and in the desert; coastal cities stay cooler. Winters are mild but cold at night in the mountains and desert. Pack layers.',
      fr: 'La meilleure période est le printemps (mars–mai) et l’automne (sept–nov). Les étés sont très chauds à l’intérieur et au désert; les villes côtières restent plus fraîches. Emportez des vêtements en couches.',
      es: 'La mejor época es la primavera (mar–may) y el otoño (sep–nov). Los veranos son muy calurosos en el interior y el desierto; la costa es más fresca. Lleva ropa por capas.',
      ar: 'أحسن وقت للزيارة هو الربيع (مارس-ماي) والخريف (شتنبر-نونبر). الصيف سخون بزاف فالداخل والصحراء، والمدن الساحلية أبرد. خود حوايج بالطبقات.',
      de: 'Beste Reisezeit ist Frühling (März–Mai) und Herbst (Sep–Nov). Sommer sehr heiß im Inland/Wüste; Küsten kühler. Schichten mitnehmen.'
    }
  },
  {
    id: 'visa',
    category: 'visa',
    title: { en: 'Visa & entry', fr: 'Visa & entrée', es: 'Visa y entrada', ar: 'التأشيرة والدخول', de: 'Visum & Einreise' },
    keywords: {
      en: ['visa', 'passport', 'entry', 'border', 'stay', 'days', 'eu', 'american', 'british'],
      fr: ['visa', 'passeport', 'entrée', 'frontière', 'séjour', 'jours', 'européen', 'américain'],
      es: ['visa', 'pasaporte', 'entrada', 'frontera', 'estancia', 'días', 'europeo', 'americano'],
      ar: ['تأشيرة', 'جواز', 'دخول', 'حدود', 'إقامة', 'أيام'],
      de: ['visum', 'reisepass', 'einreise', 'grenze', 'aufenthalt', 'tage']
    },
    body: {
      en: 'Many visitors (EU, UK, US, Canada, Australia, Gulf) can enter Morocco visa-free for up to 90 days with a passport valid 6 months. Always check the latest rules with your embassy before travel, as policies change.',
      fr: 'Beaucoup de visiteurs (UE, Royaume-Uni, États-Unis, Canada, Australie, Golfe) entrent sans visa jusqu’à 90 jours avec un passeport valide 6 mois. Vérifiez auprès de votre ambassade, les règles évoluent.',
      es: 'Muchos visitantes (UE, Reino Unido, EE. UU., Canadá, Australia, Golfo) entran sin visado hasta 90 días con pasaporte válido 6 meses. Consulte a su embajada, las normas cambian.',
      ar: 'بزاف ديال الزوار (أوروبا، بريطانيا، أمريكا، كندا، أستراليا، الخليج) كيدخلو بلا تأشيرة حتى 90 نهار بجواز صالح 6 شهور. راجع سفارتك ديما لأن القوانين كتتبدّل.',
      de: 'Viele Besucher (EU, UK, USA, Kanada, Australien, Golf) reisen bis 90 Tage visumfrei ein (Reisepass 6 Mon. gültig). Prüfen Sie aktuelle Regeln bei Ihrer Botschaft.'
    }
  },
  {
    id: 'accommodation',
    category: 'accommodation',
    title: { en: 'Where to stay', fr: 'Où loger', es: 'Dónde alojarse', ar: 'وين نبات', de: 'Unterkunft' },
    keywords: {
      en: ['hotel', 'riad', 'stay', 'sleep', 'accommodation', 'hostel', 'airbnb', 'book'],
      fr: ['hôtel', 'riad', 'loger', 'dormir', 'hébergement', 'auberge', 'réserver'],
      es: ['hotel', 'riad', 'alojar', 'dormir', 'alojamiento', 'hostal', 'reservar'],
      ar: ['فندق', 'رياض', 'بات', 'نعس', 'سكن', 'حجز'],
      de: ['hotel', 'riad', 'übernachten', 'schlafen', 'unterkunft', 'buch']
    },
    body: {
      en: 'A riad is a traditional Moroccan house with an interior courtyard — the most atmospheric place to stay, common in Marrakech, Fes and Essaouira. International hotels and hostels exist in bigger cities. Book popular riads in advance, especially in spring and autumn.',
      fr: 'Un riad est une maison traditionnelle avec patio — le lieu le plus typique, surtout à Marrakech, Fès et Essaouira. Hôtels internationaux et auberges existent dans les grandes villes. Réservez les riads à l’avance au printemps et en automne.',
      es: 'Un riad es una casa tradicional con patio — lo más auténtico, común en Marrakech, Fez y Essaouira. Hay hoteles y albergues en las grandes ciudades. Reserva los riads con antelación en primavera y otoño.',
      ar: 'الرياض هو دار مغربية تقليدية بساحة فالوسط — أحسن بلاصة باش تبات، موجودة بزاف فمراكش وفاس والصويرة. كاينين فنادق وعوال بجوج فالمدن الكبيرة. حجز الرياض مبكّر خصوصا فالربيع والخريف.',
      de: 'Ein Riad ist ein traditionelles Haus mit Innenhof — die atmosphärischste Unterkunft (Marrakech, Fes, Essaouira). Hotels und Hostels gibt es in Großstädten. Riads in Frühling/Herbst früh buchen.'
    }
  },
  {
    id: 'shopping',
    category: 'shopping',
    title: { en: 'Shopping & souks', fr: 'Shopping & souks', es: 'Compras y zocos', ar: 'التسوّق والأسواق', de: 'Einkaufen & Souks' },
    keywords: {
      en: ['shop', 'souk', 'market', 'buy', 'souvenir', 'carpet', 'rug', 'leather', 'spice', 'bargain'],
      fr: ['magasin', 'souk', 'marché', 'acheter', 'souvenir', 'tapis', 'cuir', 'épice', 'marchander'],
      es: ['tienda', 'zoco', 'mercado', 'comprar', 'recuerdo', 'alfombra', 'cuero', 'especia', 'regatear'],
      ar: ['تسوّق', 'سوق', 'بيع', 'شراء', 'تحف', 'زربية', 'جلد', 'تابل', 'تقاطع'],
      de: ['shop', 'souk', 'markt', 'kaufen', 'souvenir', 'teppich', 'leder', 'gewürze', 'handeln']
    },
    body: {
      en: 'Moroccan souks sell carpets, leather goods, lanterns, spices, argan oil and ceramics. Bargaining is part of the fun — never accept the first price. Buy saffron and argan oil from reputable shops to avoid fakes. Keep receipts for any VAT refund.',
      fr: 'Les souks vendent tapis, cuir, lampes, épices, huile d’argan et céramique. Le marchandage fait partie du jeu — ne jamais accepter le premier prix. Achetez safran et argan chez des vendeurs sérieux.',
      es: 'Los zocos venden alfombras, cuero, lámparas, especias, aceite de argán y cerámica. Regatear es parte del juego — nunca aceptes el primer precio. Compra azafrán y argán en sitios fiables.',
      ar: 'الأسواق فيها الزرابي، الجلد، الفوانيس، التوابل، زيت أركان، والخزف. التقاطع جزء من المتعة — ما تاخدش أول ثمن. الزعفران وزيت أركان شراهم من محلات موثوقة باش ما تدّخش فالزور.',
      de: 'In Souks gibt es Teppiche, Leder, Lampen, Gewürze, Arganöl und Keramik. Handeln ist Pflicht — nie den ersten Preis akzeptieren. Safran/Arganöl nur bei seriösen Händlern.'
    }
  },
  {
    id: 'internet',
    category: 'internet',
    title: { en: 'SIM & internet', fr: 'SIM & internet', es: 'SIM e internet', ar: 'الأنترنت والخط', de: 'SIM & Internet' },
    keywords: {
      en: ['sim', 'internet', 'wifi', 'data', 'phone', 'network', 'maroc telecom', 'orange', 'inwi'],
      fr: ['sim', 'internet', 'wifi', 'data', 'téléphone', 'réseau', 'maroc telecom', 'orange', 'inwi'],
      es: ['sim', 'internet', 'wifi', 'datos', 'teléfono', 'red', 'maroc telecom', 'orange', 'inwi'],
      ar: ['خط', 'أنترنت', 'واي فاي', 'صبيب', 'تليفون', 'شبكة', 'اتصالات', 'انوي', 'اورونج'],
      de: ['sim', 'internet', 'wifi', 'daten', 'handy', 'netz', 'maroc telecom', 'orange', 'inwi']
    },
    body: {
      en: 'Buy a local SIM at the airport or any provider shop (Maroc Telecom, Orange, Inwi). Bring your passport. Affordable data packages give you maps and translation on the go. Most hotels and cafés have free Wi-Fi.',
      fr: 'Achetez une SIM à l’aéroport ou chez un opérateur (Maroc Telecom, Orange, Inwi) avec votre passeport. Les forfaits data sont pas chers et utiles pour les cartes. Wi-Fi gratuit dans la plupart des hôtels et cafés.',
      es: 'Compra una SIM en el aeropuerto o en una tienda (Maroc Telecom, Orange, Inwi) con el pasaporte. Los paquetes de datos son baratos y útiles para mapas. Wi-Fi gratis en hoteles y cafés.',
      ar: 'شرا خط محلي فالمطار ولا عند موزّع (اتصالات المغرب، اورونج، انوي) مع جوازك. الباقات الرخيصة تعطيك خريطة وترجمة فأي بلاصة. واي فاي مجاني فالفنادق والقهاوي.',
      de: 'SIM am Flughafen oder bei einem Anbieter (Maroc Telecom, Orange, Inwi) mit Reisepass kaufen. Günstige Datenpakete für Karten/Übersetzung. Gratis-WLAN in Hotels/Cafés.'
    }
  },
  {
    id: 'emergency',
    category: 'emergency',
    title: { en: 'Emergency help', fr: 'Urgences', es: 'Emergencias', ar: 'الطوارئ', de: 'Notfälle' },
    keywords: {
      en: ['emergency', 'help', 'police', 'ambulance', 'hospital', 'sick', 'lost', 'danger', 'number'],
      fr: ['urgence', 'aide', 'police', 'ambulance', 'hôpital', 'malade', 'perdu', 'danger', 'numéro'],
      es: ['emergencia', 'ayuda', 'policía', 'ambulancia', 'hospital', 'enfermo', 'perdido', 'peligro', 'número'],
      ar: ['طوارئ', 'مساعدة', 'شرطة', 'إسعاف', 'مستشفى', 'مريض', 'تلهيت', 'خطر', 'نمرة'],
      de: ['notfall', 'hilfe', 'polizei', 'krankenwagen', 'krankenhaus', 'krank', 'verloren', 'gefahr', 'nummer']
    },
    body: {
      en: 'Emergency numbers in Morocco: Police 19 (or 112), Ambulance 15, Fire 15. For tourists, keep your embassy’s contact handy. In the medina, ask a shopkeeper or official tourist police (in red caps) for help if you feel lost or unsafe.',
      fr: 'Numéros d’urgence au Maroc : Police 19 (ou 112), Ambulance 15, Pompiers 15. Notez le contact de votre ambassade. Dans la médina, demandez à un commerçant ou à la police touristique (casquettes rouges) si vous vous sentez perdu.',
      es: 'Teléfonos de emergencia en Marruecos: Policía 19 (o 112), Ambulancia 15, Bomberos 15. Anota el contacto de tu embajada. En la medina, pide ayuda a un comerciante o a la policía turística (gorras rojas).',
      ar: 'نمر الطوارئ فالمغرب: الشرطة 19 (ولا 112)، الإسعاف 15، الوقاية المدنية 15. خلي معاك نمرة سفارتك. فالسوق سوّل عند تاجر ولا عند بوليس السياحة (اللي كيلبسو شفيطة حمرا) إلا تلهيت.',
      de: 'Notruf in Marokko: Polizei 19 (oder 112), Rettung 15, Feuer 15. Botschaftskontakt bereithalten. In der Medina Hilfe bei Händlern oder Touristenpolizei (rote Mützen) suchen.'
    }
  }
];

// Default reply when no topic matches (per language).
export const FALLBACK = {
  en: "I’m your Morocco travel assistant. Ask me about cities to visit (Marrakech, Chefchaouen, the Sahara…), food, transport, money, safety, culture, the weather, visas, where to stay, shopping, SIM cards, or emergencies. How can I help you plan your trip?",
  fr: "Je suis votre assistant de voyage pour le Maroc. Demandez-moi des villes (Marrakech, Chefchaouen, le Sahara…), la cuisine, le transport, l’argent, la sécurité, la culture, le climat, les visas, le logement, les souks, la SIM ou les urgences. Comment puis-je vous aider ?",
  es: "Soy tu asistente de viaje para Marruecos. Pregúntame por ciudades (Marrakech, Chefchaouen, el Sahara…), comida, transporte, dinero, seguridad, cultura, clima, visas, alojamiento, compras, SIM o emergencias. ¿En qué puedo ayudarte?",
  ar: "أنا مساعدك للسفر فالمغرب. سوّلني على المدن (مراكش، شفشاون، الصحراء…)، الماكلة، المواصلات، الفلوس، الأمان، الثقافة، الطقس، التأشيرة، السكن، التسوّق، الخط، ولا الطوارئ. كيف نقدر نعاونك؟",
  de: "Ich bin dein Reiseassistent für Marokko. Frag mich nach Städten (Marrakesch, Chefchaouen, Sahara…), Essen, Transport, Geld, Sicherheit, Kultur, Wetter, Visum, Unterkunft, Souks, SIM oder Notfällen. Wie kann ich helfen?"
};

// Suggestion chips shown to the user (per language).
export const SUGGESTIONS = {
  en: ['Best cities to visit', 'What food should I try?', 'How do I get around?', 'Is it safe?', 'Useful Arabic phrases'],
  fr: ['Meilleures villes', 'Que manger ?', 'Comment circuler ?', 'Est-ce sûr ?', 'Expressions en arabe'],
  es: ['Mejores ciudades', '¿Qué comer?', '¿Cómo moverse?', '¿Es seguro?', 'Frases en árabe'],
  ar: ['أحسن المدن', 'شنو ناكول؟', 'كيف نتنقل؟', 'واش آمن؟', 'عبارات بالعربية'],
  de: ['Beste Städte', 'Was essen?', 'Wie komme ich rum?', 'Ist es sicher?', 'Sätze auf Arabisch']
};
