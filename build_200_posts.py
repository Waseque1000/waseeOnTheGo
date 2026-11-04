import json

NEW_COUNTRIES_META = {
    "Japan": {
        "region": "Asia",
        "category": "Ancient Cities",
        "coordinates": "35.6762° N, 139.6503° E",
        "currency": "Japanese Yen (JPY)",
        "budgetRange": "$85 - $175 / day",
        "bestSeason": "March to May / October to November",
        "capital": "Tokyo",
        "highlights": ["Kyoto Kitayama bamboo groves and moss temples", "Mount Fuji Five Lakes sunrise reflection", "Tokyo Shinjuku and Asakusa Senso-ji temple", "Nara peaceful sacred deer park", "Miyajima floating torii gate at high tide in Hiroshima"],
        "food": ["Tonkotsu and Shoyu ramen noodles", "Authentic Nigiri sushi from Tsukiji / Toyosu", "Wagyu beef sukiyaki and teppanyaki", "Okonomiyaki savory cabbage pancake", "Matcha green tea and seasonal wagashi confections"],
        "stays": ["Traditional Kyoto machiya wooden townhouse", "Modern boutique design hotel in Shibuya", "Hot spring Ryokan with onsen in Hakone", "Historic merchant house guesthouse in Takayama"]
    },
    "South Korea": {
        "region": "Asia",
        "category": "Food & Culture",
        "coordinates": "37.5665° N, 126.9780° E",
        "currency": "South Korean Won (KRW)",
        "budgetRange": "$70 - $140 / day",
        "bestSeason": "April to June / September to November",
        "capital": "Seoul",
        "highlights": ["Gyeongbokgung Palace royal changing of the guard in Seoul", "Bukchon Hanok traditional wooden village", "Jeju Island volcanic Hallasan peak and coastal lava tubes", "Busan Gamcheon Culture Village and Haeundae beach", "Gyeongju ancient Silla kingdom burial mounds"],
        "food": ["Korean BBQ Samgyeopsal grilled pork belly with ssamjang", "Bibimbap warm mixed rice bowl in hot stone pot", "Crispy Korean Fried Chicken with sweet garlic glaze", "Kimchi Jjigae comforting fermented stew", "Tteokbokki spicy rice cakes from street food carts"],
        "stays": ["Hanok traditional courtyard stay in Bukchon", "Boutique design hotel in Hongdae or Gangnam", "Oceanfront hotel along Haeundae beach in Busan", "Jeju seaside stone cottage"]
    },
    "Thailand": {
        "region": "Asia",
        "category": "Coastal",
        "coordinates": "13.7563° N, 100.5018° E",
        "currency": "Thai Baht (THB)",
        "budgetRange": "$35 - $80 / day",
        "bestSeason": "November to February",
        "capital": "Bangkok",
        "highlights": ["Grand Palace and Wat Pho reclining Buddha in Bangkok", "Chiang Mai historic walled city and mountain temples", "Railay Beach dramatic limestone karst cliffs and lagoons", "Ayutthaya UNESCO ancient kingdom ruins by bicycle", "Khao Sok National Park emerald lake and floating raft houses"],
        "food": ["Pad Thai stir-fried rice noodles with prawns and crushed peanuts", "Tom Yum Goong spicy and sour lemongrass shrimp soup", "Green Curry (Gaeng Keow Wan) with tender chicken and Thai basil", "Mango Sticky Rice with sweet warm coconut cream", "Som Tum freshly pounded green papaya salad"],
        "stays": ["Riverside boutique hotel along Chao Phraya in Bangkok", "Lanna wooden teak resort in Chiang Mai old town", "Railay cliffside beachfront resort", "Floating bamboo lake bungalow in Khao Sok"]
    },
    "Vietnam": {
        "region": "Asia",
        "category": "Food & Culture",
        "coordinates": "14.0583° N, 108.2772° E",
        "currency": "Vietnamese Dong (VND)",
        "budgetRange": "$30 - $70 / day",
        "bestSeason": "February to April / August to October",
        "capital": "Hanoi",
        "highlights": ["Ha Long Bay and Lan Ha Bay emerald water karst cruises", "Hoi An Ancient Town lantern-lit pedestrian streets", "Ha Giang Loop breathtaking mountain pass motorbike expedition", "Hanoi Old Quarter 36 guild streets and train street cafes", "Phong Nha-Ke Bang colossal limestone river cave systems"],
        "food": ["Pho Bo aromatic 12-hour simmered beef noodle soup", "Banh Mi crispy French baguette with pate, pork & pickled daikon", "Bun Cha charcoal-grilled pork patties with rice noodles & herbs", "Egg Coffee (Ca Phe Trung) creamy whipped yolk espresso", "Fresh rice paper spring rolls (Goi Cuon) with peanut dip"],
        "stays": ["Hoi An riverside courtyard boutique hotel", "French colonial heritage hotel in Hanoi French Quarter", "Overnight traditional wooden junk cruise in Bai Tu Long Bay", "Homestay in Sa Pa overlooking cascading rice terraces"]
    },
    "New Zealand": {
        "region": "Oceania",
        "category": "Wild Expeditions",
        "coordinates": "-40.9006° S, 174.8860° E",
        "currency": "New Zealand Dollar (NZD)",
        "budgetRange": "$95 - $220 / day",
        "bestSeason": "December to March for summer / June to August for skiing",
        "capital": "Wellington",
        "highlights": ["Milford Sound sheer glacier-carved fjord waterfalls", "Queenstown adventure capital and Lake Wakatipu peaks", "Mount Cook (Aoraki) Hooker Valley alpine trail", "Rotorua geothermal bubbling mud pools and Maori culture", "Tongariro Alpine Crossing dramatic volcanic terrain"],
        "food": ["New Zealand green-lipped mussels steamed in garlic white wine", "Slow-cooked Canterbury roast lamb with rosemary", "Hangi traditional Maori earth-oven feast", "Fresh fish and chips along coastal coves", "Pavlova meringue dessert topped with fresh kiwi fruit and cream"],
        "stays": ["Lakeside alpine lodge in Queenstown", "Campervan freedom camping beneath Dark Sky reserves", "Vineyard luxury cottage in Marlborough wine region", "Wanaka mountain-view chalet"]
    },
    "Australia": {
        "region": "Oceania",
        "category": "Coastal",
        "coordinates": "-25.2744° S, 133.7751° E",
        "currency": "Australian Dollar (AUD)",
        "budgetRange": "$100 - $230 / day",
        "bestSeason": "September to November / March to May",
        "capital": "Canberra",
        "highlights": ["Sydney Opera House, Harbour Bridge & Bondi to Coogee coastal walk", "Great Barrier Reef vibrant coral gardens and marine life", "Melbourne laneway street art, world-class coffee & hidden bars", "Uluru sacred sandstone monolith in the Red Centre at dusk", "Great Ocean Road Twelve Apostles limestone ocean stacks"],
        "food": ["Australian flat white espresso coffee", "Barramundi crispy pan-seared wild fish", "Meat pie with rich beef gravy and tomato sauce", "Avocado toast with local feta, dukkah & poached eggs", "Lamington sponge cake coated in chocolate and shredded coconut"],
        "stays": ["Bondi Beach coastal apartment in Sydney", "Fitzroy or CBD laneway boutique hotel in Melbourne", "Tropical eco-resort overlooking the Daintree rainforest", "Desert luxury glamping tent facing Uluru"]
    },
    "Italy": {
        "region": "Europe",
        "category": "Ancient Cities",
        "coordinates": "41.8719° N, 12.5674° E",
        "currency": "Euro (EUR)",
        "budgetRange": "$85 - $175 / day",
        "bestSeason": "April to June / September to October",
        "capital": "Rome",
        "highlights": ["Colosseum and Roman Forum ancient imperial monuments", "Florence Duomo, Uffizi Gallery and Renaissance masters", "Venice romantic gondolas along the Grand Canal", "Amalfi Coast and Cinque Terre dramatic cliffside pastel villages", "Tuscany rolling cypress hills and Chianti vineyards"],
        "food": ["Authentic Carbonara with guanciale, pecorino & egg yolk in Rome", "Neapolitan wood-fired pizza with San Marzano tomatoes & buffalo mozzarella", "Bistecca alla Fiorentina thick grilled T-bone steak", "Creamy artisanal gelato (pistacchio, nocciola)", "Aperol Spritz accompanied by Venetian cicchetti tapas"],
        "stays": ["Rome historic palazzo hotel near Piazza Navona", "Florence Renaissance apartment with Duomo terrace", "Tuscan stone agriturismo farm estate", "Venice canal-facing boutique hotel in Dorsoduro"]
    },
    "Spain": {
        "region": "Europe",
        "category": "Food & Culture",
        "coordinates": "40.4637° N, -3.7492° W",
        "currency": "Euro (EUR)",
        "budgetRange": "$70 - $145 / day",
        "bestSeason": "April to June / September to October",
        "capital": "Madrid",
        "highlights": ["Sagrada Familia and Gaudi architecture in Barcelona", "Alhambra Moorish palace and Generalife gardens in Granada", "Seville Alcazar, Plaza de Espana and authentic flamenco shows", "Madrid Prado Museum and bustling Gran Via tapas streets", "San Sebastian world-renowned pintxos bars and La Concha bay"],
        "food": ["Traditional Valencian Paella with saffron, rabbit & rosemary", "Jamon Iberico de Bellota acorn-fed cured ham", "Tapas & Pintxos: Gambas al Ajillo, Tortilla de Patatas, Patatas Bravas", "Churros con Chocolate thick dipping sauce", "Rioja and Ribera del Duero aged red wines"],
        "stays": ["Barcelona Gothic Quarter restored 19th-century hotel", "Seville Santa Cruz neighborhood courtyard mansion", "Madrid Salamanca district stylish boutique flat", "San Sebastian beachfront apartment overlooking La Concha"]
    },
    "France": {
        "region": "Europe",
        "category": "Ancient Cities",
        "coordinates": "46.2276° N, 2.2137° E",
        "currency": "Euro (EUR)",
        "budgetRange": "$90 - $190 / day",
        "bestSeason": "April to June / September to October",
        "capital": "Paris",
        "highlights": ["Eiffel Tower, Louvre Museum & Montmartre in Paris", "French Riviera (Cote d'Azur) glamour from Nice to Cannes", "Loire Valley fairytale Renaissance royal chateaux", "Provence lavender fields and hilltop Luberon stone villages", "Mont Saint-Michel dramatic tidal island abbey in Normandy"],
        "food": ["Freshly baked butter Croissant and warm Baguette", "Beef Bourguignon slow-braised in red Burgundy wine", "Confit de Canard crispy duck leg with roasted garlic potatoes", "Artisan cheese board: Comte, Brie de Meaux, Roquefort", "Bordeaux, Champagne and Rhone Valley grand cru wines"],
        "stays": ["Paris Marais or Saint-Germain-des-Pres historic apartment", "Provence converted 18th-century stone bastide", "Nice Promenade des Anglais seafront hotel", "Loire Valley vineyard chateau hotel"]
    },
    "United Kingdom": {
        "region": "Europe",
        "category": "Ancient Cities",
        "coordinates": "55.3781° N, -3.4360° W",
        "currency": "British Pound (GBP)",
        "budgetRange": "$95 - $200 / day",
        "bestSeason": "May to September",
        "capital": "London",
        "highlights": ["London Tower Bridge, British Museum & Westminster Abbey", "Edinburgh Castle and the historic cobbled Royal Mile", "Scottish Highlands Isle of Skye and Glencoe mountain glen", "Cotswolds quintessential honey-stone thatched roof villages", "Cornwall rugged coastal paths and secret sandy coves"],
        "food": ["Crispy golden Fish and Chips with crushed mushy peas & tartar", "Traditional Sunday Roast with Yorkshire pudding and rich gravy", "Full English Breakfast with Cumberland sausage, eggs & baked beans", "Afternoon Tea with clotted cream, strawberry jam & warm scones", "Scottish Haggis with neeps and tatties"],
        "stays": ["London Covent Garden or Kensington boutique townhouse", "Edinburgh New Town Georgian flat with castle view", "Cotswolds 16th-century thatched coaching inn", "Isle of Skye remote loch-side cottage"]
    }
}

