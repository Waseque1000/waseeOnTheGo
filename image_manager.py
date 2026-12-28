#!/usr/bin/env python3
"""Audit and assign Bing Image Search results to JSON-backed travel articles."""

import argparse
import csv
import hashlib
import json
import os
import tempfile
import time
import urllib.parse
import urllib.request
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
POSTS_PATH = ROOT / "src" / "data" / "allPosts.json"
USAGE_PATH = ROOT / "image_usage.json"
REPORT_DIR = ROOT / "image_reports"

TRACKING_PARAMS = {
    "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
    "fbclid", "gclid", "mc_cid", "mc_eid",
}


def normalize_image_url(url):
    if not url:
        return ""
    parts = urllib.parse.urlsplit(url.strip())
    params = [
        (key, value)
        for key, value in urllib.parse.parse_qsl(parts.query, keep_blank_values=True)
        if key.lower() not in TRACKING_PARAMS
    ]
    query = urllib.parse.urlencode(sorted(params))
    return urllib.parse.urlunsplit((
        parts.scheme.lower(),
        parts.netloc.lower(),
        parts.path,
        query,
        "",
    ))


def generate_search_query(post):
    title = post.get("title", "").strip()
    location = post.get("location", "").strip()
    category = post.get("category", "").strip()
    modifiers = {
        "Mountains": "mountain landscape hiking",
        "Coastal": "coastal travel landscape",
        "Ancient Cities": "historic city architecture",
        "Wild Expeditions": "outdoor expedition landscape",
        "Food & Culture": "local food culture",
        "Adventure": "travel adventure",
    }
    return " ".join(part for part in (title, location, modifiers.get(category, "")) if part)


def load_posts():
    with POSTS_PATH.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def load_usage():
    if not USAGE_PATH.exists():
        return []
    with USAGE_PATH.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def initialize_usage(posts):
    if USAGE_PATH.exists():
        return load_usage()
    usage = []
    for post in posts:
        image_url = post.get("coverImage", "")
        if not image_url:
            continue
        usage.append({
            "articleId": post["id"],
            "articleTitle": post["title"],
            "imageUrl": image_url,
            "originalSourceUrl": post.get("imageSourceUrl", ""),
            "bingSearchQuery": post.get("bingSearchQuery", ""),
            "imageSourceDomain": urllib.parse.urlsplit(post.get("imageSourceUrl", "")).netloc or "images.unsplash.com",
            "imageHash": post.get("imageHash", ""),
            "assignedAt": "",
        })
    write_atomic_json(USAGE_PATH, usage)
    return usage


def validate_image(url, timeout=12):
    request = urllib.request.Request(url, headers={"User-Agent": "WaseeOnTheGo-ImageManager/1.0"})
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            content_type = response.headers.get("Content-Type", "").lower()
            if response.status < 200 or response.status >= 400:
                return False, f"HTTP {response.status}"
            if "image/" not in content_type:
                return False, f"Unexpected content type: {content_type or 'unknown'}"
            return True, "OK"
    except Exception as exc:
        return False, str(exc)


def bing_search(query, count=20):
    key = os.getenv("BING_IMAGE_SEARCH_KEY", "").strip()
    if not key:
        raise RuntimeError(
            "BING_IMAGE_SEARCH_KEY is not configured. "
            "Add it to the environment or a local .env file."
        )

    endpoint = os.getenv(
        "BING_IMAGE_SEARCH_ENDPOINT",
        "https://api.bing.microsoft.com/v7.0/images/search",
    )
    params = urllib.parse.urlencode({
        "q": query,
        "count": count,
        "safeSearch": "Moderate",
        "aspect": "Wide",
    })
    request = urllib.request.Request(
        f"{endpoint}?{params}",
        headers={
            "Ocp-Apim-Subscription-Key": key,
            "Accept": "application/json",
            "User-Agent": "WaseeOnTheGo-ImageManager/1.0",
        },
    )
    with urllib.request.urlopen(request, timeout=30) as response:
        return json.load(response).get("value", [])


def visual_hash(url):
    try:
        import imagehash
        from PIL import Image
        import requests
        from io import BytesIO
    except ImportError:
        return None

    try:
        response = requests.get(url, timeout=12, headers={"User-Agent": "WaseeOnTheGo-ImageManager/1.0"})
        response.raise_for_status()
        image = Image.open(BytesIO(response.content)).convert("L")
        return str(imagehash.phash(image))
    except Exception:
        return None


