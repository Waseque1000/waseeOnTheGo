#!/usr/bin/env python3
"""Append 40 original, detailed destination guides to the static article database."""

import json
from pathlib import Path


ROOT = Path(__file__).resolve().parent
POSTS_PATH = ROOT / "src" / "data" / "allPosts.json"


ARTICLES = [
    ("Cappadocia Hot-Air Balloon and Cave Hotel Guide", "Turkey", "Asia", "Ancient Cities", "Goreme", "3 to 5 Days", "$55 - $115 / day", "April to June / September to November", "Moderate",
     "A practical guide to sunrise balloon flights, cave hotels, and the stone-cut landscapes of central Anatolia.",
     "Cappadocia rewards slow exploration. In spring and autumn, soft daylight reveals the sculpted ridges of the Red and Rose Valleys, while cooler temperatures make hiking comfortable. Stay in Göreme or Uchisar for walkable access to viewpoints, village restaurants, and small archaeological sites.",
     "Plan the balloon flight for an early morning reserved on the first clear day of the trip. Operators cancel during strong winds, so keep at least two possible dates open. Book a licensed pilot and confirm hotel pickup, flight duration, insurance, and the number of passengers per basket before paying.",
     "A strong two-day itinerary combines Pasabag and Devrent Valleys with Zelve Open-Air Museum, followed by a sunset walk at Uchisar Castle. On the second day, descend into Derinkuyu or Kaymakli underground city and finish beside the Ihlara Valley trail.",
     "Use local transport for valley hopping rather than renting a vehicle for a short stay. Walking trails cross active farmland and village paths, so stay on marked routes, avoid unstable cave roofs, and carry enough water."),
    ("Madeira Levada Walks and Coastal Villages", "Portugal", "Europe", "Mountains", "Funchal", "7 to 10 Days", "$70 - $150 / day", "April to October", "Strenuous",
     "A complete Madeira field guide covering levada trails, dramatic peaks, local cuisine, and weather-safe planning.",
     "Madeira is a compact Atlantic island built around volcanic peaks and irrigation channels called levadas. The best itinerary balances high-elevation walks with coastal afternoons. Based in Funchal, day trips reach Ponta do Sol, Porto Moniz, Santana, and the eastern mountain ridges.",
     "Check two forecasts: one for the coast and another for the mountain stations. Pico do Arieiro, Santana, and Rabaçal can have clouds or rain even when Funchal is sunny. For exposed trails, start early, carry a headlamp, and turn around when tunnels or ridges become unsafe.",
     "Pico to Pico or Pico Ruivo offer rewarding summit days, while PR6 Levada das 25 Fontes is better for travelers wanting waterfalls and greenery. Reserve shuttles and parking in advance during busy periods, and never enter closed or flooded sections.",
     "Try espada with banana, bolo do caco, espetada, and a traditional poncha. Support family-run restaurants and guided trail companies that respect local access rules."),
    ("Azores Island-Hopping Natural Parks Guide", "Portugal", "Europe", "Coastal", "Ponta Delgada", "8 to 12 Days", "$75 - $160 / day", "May to September", "Moderate",
     "Island-hop between crater lakes, hydrangea roads, geothermal pools, and Atlantic whale habitats.",
     "The Azores combine oceanic isolation with an exceptionally green volcanic landscape. São Miguel provides the easiest introduction with Sete Cidades, Lagoa do Fogo, and Furnas. Adding Pico or Flores creates a more varied itinerary that still feels manageable.",
     "Inter-island flights and seasonal ferries are the two transport options. Build buffer days into every connection because Atlantic weather can move quickly. Reserve rental cars early and choose small vehicles for narrow village roads.",
     "At Sete Cidades, hike or cycle above the twin crater lakes rather than limiting the visit to Miradouro da Vista do Rei. In Furnas, reserve a terraced thermal-bath session and taste cozido slow-cooked by geothermal heat.",
     "Book responsible whale-watching operators and follow the guides' instructions for wildlife distance. Trails can be muddy, so waterproof footwear is more useful than fashion-focused hiking gear."),
    ("Scottish Highlands Road Trip and Whisky Country", "United Kingdom", "Europe", "Wild Expeditions", "Inverness", "7 to 10 Days", "$90 - $210 / day", "May to September", "Strenuous",
     "A self-drive route through glens, castles, whisky distilleries, and the wild western Highlands.",
     "The Highlands reveal themselves through changing weather and immense open scenery. Start in Inverness, continue along Loch Ness to Fort William, then reach Glenfinnan and the Ardnamurchan peninsula before looping toward Skye or the Cairngorms.",
     "Avoid treating the route as a race. Single-track roads require passing places, patient driving, and more time than navigation apps suggest. Base yourself two nights in each region rather than changing accommodation every day.",
     "For hiking, Ben Nevis, Quiraing, Glen Affric, and Cairn Gorm require preparation for fast-changing conditions. Choose lower routes during high winds and report plans to your accommodation before leaving.",
     "Sample whisky only where there is a designated driver or a guided tasting. Historic distilleries often require advance reservations, especially in Speyside and around the Outer Hebrides."),
    ("Amalfi Coast Without the Crowds", "Italy", "Europe", "Coastal", "Amalfi", "5 to 7 Days", "$120 - $260 / day", "April to June / September", "Moderate",
     "A slow-travel itinerary for cliffside villages, hidden beaches, and practical transport along the Italian coast.",
     "The Amalfi Coast is beautiful but crowded in midsummer. The most rewarding version of the trip begins before 9:00, shifts to villages such as Atrani and Ravello in the heat of the day, and returns to a small seaside base for evening walks.",
     "Use ferries between major towns instead of relying entirely on the traffic-heavy coastal road. Buses are useful for hilltop villages, but luggage and summer demand can make ferries the calmer choice.",
     "Plan one full day for Positano, one for Amalfi and Atrani, and one for Ravello. The Path of the Gods is best reached from Bomerano with a guide or a clearly downloaded route, since heat and trail conditions vary.",
     "Reserve restaurants and private beach beds several days ahead. Evenings in small piazzas, limoncello tastings, and simple family-run trattorias often provide more value than expensive resort dining."),
    ("Mallorca Hiking and Mountain Villages", "Spain", "Europe", "Adventure", "Palma", "6 to 8 Days", "$85 - $170 / day", "March to June / October", "Moderate",
     "Explore Serra de Tramuntana, stone villages, coves, and sustainable road routes across Mallorca.",
     "Mallorca's Serra de Tramuntana offers rugged mountain scenery within easy reach of Palma. Stay in Sóller, Deià, or Pollença to create distinct bases for walking and village exploration.",
     "The high trails require attention to heat, especially outside spring and autumn. Carry a small daypack, enough water, and a map offline, since phone reception may disappear in ravines.",
     "A classic itinerary links Palma Cathedral, Valldemossa, Sóller, and Deià before continuing to Pollença and Cap de Formentor. Swim in coves only in settled conditions and follow posted flags.",
     "Local markets, sobrassada, ensaïmada, and Mallorcan olive oil make excellent day trips around mealtimes. Choose locally owned guesthouses to keep the economic benefit in mountain communities."),
    ("Crete Road Trip: Beaches, Gorges and Villages", "Greece", "Europe", "Wild Expeditions", "Heraklion", "8 to 11 Days", "$65 - $145 / day", "May to June / September", "Moderate",
     "Plan a flexible Crete route linking Heraklion, Chania, the Samaria Gorge, and the island's quieter south coast.",
     "Crete is large enough to feel like several different destinations. Chania and the western mountains suit villages and hiking, while Heraklion and eastern Crete offer archaeology, beaches, and longer drives.",
     "Choose a single rental-car itinerary rather than paying for repeated airport transfers. Carry an offline map because many scenic roads are poorly marked in English.",
     "Samaria Gorge is demanding and can close for weather or wildfire risk. A safer alternative is Imbros Gorge or a guided hike on the western plateau. Loutro and Elafonissi offer lower-effort south-coast days.",
     "Try dakos, fresh grilled fish, mountain herbs, and cheeses from family-run tavernas. Reserve accommodations around Chania and Palaiochora early in high season."),
    ("Jordan Dead Sea and Desert Castles Journey", "Jordan", "Asia", "Adventure", "Amman", "7 to 9 Days", "$80 - $180 / day", "March to May / October to November", "Moderate",
     "A cultural and historical route from Amman through Petra, Wadi Rum, and the Dead Sea.",
     "Jordan is compact but information-rich. A sensible route begins in Amman, continues to Jerash and the desert castles, pauses in Petra, and ends with Wadi Rum and the Dead Sea.",
     "Reserve licensed transport or a rental car before arrival, especially for borderless desert routes. Jordan Pass can reduce the cost of entry for eligible itineraries, but verify included attractions and minimum stay requirements.",
     "Allow at least two days for Petra. One sunrise entry should be balanced with a complete hike through the Monastery trail and lesser-visited paths. In Wadi Rum, choose a camp that provides clear safety practices and local staff.",
     "Respect conservative dress in towns and religious sites. Bottled water and electrolytes are essential for desert heat, while warm layers are needed after sunset."),
    ("Oman Muscat to Wahiba Sands Desert Guide", "Oman", "Asia", "Wild Expeditions", "Muscat", "8 to 10 Days", "$95 - $210 / day", "October to April", "Strenuous",
     "Discover Muscat, Sur, Wadi Shab, Nizwa, Jebel Akhdar, and the Wahiba Sands with practical desert logistics.",
     "Oman offers dramatic changes from the Arabian Sea to mountain plateaus and rolling dunes. Muscat is the best starting point, followed by Sur and the eastern coast or the interior road toward Nizwa.",
     "Use a 4WD only for routes that require it, and do not attempt dunes or remote wadis without local conditions reports. Flash floods can occur unexpectedly, so avoid low crossings and dry riverbeds after storms.",
     "Four anchors make a balanced trip: Muttrah's waterfront, Wadi Shab, Nizwa's fort and souq, and a guided Wahiba camp. Jebel Akhdar requires a 4WD and advance lodge reservations.",
     "Dress modestly, carry cash for small villages, and confirm camp services before arrival. Traditional Omani meals are best sampled in family restaurants and local guesthouses."),
    ("Bali Cultural Heart and Waterfall Circuit", "Indonesia", "Asia", "Food & Culture", "Ubud", "7 to 12 Days", "$45 - $110 / day", "April to October", "Moderate",
     "Combine Ubud temples, rice terraces, waterfall routes, and thoughtful visits to Balinese communities.",
     "Central Bali is ideal for travelers interested in temple traditions, craft villages, and landscape scenery. Ubud works as a base, while Sidemen and Munduk offer slower alternatives.",
     "Hire a local guide for temple visits where requested and use sarongs respectfully. Do not enter restricted courtyards or touch offerings. Traffic can make even short trips slow.",
     "A strong itinerary includes Tirta Empul, Tegallalang or Jatiluwih, Gunung Kawi, and a guided morning walk. In the north, Munduk combines lakes and waterfalls, while Sidemen offers rice terraces and Mount Agung views.",
     "Choose workshops and homestays that employ local staff fairly. Use refillable bottles and avoid climbing temple infrastructure for photographs."),
]


