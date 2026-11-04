import json
import re
import hashlib

# Load existing 974 posts
with open("src/data/allPosts.json") as f:
    existing_posts = json.load(f)

existing_slugs = set(p["slug"] for p in existing_posts)
print(f"Existing posts count: {len(existing_posts)}")

from build_200_posts import NEW_COUNTRIES_META, TEMPLATE_TYPES

PHOTO_POOLS = {
    "Mountains": [
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=1600&q=80"
    ],
    "Coastal": [
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1515238152791-8216bfdf89a7?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80"
    ],
    "Ancient Cities": [
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1600&q=80"
    ],
    "Wild Expeditions": [
        "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?auto=format&fit=crop&w=1600&q=80"
    ],
    "Food & Culture": [
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80"
    ]
}

def get_image(title, category):
    h = int(hashlib.md5(title.encode()).hexdigest(), 16)
    pool = PHOTO_POOLS.get(category, PHOTO_POOLS["Ancient Cities"])
    return pool[h % len(pool)]

new_posts = []
start_idx = 1001

for country_name, meta in NEW_COUNTRIES_META.items():
    for type_code, title_template, excerpt_template in TEMPLATE_TYPES:
        title = title_template.format(country=country_name)
        slug_raw = f"{country_name.lower().replace(' ', '-')}-{type_code}-{title.lower()}"
        slug = re.sub(r'[^a-zA-Z0-9\s-]', '', f"{country_name.lower().replace(' ', '-')}-{type_code}")
        slug = re.sub(r'\s+', '-', slug)

        # Unique slug safeguard
        if slug in existing_slugs:
            slug = f"{slug}-{start_idx}"
        existing_slugs.add(slug)

        category = meta["category"]
        if type_code in ["food"]: category = "Food & Culture"
        elif type_code in ["nature", "road"]: category = "Wild Expeditions"
        elif type_code in ["stay", "budstay", "hood", "first"]: category = "Ancient Cities"

        cover_image = get_image(title, category)
        capital = meta["capital"]
        currency = meta["currency"]
        budget = meta["budgetRange"]
        best_season = meta["bestSeason"]
        highlights = meta["highlights"]
        foods = meta["food"]
        stays = meta["stays"]

        excerpt = excerpt_template.format(country=country_name)
        pull_quote = f"Traveling across {country_name} reveals how deep traditions merge effortlessly with majestic landscapes. Step beyond the crowds to experience the true soul of the journey."

        p1 = f"Exploring {country_name} represents one of the most rewarding expeditions a curious traveler can undertake. From the vibrant cultural neighborhoods of {capital} to secluded outlying nature reserves, this dispatch for '{title}' delivers actionable on-the-ground intelligence."
        p2 = f"Essential Practical Logistics: Travelers through {country_name} should anticipate a realistic daily budget of {budget}. Transactions are handled in {currency}, with card access prominent across urban centers and cash beneficial for traditional local markets. The most comfortable travel window is {best_season}."
        p3 = f"Top Field Experiences: Make time to discover {highlights[0]} and {highlights[1]}. For unforgettable culinary memories, indulge in authentic {foods[0]} and {foods[1]}, prepared using time-honored local recipes."
        p4 = f"Conscious Travel & Stewardship: Honor cultural norms, support family-owned lodgings such as {stays[0]}, and practice Leave No Trace principles when exploring scenic regional sanctuaries."

        content = [p1, p2, p3, p4]

        trip_summary = {
            "duration": "7 to 12 Days",
            "budget": budget,
            "bestSeason": best_season,
            "difficulty": "Moderate" if type_code in ["nature", "road"] else "Easy"
        }

        practical_tips = {
            "whereToStay": f"Top neighborhoods include {stays[0]} or {stays[1]}.",
            "whatToEat": f"Local staples to try include {foods[0]}, {foods[1]}, and {foods[2]}.",
            "gettingAround": f"Efficient rail lines, regional express buses, and local metro networks seamlessly connect {capital} with regional hubs."
        }

        budget_breakdown = [
            {"item": "Accommodation (Per Night)", "cost": "$40 - $95", "notes": f"Boutique hotels & traditional lodgings in {country_name}"},
            {"item": "Daily Meals & Beverages", "cost": "$25 - $55", "notes": "Local markets, neighborhood cafes & authentic dining"},
            {"item": "Local Transit & Rail", "cost": "$12 - $30", "notes": "Regional train passes & city metro tickets"},
            {"item": "Heritage Sites & Entry", "cost": "$8 - $20", "notes": "Historic temples, palaces & national parks"}
        ]

        camera_exif = {
            "camera": "Leica M11-P / Sony A7R V",
            "lens": "35mm f/1.4 ASPH",
            "iso": "ISO 200",
            "aperture": "f/4.0 • 1/500s"
        }

        post_obj = {
            "id": f"dispatch-{start_idx}-{slug}",
            "slug": slug,
            "title": title,
            "subtitle": f"An in-depth field monograph and travel dispatch for {country_name}.",
            "excerpt": excerpt,
            "coverImage": cover_image,
            "category": category,
            "region": meta["region"],
            "location": f"{country_name}",
            "coordinates": meta["coordinates"],
            "altitude": "Various",
            "temp": "Seasonal",
            "readTime": f"{6 + (start_idx % 6)} min read",
            "publishedAt": f"April {(start_idx % 28) + 1}, 2026",
            "author": {
                "name": "Elena Rostova",
                "role": "Chief Field Dispatcher & Photojournalist",
                "bio": "Documentary photographer and slow travel author documenting fragile cultures, high-altitude geology, and remote communities across 6 continents.",
                "avatar": "https://lh3.googleusercontent.com/aida-public/AB6AXuDdOIeXvUVrnRANTRwQ2zCM-pw4ujgYG28CkHORYxsMcxWAMf8kMnub1yVbKyd50olHQoNzDF6zmWnU1WmwHBOg4rPoPAz-5L5OLJqnL--wI_DYX15sYRMMvzcSRG2YMFmLra7wFv1aKcZT0wftoOkbdl0Y0tHv48T6_DtU1JnGgtO9K_nVj0nHnc9X3XcaUGiaTBsEFc1WbAbSaj5oSHnevObe264aLOa0xyV36RNN",
                "socials": {"instagram": "https://instagram.com", "website": "https://waseeonthego.com"}
            },
            "featured": False,
            "coverFeature": False,
            "tripSummary": trip_summary,
            "content": content,
            "pullQuote": pull_quote,
            "practicalTips": practical_tips,
            "budgetBreakdown": budget_breakdown,
            "cameraExif": camera_exif,
            "gallery": [
                cover_image,
                PHOTO_POOLS["Ancient Cities"][(start_idx + 1) % 4],
                PHOTO_POOLS["Mountains"][(start_idx + 2) % 4]
            ]
        }

        new_posts.append(post_obj)
        start_idx += 1

print(f"Generated {len(new_posts)} new posts!")
combined_posts = existing_posts + new_posts
print(f"New total posts: {len(combined_posts)}")

with open("src/data/allPosts.json", "w") as f:
    json.dump(combined_posts, f, indent=2)

print("Updated src/data/allPosts.json successfully!")

