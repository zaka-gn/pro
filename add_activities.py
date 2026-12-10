import json, re, unicodedata

# [title, city, price_mad, type, emoji, amenities, description, operator]
ACTIVITIES = [
    # --- Agadir ---
    ("Jet Ski 30 min Agadir", "Agadir", 650, "Sport nautique", "🏍️", ["Plage", "Combinaison", "Moniteur"],
     "Balade en jet ski le long de la corniche d'Agadir, sortie de 30 minutes encadrée par un moniteur.", "Agadir Adrenaline"),
    ("Parachute Tandem Agadir", "Agadir", 1500, "Aérien", "🪂", ["Saut 4 500 m", "Vidéo", "Certificat"],
     "Saut en parachute en tandem au-dessus de la plage d'Agadir, sensation garantie et vidéo souvenir.", "Skydive Agadir"),
    ("Quad Dunes d'Agadir", "Agadir", 500, "Quad", "🛻", ["1 h", "Casque", "Guide"],
     "Randonnée en quad sur les dunes et pistes forestières autour d'Agadir.", "Dune Buggies Agadir"),
    ("Karting Agadir", "Agadir", 180, "Karting", "🏁", ["10 min", "Casque", "Piste officielle"],
     "Location de kart sur piste officielle d'Agadir, départ arrêté.", "Karting Agadir"),
    ("Équitation Plage Agadir", "Agadir", 300, "Cheval", "🐎", ["1 h", "Débutants", "Coucher de soleil"],
     "Promenade à cheval sur le sable de la plage d'Agadir au coucher du soleil.", "Ranch El Barro"),
    ("Sandboarding Dunes Agadir", "Agadir", 250, "Glisse", "🏂", ["Planche", "Guide", "Transfert"],
     "Glisse sur les grandes dunes de sable près d'Agadir, planche fournie.", "Sand Riders"),
    ("Golf Royal Agadir", "Agadir", 700, "Golf", "⛳", ["Green fee", "Chariot", "Vue océan"],
     "18 trous au Royal Golf d'Agadir, parcours face à l'océan.", "Agadir Golf Club"),
    # --- Taghazout ---
    ("Surf Lesson Débutant Taghazout", "Taghazout", 300, "Surf", "🏄", ["2 h", "Planchée", "Photos"],
     "Cours de surf pour débutants à Taghazout, la capitale du surf marocain.", "Taghazout Surf School"),
    ("Kitesurf Lesson Taghazout", "Taghazout", 700, "Kitesurf", "🪁", ["3 h", "Matériel", "Instructeur"],
     "Apprenez le kitesurf à Taghazout avec un instructeur breveté.", "Kite Taghazout"),
    ("Stand Up Paddle Taghazout", "Taghazout", 200, "SUP", "🛶", ["1 h 30", "Planches", "Baie calme"],
     "Session de paddle dans la baie calme de Taghazout, idéal en famille.", "Atlantic Paddle"),
    ("Location Planche de Surf Taghazout", "Taghazout", 180, "Surf", "🏄", ["Demi-journée", "Fins", "Combinaison"],
     "Location complète de matériel de surf pour une session libre à Taghazout.", "Taghazout Surf School"),
    # --- Essaouira ---
    ("Whale Watching Essaouira", "Essaouira", 350, "Nautique", "🐋", ["2 h 30", "Bateau", "Jumelles"],
     "Sortie en bateau pour observer baleines et dauphins au large d'Essaouira.", "Essaouira Ocean Tours"),
    ("Pêche au Large Essaouira", "Essaouira", 400, "Pêche", "🎣", ["4 h", "Matériel", "Équipage"],
     "Demi-journée de pêche au large depuis le port d'Essaouira, matériel inclus.", "Blue Sea Fishing"),
    ("Kitesurf Sidi Kaouki", "Essaouira", 650, "Kitesurf", "🪁", ["2 h", "Spot venté", "Matériel"],
     "Cours de kitesurf sur la plage de Sidi Kaouki, spots ventés toute l'année.", "Windsurf Essaouira"),
    ("Chameaux Plage Essaouira", "Essaouira", 150, "Douceur", "🐪", ["45 min", "Coucher de soleil"],
     "Balade à chameau sur la plage d'Essaouira au coucher du soleil.", "Camel Beach Essaouira"),
    # --- Marrakech ---
    ("Ballon à Montgolfière Marrakech", "Marrakech", 1800, "Aérien", "🎈", ["1 h", "Petit-déjeuner", "Transfert"],
     "Vol en montgolfière au lever du soleil sur la plaine de Marrakech et l'Atlas.", "Marrakech Balloons"),
    ("Cours de Cuisine Marocaine", "Marrakech", 450, "Cuisine", "🥘", ["4 h", "Marché", "Repas"],
     "Apprenez le tajine et le pastilla : marché, cuisine et déjeuner dans un riad.", "Dar Cuisine Marrakech"),
    ("Hammam & Gommage Traditionnel", "Marrakech", 350, "Bien-être", "🧖", ["1 h", "Savon noir", "Argile"],
     "Hammam traditionnel avec gommage au savon noir et masque à l'argile.", "Hammam Al Badi"),
    ("Quad Palmeraie 1 h", "Marrakech", 500, "Quad", "🛻", ["1 h", "Palmiers", "Guide"],
     "Raid en quad dans la palmeraie de Marrakech, pistes entre les palmiers.", "Palmeraie Quad"),
    ("Excursion Cascades d'Ouzoud", "Marrakech", 450, "Excursion", "🌊", ["Journée", "Guide", "Déjeuner"],
     "Journée aux cascades d'Ouzoud : 110 m de chute, singes et baignade.", "Ouzoud Excursions"),
    ("Randonnée Atlas depuis Imlil", "Marrakech", 400, "Randonnée", "⛰️", ["Journée", "Guide", "Pique-nique"],
     "Randonnée guidée dans les villages berbères de l'Atlas depuis Imlil.", "Atlas Trails"),
    ("Équitation Palmeraie", "Marrakech", 350, "Cheval", "🐎", ["1 h", "Tous niveaux", "Juments"],
     "Promenade à cheval dans la palmeraie de Marrakech, tous niveaux.", "Cheval Palmeraie"),
    ("Golf Amelkis Marrakech", "Marrakech", 750, "Golf", "⛳", ["18 trous", "Chariot", "Vue Atlas"],
     "Green fee au golf Amelkis, parcours face aux montagnes de l'Atlas.", "Golf Amelkis"),
    ("Soirée Gnawa Marrakech", "Marrakech", 200, "Musique", "🥁", ["2 h", "Live", "Thé"],
     "Concert de musique gnawa et thé à la menthe dans un café de la médina.", "Nuits Gnawa"),
    ("VTT Vallée de l'Ourika", "Marrakech", 350, "VTT", "🚵", ["3 h", "Vélo", "Guide"],
     "Balade à vélo de montagne dans la vallée de l'Ourika.", "Atlas Bike"),
    ("Yoga & Méditation en Riad", "Marrakech", 150, "Bien-être", "🧘", ["1 h", "Tapis", "Tous niveaux"],
     "Cours de yoga et méditation sur la terrasse d'un riad de Marrakech.", "Yoga Riad"),
    ("Atelier Henné & Thé Berbère", "Marrakech", 120, "Artisanat", "🫖", ["1 h 30", "Henné", "Pâtisseries"],
     "Atelier de henné traditionnel, dégustation de thé berbère et pâtisseries.", "Atelier Henné"),
    # --- Imlil / Atlas ---
    ("Trek Toubkal 2 Jours", "Imlil", 1200, "Trek", "🏔️", ["2 j", "Refuge", "Guide"],
     "Ascension du Toubkal (4 167 m), plus haut sommet d'Afrique du Nord.", "Toubkal Trekking"),
    ("Trek à Mule Villages Berbères", "Imlil", 400, "Trek", "🐴", ["Journée", "Muletier", "Déjeuner"],
     "Journée en mule à travers les villages berbères autour d'Imlil.", "Mule Trek Atlas"),
    ("Randonnée Cascades & Terrasses", "Imlil", 300, "Randonnée", "🥾", ["5 h", "Guide", "Pique-nique"],
     "Randonnée facile vers les cascades et les champs en terrasses de l'Atlas.", "Atlas Foot"),
    # --- Ouarzazate ---
    ("Aït Ben Haddou Journée", "Ouarzazate", 500, "Excursion", "🏰", ["Journée", "Guide", "Déjeuner"],
     "Visite de la kasbah UNESCO d'Aït Ben Haddou et de la vallée du Draa.", "Sud Voyages"),
    ("Tour des Studios de Cinema", "Ouarzazate", 250, "Culture", "🎬", ["2 h", "Décors", "Guide"],
     "Visite des studios de cinéma d'Ouarzazate, décor de Gladiator et Game of Thrones.", "Atlas Studios Tour"),
    ("4x4 Zagora Désert", "Ouarzazate", 800, "4x4", "🚙", ["Journée", "Erg Chigaga", "Campement"],
     "Circuit 4x4 vers Zagora et les dunes d'Erg Chigaga, nuit en bivouac.", "Desert 4x4 Zagora"),
    # --- Merzouga ---
    ("Quad Dunes Merzouga", "Merzouga", 450, "Quad", "🛻", ["1 h", "Erg Chebbi", "Casque"],
     "Quad sur les dunes d'Erg Chebbi au coucher du soleil.", "Dunes Quad Merzouga"),
    ("Sandboarding Erg Chebbi", "Merzouga", 250, "Glisse", "🏂", ["2 h", "Planche", "Guide"],
     "Glisse sur les grandes dunes d'Erg Chebbi avec planche fournie.", "Sahara Sandboard"),
    ("Nuit d'Étoiles Sahara", "Merzouga", 300, "Désert", "🌌", ["Soirée", "Télescope", "Thé"],
     "Observation des étoiles dans le silence du désert, loin de toute pollution lumineuse.", "Sahara Stars"),
    ("Circuit 4x4 Coucher de Soleil", "Merzouga", 700, "4x4", "🚙", ["3 h", "Dunes", "Guide"],
     "Circuit 4x4 dans les dunes pour le coucher de soleil sur Erg Chebbi.", "Erg Chebbi 4x4"),
    # --- Casablanca ---
    ("Jet Ski Corniche Casablanca", "Casablanca", 700, "Sport nautique", "🏍️", ["30 min", "Anfa", "Encadrement"],
     "Jet ski sur la corniche de Casablanca face à l'océan.", "Casa Jet Ski"),
    ("Visite Mosquée Hassan II", "Casablanca", 150, "Culture", "🕌", ["1 h 30", "Guide", "Chaussures"],
     "Visite guidée de la mosquée Hassan II, joyau architectural bâti sur l'eau.", "Mosquée Hassan II Visites"),
    ("Plongée Découverte Casablanca", "Casablanca", 550, "Plongée", "🤿", ["Demi-journée", "Moniteur", "Matériel"],
     "Plongée découverte au club nautique de Casablanca, encadrée par un moniteur.", "Plongée Casa"),
    ("Karting Casablanca", "Casablanca", 200, "Karting", "🏁", ["15 min", "Casque", "Chrono"],
     "Karting sur piste indoor à Casablanca, chronométrage.", "Karting Casa"),
    ("Quad Forêt de Maâmora", "Casablanca", 450, "Quad", "🛻", ["1 h 30", "Forêt", "Guide"],
     "Raid en quad dans la forêt de chêne-liège de Maâmora.", "Forêt Maâmora Quad"),
    # --- Rabat ---
    ("Kayak Bouregreg", "Rabat", 250, "Nautique", "🛶", ["2 h", "Kayak", "Gilets"],
     "Kayak sur le fleuve Bouregreg entre Rabat et Salé, vue sur la tour Hassan.", "Kayak Bouregreg"),
    ("Visite Kasbah des Oudayas", "Rabat", 150, "Culture", "🏛️", ["1 h 30", "Guide", "Thé"],
     "Visite guidée de la kasbah des Oudayas et des souks de Rabat.", "Rabat Heritage"),
    ("Golf Rabat", "Rabat", 650, "Golf", "⛳", ["18 trous", "Chariot"],
     "Green fee sur l'un des beaux parcours de golf de la capitale.", "Rabat Golf"),
    ("Balade Vélo Corniche Rabat", "Rabat", 120, "Vélo", "🚲", ["2 h", "Vélo", "Casque"],
     "Balade à vélo le long de la corniche et du front de mer de Rabat.", "Vélo Rabat"),
    # --- Fès ---
    ("Cours de Cuisine Fassie", "Fès", 400, "Cuisine", "🥘", ["4 h", "Marché", "Repas"],
     "Cuisine fassie dans un riad : pastilla, tajine et pâtisseries.", "Cuisine Fassie"),
    ("Atelier Poterie Fès", "Fès", 250, "Artisanat", "🏺", ["2 h", "Céramique", "Émaillage"],
     "Atelier de poterie dans les ateliers de Fès, pièce à emporter.", "Poteries Fès"),
    ("Journée Volubilis & Meknès", "Fès", 400, "Excursion", "🏛️", ["Journée", "Guide", "Entrées"],
     "Journée aux ruines romaines de Volubilis et aux greniers de Meknès.", "Volubilis Tours"),
    ("Visite des Tanneries Fès", "Fès", 200, "Artisanat", "👜", ["1 h 30", "Guide", "Thé"],
     "Visite des tanneries Chouara avec guide local et thé à la menthe.", "Tanneries Fès"),
    # --- Tangier ---
    ("Excursion Grottes d'Hercule", "Tangier", 350, "Excursion", "🐚", ["Demi-journée", "Guide", "Cap Spartel"],
     "Grottes d'Hercule et cap Spartel, pointe de l'Afrique face à l'Espagne.", "Hercules Tours Tangier"),
    ("Randonnée Montagnes du Rif", "Tangier", 300, "Randonnée", "🥾", ["Journée", "Guide", "Pique-nique"],
     "Randonnée dans les montagnes du Rif autour de Tangier.", "Rif Outdoor"),
    ("Catamaran Détroit de Gibraltar", "Tangier", 500, "Nautique", "⛵", ["3 h", "Open bar", "Voile"],
     "Sortie en catamaran dans le détroit de Gibraltar, dauphins possibles.", "Gibraltar Catamaran"),
    ("Quad Collines de Tangier", "Tangier", 450, "Quad", "🛻", ["1 h 30", "Guide", "Casque"],
     "Quad sur les collines et pistes forestières autour de Tangier.", "Tangier Quad"),
    # --- Chefchaouen ---
    ("Randonnée Rif Chefchaouen", "Chefchaouen", 250, "Randonnée", "🥾", ["5 h", "Guide", "Sources"],
     "Randonnée autour de Chefchaouen vers les sources et les villages du Rif.", "Rif Mountains Guide"),
    ("Photo Tour Medina Bleue", "Chefchaouen", 200, "Culture", "📷", ["2 h", "Photographe", "Spots"],
     "Tour photo guidé dans la médina bleue, meilleurs spots à l'heure dorée.", "Chefchaouen Photo"),
    ("Excursion Cascades d'Akchour", "Chefchaouen", 300, "Excursion", "💧", ["Journée", "Guide", "Baignade"],
     "Journée aux cascades d'Akchour, nage dans les bassins turquoise.", "Akchour Excursions"),
]