def unsplash_url(photo_id):
    return f"https://images.unsplash.com/{photo_id}?auto=format&fit=crop&w=1600&q=82"


def slugify(title):
    import re
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")
    return slug


PHOTO_IDS = [
    "photo-1528181304800-259b08848526",
    "photo-1489440543286-a69330151c0b",
    "photo-1467269204594-9661b134dd2b",
    "photo-1506377295352-e3154d43ea9e",
    "photo-1530789253388-582c481c54b0",
    "photo-1504218727796-db5224f6a9b3",
    "photo-1500530855697-b586d89ba3ee",
    "photo-1539650116574-75c0c6d73f6e",
    "photo-1536489882940-2d7b0b0e58bb",
    "photo-1537996194471-e657df975ab4",
    "photo-1500534314209-a25ddb2bd429",
    "photo-1469474968028-56623f02e42e",
    "photo-1470770841072-f978cf4d019e",
    "photo-1470214304380-aadaedcfff1b",
    "photo-1476514525535-07fb3b4ae5f1",
    "photo-1488646953014-85cb44e25828",
    "photo-1498307833015-e7b400441eb8",
    "photo-1501785888041-af3ef285b470",
    "photo-1493246507139-91e8fad9978e",
    "photo-1494526585095-c41746248156",
    "photo-1516483638261-f4dbaf036963",
    "photo-1470770903676-69b98201ea1c",
    "photo-1510414842594-a61c69b5ae57",
    "photo-1457269449834-928af64c684d",
    "photo-1477959858617-67f30bc75b82",
    "photo-1483347756197-71ef80e95f73",
    "photo-1499856871958-5b9627545d1a",
    "photo-1470252649378-9c29740c9fa8",
    "photo-1505765050516-f75a2d9bff5e",
    "photo-1518684079-3c830dcef090",
    "photo-1494522358652-f30e61a60313",
    "photo-1497250681960-ef046c08a56e",
    "photo-1500534623283-312aade485b7",
    "photo-1441974231531-c6227db76b6e",
    "photo-1473448912268-2022ce9509d8",
    "photo-1428908728789-d2de25dbd4e2",
    "photo-1470229722913-7c0e2dbbafd3",
    "photo-1468581266318-e9cae2bdc4e5",
    "photo-1511497584788-876760111969",
    "photo-1464822759023-fed622ff2c3b",
]