def build_audit(posts):
    urls = [post.get("coverImage", "").strip() for post in posts if post.get("coverImage")]
    exact_counts = Counter(urls)
    normalized_counts = Counter(normalize_image_url(url) for url in urls)

    duplicate_urls = [
        {"imageUrl": url, "articleCount": count}
        for url, count in exact_counts.items()
        if count > 1
    ]
    missing = [
        {"id": post["id"], "title": post["title"], "slug": post["slug"]}
        for post in posts
        if not post.get("coverImage", "").strip()
    ]

    return {
        "totalArticles": len(posts),
        "articlesWithFeaturedImages": len(urls),
        "articlesWithoutFeaturedImages": len(missing),
        "exactDuplicateImageUrls": sum(count - 1 for count in exact_counts.values() if count > 1),
        "exactDuplicateUrlGroups": sum(count > 1 for count in exact_counts.values()),
        "normalizedDuplicateImageUrls": sum(count - 1 for count in normalized_counts.values() if count > 1),
        "duplicateUrlGroups": duplicate_urls,
        "missingArticles": missing,
        "bingConfigured": bool(os.getenv("BING_IMAGE_SEARCH_KEY", "").strip()),
        "brokenImageUrls": [],
        "potentiallyVisuallyDuplicatedImages": [],
    }


def hashes_are_near_duplicate(first, second, maximum_distance=8):
    if not first or not second or len(first) != len(second):
        return False
    try:
        return (int(first, 16) ^ int(second, 16)).bit_count() <= maximum_distance
    except (TypeError, ValueError):
        return first == second


def write_atomic_json(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(prefix=f".{path.name}.", dir=path.parent)
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as handle:
            json.dump(value, handle, indent=2, ensure_ascii=False)
            handle.write("\n")
        os.replace(temporary, path)
    finally:
        if os.path.exists(temporary):
            os.unlink(temporary)


def write_preview(posts, audit):
    REPORT_DIR.mkdir(parents=True, exist_ok=True)
    preview_path = REPORT_DIR / "dry_run_preview.csv"
    usage = load_usage()
    assigned_urls = {
        normalize_image_url(record["imageUrl"])
        for record in usage
        if record.get("imageUrl")
    }
    duplicate_urls = {
        normalize_image_url(group["imageUrl"])
        for group in audit["duplicateUrlGroups"]
    }

    rows = []
    for post in posts:
        current = normalize_image_url(post.get("coverImage", ""))
        if not current:
            action = "Assign"
            proposed = "Bing candidate required"
        elif current in duplicate_urls:
            action = "Replace"
            proposed = "Bing candidate required"
        else:
            action = "Skip"
            proposed = "No change"
        rows.append({
            "Article": post["title"],
            "Current image": post.get("coverImage", ""),
            "Proposed image": proposed,
            "Action": action,
            "Bing search query": generate_search_query(post),
        })

    with preview_path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=[
            "Article", "Current image", "Proposed image", "Action", "Bing search query"
        ])
        writer.writeheader()
        writer.writerows(rows)

    preview_json = [
        {key: row[key] for key in ("Article", "Current image", "Proposed image", "Action", "Bing search query")}
        for row in rows
    ]
    write_atomic_json(REPORT_DIR / "dry_run_preview.json", preview_json)