CITY_GEO = {
    "Agadir":      (320, 620, 30.42, -9.59),
    "Taghazout":   (300, 590, 30.54, -9.68),
    "Essaouira":   (360, 500, 31.51, -9.77),
    "Marrakech":   (420, 470, 31.63, -7.99),
    "Imlil":       (430, 440, 31.14, -7.92),
    "Ouarzazate":  (560, 560, 30.92, -6.94),
    "Merzouga":    (720, 560, 31.09, -3.98),
    "Casablanca":  (460, 290, 33.57, -7.59),
    "Rabat":       (430, 250, 34.02, -6.85),
    "Fès":         (560, 240, 34.02, -5.00),
    "Tangier":     (470, 120, 35.76, -5.83),
    "Chefchaouen": (500, 180, 35.17, -5.27),
}

def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

now = "2025-01-10T10:00:00Z"
new_users, new_partners, new_listings = [], [], []

for i, (title, city, price, typ, emoji, amenities, desc, operator) in enumerate(ACTIVITIES):
    base = f"{slug(title)}-{slug(city)}"
    lid, pid, uid = f"l_{base}", f"p_{base}", f"u_{base}"
    x0, y0, lat, lng = CITY_GEO[city]
    x = x0 + ((i * 37) % 60) - 30
    y = y0 + ((i * 53) % 60) - 30
    new_users.append({"id": uid, "full_name": operator, "email": f"contact@{base}.ma",
                      "role": "partner", "preferred_lang": "fr", "preferred_currency": "MAD", "created_at": now})
    new_partners.append({"id": pid, "user_id": uid, "business_name": operator, "city": city,
                         "category": "activity", "monetization_type": "commission", "status": "approved"})
    new_listings.append({"id": lid, "partner_id": pid, "title": title, "category": "activity", "city": city,
                         "price_mad": price, "x": x, "y": y, "lat": lat, "lng": lng, "rating_avg": 0,
                         "is_active": True, "type": typ, "emoji": emoji, "amenities": amenities,
                         "description": desc, "image": f"/img/e/{lid}.jpg"})

for f in ["src/data/seed.json", "src/data/db.json"]:
    d = json.load(open(f))
    have_l = {l["id"] for l in d["listings"]}
    have_p = {p["id"] for p in d["partners"]}
    have_u = {u["id"] for u in d["users"]}
    d["users"] += [u for u in new_users if u["id"] not in have_u]
    d["partners"] += [p for p in new_partners if p["id"] not in have_p]
    d["listings"] += [l for l in new_listings if l["id"] not in have_l]
    json.dump(d, open(f, "w"), ensure_ascii=False, indent=2)
    acts = [l for l in d["listings"] if l["category"] == "activity"]
    print(f, "-> activities:", len(acts), "| total:", len(d["listings"]), "| partners:", len(d["partners"]))
print("cities:", sorted(set(l["city"] for l in new_listings)))