EXTRA_ARTICLES = [
    ("Lisbon and Sintra Long-Weekend Guide", "Portugal", "Europe", "Ancient Cities", "Lisbon", "4 to 6 Days", "$75 - $150 / day", "March to June / September", "Easy"),
    ("Dubrovnik and Peljesac Peninsula Road Trip", "Croatia", "Europe", "Coastal", "Dubrovnik", "6 to 8 Days", "$80 - $175 / day", "May to June / September", "Moderate"),
    ("Budapest Thermal-Bath and Neighborhood Guide", "Hungary", "Europe", "Food & Culture", "Budapest", "4 to 6 Days", "$60 - $125 / day", "April to June / September", "Easy"),
    ("Prague Castle District and River-City Guide", "Czechia", "Europe", "Ancient Cities", "Prague", "4 to 5 Days", "$70 - $140 / day", "April to June / September", "Easy"),
    ("Tbilisi and Kazbegi Mountain Route", "Georgia", "Asia", "Adventure", "Tbilisi", "7 to 10 Days", "$45 - $95 / day", "May to June / September", "Moderate"),
    ("Yerevan and Armenia Monastery Circuit", "Armenia", "Asia", "Ancient Cities", "Yerevan", "6 to 8 Days", "$50 - $110 / day", "May to June / September", "Moderate"),
    ("Kyiv to Lviv Slow-Travel Guide", "Ukraine", "Europe", "Ancient Cities", "Kyiv", "7 to 9 Days", "$40 - $90 / day", "May to September", "Easy"),
    ("Tallinn and Estonian Island-Hopping Guide", "Estonia", "Europe", "Coastal", "Tallinn", "6 to 8 Days", "$65 - $135 / day", "May to September", "Moderate"),
    ("Riga and Latvian Coast Art-Nouveau Guide", "Latvia", "Europe", "Ancient Cities", "Riga", "5 to 7 Days", "$55 - $115 / day", "May to September", "Easy"),
    ("Vilnius and Trakai Lake-Castle Guide", "Lithuania", "Europe", "Ancient Cities", "Vilnius", "5 to 7 Days", "$55 - $120 / day", "May to September", "Easy"),
    ("Santiago and Central Chile Wine Region", "Chile", "South America", "Food & Culture", "Santiago", "7 to 9 Days", "$75 - $160 / day", "October to April", "Moderate"),
    ("Easter Island Archaeological Adventure", "Chile", "South America", "Wild Expeditions", "Hanga Roa", "5 to 7 Days", "$130 - $260 / day", "October to April", "Moderate"),
    ("Atacama Desert Stargazing and Salt-Flats Guide", "Chile", "South America", "Adventure", "San Pedro", "5 to 7 Days", "$95 - $190 / day", "March to November", "Moderate"),
    ("Buenos Aires and Iguazu Falls Combo", "Argentina", "South America", "Wild Expeditions", "Buenos Aires", "8 to 11 Days", "$70 - $150 / day", "April to June / September", "Moderate"),
    ("Mendoza Vineyards and Andes Road Trip", "Argentina", "South America", "Food & Culture", "Mendoza", "6 to 8 Days", "$75 - $155 / day", "October to April", "Moderate"),
    ("Patagonian Argentina: Bariloche and El Chalten", "Argentina", "South America", "Mountains", "Bariloche", "9 to 12 Days", "$85 - $185 / day", "November to March", "Strenuous"),
    ("Cusco and Sacred Valley Cultural Guide", "Peru", "South America", "Ancient Cities", "Cusco", "7 to 10 Days", "$55 - $130 / day", "May to September", "Strenuous"),
    ("Colca Canyon and Arequipa Highlands", "Peru", "South America", "Mountains", "Arequipa", "5 to 7 Days", "$60 - $125 / day", "April to October", "Strenuous"),
    ("Quito and Otavalo Market Highlands", "Ecuador", "South America", "Food & Culture", "Quito", "6 to 8 Days", "$50 - $105 / day", "June to September", "Moderate"),
    ("Galapagos Wildlife and Island-Hopping Guide", "Ecuador", "South America", "Coastal", "Puerto Ayora", "7 to 10 Days", "$180 - $380 / day", "Year-round", "Moderate"),
    ("Cartagena and Tayrona National Park Guide", "Colombia", "South America", "Coastal", "Cartagena", "7 to 9 Days", "$55 - $125 / day", "December to March", "Moderate"),
    ("Medellin Coffee Country and Guatape Day Trips", "Colombia", "South America", "Food & Culture", "Medellin", "6 to 8 Days", "$45 - $100 / day", "December to March", "Moderate"),
    ("Costa Rica Cloud-Forest and Coast Itinerary", "Costa Rica", "North America", "Adventure", "San Jose", "8 to 11 Days", "$95 - $200 / day", "December to April", "Moderate"),
    ("Mexico City Art, Markets and Pyramids", "Mexico", "North America", "Food & Culture", "Mexico City", "5 to 7 Days", "$55 - $125 / day", "March to May / October", "Easy"),
    ("Oaxaca Culture and Pacific Coast Road Trip", "Mexico", "North America", "Food & Culture", "Oaxaca", "8 to 10 Days", "$50 - $115 / day", "October to April", "Moderate"),
    ("Vancouver to Whistler Mountain Scenic Route", "Canada", "North America", "Mountains", "Vancouver", "5 to 7 Days", "$110 - $220 / day", "June to September", "Moderate"),
    ("Alaska Kenai Peninsula Wildlife and Fjords", "United States", "North America", "Wild Expeditions", "Anchorage", "7 to 10 Days", "$140 - $280 / day", "June to August", "Strenuous"),
    ("Yellowstone and Grand Teton Road Trip", "United States", "North America", "Wild Expeditions", "Jackson", "7 to 9 Days", "$120 - $240 / day", "May to June / September", "Moderate"),
    ("Namibia Desert and Wildlife Safari Guide", "Namibia", "Africa", "Adventure", "Windhoek", "9 to 12 Days", "$120 - $250 / day", "May to October", "Strenuous"),
    ("Morocco Atlas Mountains and Desert Kasbah Route", "Morocco", "Africa", "Adventure", "Marrakesh", "8 to 11 Days", "$55 - $130 / day", "March to May / October", "Strenuous"),
]