def apply_assignments(posts):
    key = os.getenv("BING_IMAGE_SEARCH_KEY", "").strip()
    if not key:
        raise RuntimeError(
            "Refusing apply mode: BING_IMAGE_SEARCH_KEY is not configured."
        )

    audit = build_audit(posts)
    usage = load_usage()
    assigned_urls = {
        normalize_image_url(record["imageUrl"])
        for record in usage
        if record.get("imageUrl")
    }
    assigned_hashes = {
        record["imageHash"]
        for record in usage
        if record.get("imageHash")
    }
    duplicate_urls = {
        normalize_image_url(group["imageUrl"])
        for group in audit["duplicateUrlGroups"]
    }

    changed = []
    log = []
    for post in posts:
        current = normalize_image_url(post.get("coverImage", ""))
        if current and current not in duplicate_urls:
            continue

        query = generate_search_query(post)
        candidate = None
        for item in bing_search(query):
            direct_url = item.get("contentUrl", "").strip()
            normalized = normalize_image_url(direct_url)
            if not normalized or normalized in assigned_urls:
                continue

            valid, reason = validate_image(direct_url)
            if not valid:
                continue

            width = item.get("width")
            height = item.get("height")
            if width and height and (width < 1200 or height < 675):
                continue

            p_hash = visual_hash(direct_url)
            if p_hash and any(hashes_are_near_duplicate(p_hash, assigned_hash) for assigned_hash in assigned_hashes):
                continue

            candidate = item
            candidate_url = direct_url
            candidate_hash = p_hash
            break

        if not candidate:
            log.append({
                "article": post["title"],
                "status": "failed",
                "previousImage": post.get("coverImage", ""),
                "searchQuery": query,
            })
            continue

        previous = post.get("coverImage", "")
        post["coverImage"] = candidate_url
        post["imageSourceUrl"] = candidate.get("hostPageUrl", "")
        post["imageAttribution"] = candidate.get("name", "")
        post["imageLicense"] = candidate.get("license", "")
        post["imageLicenseUrl"] = candidate.get("licenseInfo", "")
        post["bingSearchQuery"] = query
        post["imageWidth"] = candidate.get("width")
        post["imageHeight"] = candidate.get("height")
        post["imageHash"] = candidate_hash or ""

        assigned_urls.add(normalize_image_url(candidate_url))
        if candidate_hash:
            assigned_hashes.add(candidate_hash)
        usage.append({
            "articleId": post["id"],
            "articleTitle": post["title"],
            "imageUrl": candidate_url,
            "originalSourceUrl": candidate.get("hostPageUrl", ""),
            "bingSearchQuery": query,
            "imageSourceDomain": urllib.parse.urlsplit(candidate.get("hostPageUrl", "")).netloc,
            "imageHash": candidate_hash or "",
            "assignedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        })
        changed.append(post)
        log.append({
            "article": post["title"],
            "status": "replaced" if previous else "assigned",
            "previousImage": previous,
            "newImage": candidate_url,
            "originalSource": candidate.get("hostPageUrl", ""),
            "searchQuery": query,
        })
        time.sleep(0.2)

    write_atomic_json(POSTS_PATH, posts)
    write_atomic_json(USAGE_PATH, usage)
    write_atomic_json(REPORT_DIR / "update_log.json", log)
    with (REPORT_DIR / "update_log.csv").open("w", encoding="utf-8", newline="") as handle:
        if log:
            writer = csv.DictWriter(handle, fieldnames=list(log[0]))
            writer.writeheader()
            writer.writerows(log)
    return log


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--apply", action="store_true", help="Apply Bing image assignments")
    parser.add_argument("--check-broken", action="store_true", help="Check unique image URLs for breakage")
    args = parser.parse_args()

    posts = load_posts()
    initialize_usage(posts)
    audit = build_audit(posts)

    if args.check_broken:
        checked = set()
        broken = []
        for post in posts:
            url = post.get("coverImage", "")
            if not url or normalize_image_url(url) in checked:
                continue
            checked.add(normalize_image_url(url))
            valid, reason = validate_image(url)
            if not valid:
                broken.append({"imageUrl": url, "reason": reason})
        audit["brokenImageUrls"] = broken

    REPORT_DIR.mkdir(parents=True, exist_ok=True)
    write_atomic_json(REPORT_DIR / "audit.json", audit)
    write_preview(posts, audit)

    if args.apply:
        try:
            log = apply_assignments(posts)
        except RuntimeError as exc:
            print(f"BLOCKED: {exc}", file=os.sys.stderr)
            raise SystemExit(2)
        print(f"Applied assignment workflow. Updated/attempted {len(log)} articles.")
    else:
        print(
            f"Dry run complete: {audit['totalArticles']} articles, "
            f"{audit['exactDuplicateImageUrls']} duplicate assignments, "
            f"{audit['articlesWithoutFeaturedImages']} missing images."
        )
        print(f"Preview: {REPORT_DIR / 'dry_run_preview.csv'}")


if __name__ == "__main__":
    main()
