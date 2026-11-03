import re
import json

lines = [line.strip() for line in open("raw_posts.txt") if line.strip()]

posts = []
current_country = "Albania"
current_cluster = "Western Balkans"

# Mapping for CSV entries 201-1000
csv_pattern = re.compile(r'^(\d+),([^,]+),([^,]+),([^,]+)$')

for line in lines:
    m = csv_pattern.match(line)
    if m:
        idx, country, type_code, slug = m.groups()
        # Convert slug to title
        title = slug.replace("-", " ").title()
        # Custom title adjustments for clarity
        title = title.replace("7 Day", "7-Day").replace("10 Day", "10-Day").replace("5 Day", "5-Day").replace("3 Day", "3-Day").replace("2 Day", "2-Day")
        title = title.replace("Vs", "vs.")
        posts.append({
            "index": int(idx),
            "country": country.strip(),
            "type_code": type_code.strip(),
            "slug": slug.strip(),
            "title": title
        })
    else:
        # Check if country or cluster header
        if line.startswith("Albania"):
            current_country = "Albania"
        elif line.startswith("Montenegro"):
            current_country = "Montenegro"
        elif line.startswith("Bosnia"):
            current_country = "Bosnia & Herzegovina"
        elif line.startswith("Kosovo"):
            current_country = "Kosovo"
        elif line.startswith("N. Macedonia"):
            current_country = "North Macedonia"
        elif line.startswith("Cross-Balkans"):
            current_country = "Balkans"
        elif "CROATIA" in line:
            current_country = "Croatia"
        elif line.startswith("Poland"):
            current_country = "Poland"
        elif line.startswith("Czechia"):
            current_country = "Czechia"
        elif line.startswith("Hungary"):
            current_country = "Hungary"
        elif line.startswith("Slovakia"):
            current_country = "Slovakia"
        elif line.startswith("Austria"):
            current_country = "Austria"
        elif line.startswith("Portugal"):
            current_country = "Portugal"
        elif "CLUSTER" in line or "Countries:" in line or "done" in line:
            continue
        else:
            # It's a post title line!
            title = line.strip()
            # Generate slug
            slug = re.sub(r'[^a-zA-Z0-9\s-]', '', title.lower())
            slug = re.sub(r'\s+', '-', slug)
            posts.append({
                "country": current_country,
                "title": title.title(),
                "slug": slug
            })

print(f"Total extracted items: {len(posts)}")
# Let's inspect first 5 and last 5
print("First 5:", posts[:5])
print("Last 5:", posts[-5:])