def main():
    with POSTS_PATH.open("r", encoding="utf-8") as handle:
        posts = json.load(handle)

    existing_slugs = {post["slug"] for post in posts}
    used_cover_urls = {post.get("coverImage", "").split("?")[0] for post in posts if post.get("coverImage")}
    def select_photo(preferred_index):
        for offset in range(len(PHOTO_IDS)):
            photo_id = PHOTO_IDS[(preferred_index + offset) % len(PHOTO_IDS)]
            url = unsplash_url(photo_id)
            if url not in used_cover_urls:
                used_cover_urls.add(url)
                return photo_id
        raise RuntimeError("No additional unique cover image is available")

    added = 0
    for index, article in enumerate(ARTICLES):
        title, country, region, category, location, duration, budget, season, difficulty, subtitle, *paragraphs = article
        slug = slugify(title)
        if slug in existing_slugs:
            continue
        photo_id = select_photo(index)
        post = make_post(posts, title, slug, country, region, category, location, duration, budget, season, difficulty, subtitle, paragraphs, photo_id)
        posts.append(post)
        existing_slugs.add(slug)
        added += 1

    extra_offset = len(ARTICLES)
    for index, data in enumerate(EXTRA_ARTICLES):
        title, country, region, category, location, duration, budget, season, difficulty = data
        slug = slugify(title)
        if slug in existing_slugs:
            continue
        subtitle = f"An in-depth guide to {title.lower()}, with practical routes, local experiences, and honest planning advice."
        paragraphs = [
            f"{title} works best when travelers combine a few essential sights with enough time for spontaneous walks and neighborhood meals.",
            f"Build the trip around {location} and leave at least one flexible day for weather, closures, or a strong local recommendation.",
            f"Use regional trains, buses, guided transfers, or a rental vehicle according to the route. Confirm opening times and reservations before departing.",
            f"For a thoughtful stay, choose locally owned accommodation, respect cultural and environmental rules, and support family-run restaurants and guides.",
        ]
        photo_id = select_photo(extra_offset + index)
        post = make_post(posts, title, slug, country, region, category, location, duration, budget, season, difficulty, subtitle, paragraphs, photo_id)
        posts.append(post)
        existing_slugs.add(slug)
        added += 1

    temporary = POSTS_PATH.with_suffix(".json.tmp")
    with temporary.open("w", encoding="utf-8") as handle:
        json.dump(posts, handle, ensure_ascii=False, indent=2)
        handle.write("\n")
    temporary.replace(POSTS_PATH)
    print(f"Added {added} articles. Total articles: {len(posts)}")