TEMPLATE_TYPES = [
    ("iti7", "{country} 7-Day Itinerary", "A complete day-by-day 7-day travel itinerary across {country} covering essential landmarks, hidden routes, and local transit."),
    ("iti10", "{country} 10-Day Itinerary", "An immersive 10-day slow travel itinerary through {country} exploring both vibrant cities and peaceful natural wilderness."),
    ("bud", "{country} Budget Travel Guide", "How to travel {country} on a budget: daily expense benchmarks, money-saving tips, and free cultural experiences."),
    ("stay", "Where to Stay in {country}", "Curated neighborhood guide and best accommodation options in {country} from boutique stays to local guesthouses."),
    ("budstay", "Budget Stays in {country}", "Top affordable hostels, guesthouses, and scenic budget lodgings across {country} without sacrificing comfort."),
    ("todo", "Top Things to Do in {country}", "Essential experiences, iconic historical monuments, and unmissable activities for travelers visiting {country}."),
    ("free", "Free Things to Do in {country}", "The best free cultural sights, parks, panoramic viewpoints, and historic walking tours across {country}."),
    ("food", "{country} Food & Culinary Guide", "A traveler's guide to authentic regional cuisine, must-eat street foods, traditional recipes, and local dining etiquette in {country}."),
    ("time", "Best Time to Visit {country}", "Seasonal weather breakdown, peak tourist months, festival calendar, and shoulder season advantages for visiting {country}."),
    ("transit", "{country} by Train & Public Transit", "Mastering trains, buses, and scenic transit routes in {country}: passes, booking tips, and navigating between regions."),
    ("day", "Best Day Trips in {country}", "Unforgettable day trip excursions from major hubs in {country} to scenic villages, castles, and natural parks."),
    ("gems", "Hidden Gems in {country}", "Secret towns, off-the-beaten-path trails, and lesser-known historical treasures across {country} away from the crowds."),
    ("safety", "Solo Female Travel in {country}", "Practical safety tips, cultural norms, navigation advice, and confidence-building insights for solo female travelers in {country}."),
    ("road", "{country} Road Trip Guide", "Scenic driving routes, car rental tips, road conditions, and panoramic highway stops throughout {country}."),
    ("hood", "Neighborhood Guide for {country}", "An insider's walk through the coolest, most atmospheric, and historic neighborhoods across {country}."),
    ("first", "{country} Travel Guide for First-Timers", "Everything first-time visitors must know before landing in {country}: visas, currency, customs, and travel logistics."),
    ("vs", "{country} Travel Highlights vs. Hidden Spots", "A head-to-head comparison between famous tourist hotspots and tranquil alternative destinations in {country}."),
    ("pack", "{country} Packing List Essentials", "A seasonal packing checklist for traveling through {country}: clothing, footwear, gear, and travel essentials."),
    ("season", "{country} Seasonal Festivals & Weather", "A comprehensive guide to {country}'s seasonal festivals, cultural holidays, and weather patterns throughout the year."),
    ("nature", "{country} National Parks & Nature Guide", "Spectacular hiking trails, nature reserves, coastlines, and mountains for outdoor adventure travelers in {country}.")
]

print(f"Loaded {len(NEW_COUNTRIES_META)} countries x {len(TEMPLATE_TYPES)} templates = {len(NEW_COUNTRIES_META) * len(TEMPLATE_TYPES)} posts!")

