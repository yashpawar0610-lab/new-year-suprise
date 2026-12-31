import os
import json
import re

def natural_sort_key(s):
    return [int(text) if text.isdigit() else text.lower() for text in re.split(r'(\d+)', s)]

def scan_and_update():
    base_dir = os.path.dirname(__file__)
    media_dir = os.path.join(base_dir, "input_media")
    if not os.path.exists(media_dir):
        print(f"Directory not found: {media_dir}")
        return

    valid_images = ('.jpg', '.jpeg', '.png', '.webp', '.gif')
    valid_videos = ('.mp4', '.mov', '.webm', '.avi', '.m4v')

    media_items = []
    idx = 1

    files = sorted(os.listdir(media_dir), key=natural_sort_key)
    for fname in files:
        if fname.lower() in ('newyear suprise.mp4', 'reference_video.mp4') or fname.startswith('.'):
            continue

        stem, ext = os.path.splitext(fname)
        if re.search(r'\s-\s*copy(?:\s*\(\d+\))?$', stem, re.IGNORECASE):
            continue
        ext = ext.lower()
        rel_path = f"input_media/{fname}"

        if ext in valid_images:
            media_items.append({
                "id": idx,
                "type": "image",
                "src": rel_path,
                "name": fname
            })
            idx += 1
        elif ext in valid_videos:
            media_items.append({
                "id": idx,
                "type": "video",
                "src": rel_path,
                "name": fname
            })
            idx += 1

    # Write media_list.json
    out_json = os.path.join(base_dir, "media_list.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(media_items, f, indent=2)

    # Also write media_list.js for zero-server file:// support
    out_js = os.path.join(base_dir, "media_list.js")
    with open(out_js, "w", encoding="utf-8") as f:
        f.write(f"window.DEFAULT_MEDIA_LIST = {json.dumps(media_items, indent=2)};\n")

    img_count = sum(1 for m in media_items if m['type'] == 'image')
    vid_count = sum(1 for m in media_items if m['type'] == 'video')
    print(f"Media catalog successfully updated!")
    print(f"Total media items: {len(media_items)} ({img_count} images, {vid_count} videos)")

if __name__ == "__main__":
    scan_and_update()