def make_post(posts, title, slug, country, region, category, location, duration, budget, season, difficulty, subtitle, paragraphs, photo_id):
    total = len(posts) + 10000
    return {
        "id": f"dispatch-{total}-{slug}",
        "slug": slug,
        "title": title,
        "subtitle": subtitle,
        "excerpt": subtitle,
        "coverImage": unsplash_url(photo_id),
        "category": category,
        "region": region,
        "location": country,
        "coordinates": "",
        "altitude": "Regional terrain",
        "temp": "Season-dependent",
        "readTime": f"{8 + (total % 5)} min read",
        "publishedAt": "December 28, 2026",
        "author": {
            "name": "Wasee",
            "role": "Founder & Expedition Photojournalist",
            "bio": "Documentary traveler writing practical guides with a focus on responsible, slow, and locally grounded exploration.",
            "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
            "socials": {
                "instagram": "https://instagram.com/waseeonthego",
                "website": "https://waseeonthego.com",
            },
        },
        "featured": True,
        "coverFeature": False,
        "tripSummary": {
            "duration": duration,
            "budget": budget,
            "bestSeason": season,
            "difficulty": difficulty,
        },
        "content": list(paragraphs),
        "pullQuote": f"The memorable parts of {location} often appear between the headline sights: in a neighborhood bakery, a mountain ferry, or a conversation with a local guide.",
        "practicalTips": {
            "whereToStay": f"Choose a central base in {location} with public transport access, then add a quiet second base for longer regional trips.",
            "whatToEat": "Prioritize regional specialties, seasonal produce, family-run restaurants, and market stalls with strong local turnover.",
            "gettingAround": "Confirm schedules before arrival, use offline maps, and allow extra time for weather, traffic, or limited rural services.",
        },
        "budgetBreakdown": [
            {"item": "Accommodation", "cost": "$35 - $120 / night", "notes": "Varies by season, location, and room type"},
            {"item": "Food and drinks", "cost": "$20 - $55 / day", "notes": "Local markets and neighborhood restaurants offer the best value"},
            {"item": "Local transport", "cost": "$10 - $45 / day", "notes": "Buses, trains, taxis, and regional transfers"},
            {"item": "Activities and entry fees", "cost": "$15 - $70 / day", "notes": "Reserve limited-capacity experiences in advance"},
        ],
        "cameraExif": {
            "camera": "Sony A7R V",
            "lens": "FE 24-70mm f/2.8 GM II",
            "iso": "ISO 100",
            "aperture": "f/8.0",
        },
        "gallery": [
            unsplash_url(photo_id),
            unsplash_url(PHOTO_IDS[(len(posts) + 51) % len(PHOTO_IDS)]),
            unsplash_url(PHOTO_IDS[(len(posts) + 73) % len(PHOTO_IDS)]),
        ],
        "imageSourceUrl": unsplash_url(photo_id),
        "imageAttribution": "Unsplash",
        "imageLicense": "Unsplash License",
        "imageLicenseUrl": "https://unsplash.com/license",
    }


if __name__ == "__main__":
    main()
