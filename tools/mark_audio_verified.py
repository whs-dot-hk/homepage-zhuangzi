#!/usr/bin/env python3
"""標記／檢查經人工核對嘅音檔（tools/audio-verified.json）。

用法：
  python3 tools/mark_audio_verified.py ch01/s001 --note "聽音核對正確"
  python3 tools/mark_audio_verified.py --check

規則：重灌音檔嘅程序必須跳過 --check 顯示 OK 嘅條目（sha256 符合即核對有效）；
STALE = 檔案已改動、核對失效，重灌後要重新聽音核對。
"""
import json, hashlib, os, sys, glob, datetime

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(REPO, "tools", "audio-verified.json")


def load():
    with open(MANIFEST, encoding="utf-8") as f:
        return json.load(f)


def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def mark(key, note):
    chap, sf = key.split("/")
    num = int(chap[2:])
    src = None
    for p in glob.glob(os.path.join(REPO, "content", "*", f"{num:02d}-*.md")):
        src = os.path.relpath(p, REPO)
    mp3 = f"static/media/zhuangzi/{chap}/{sf}.mp3"
    full = os.path.join(REPO, mp3)
    if not os.path.exists(full):
        sys.exit(f"ERROR: {mp3} not found")
    m = load()
    m["verified"][key] = {
        "mp3": mp3,
        "sha256": sha256(full),
        "source": f"{src}#{int(sf[1:])}",
        "verified_by": "user (listening)",
        "verified_at": datetime.date.today().isoformat(),
        "note": note,
    }
    with open(MANIFEST, "w", encoding="utf-8") as f:
        json.dump(m, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(f"marked {key} verified: {mp3}")


def check():
    m = load()
    ok = stale = missing = 0
    for key, e in sorted(m["verified"].items()):
        full = os.path.join(REPO, e["mp3"])
        if not os.path.exists(full):
            print(f"MISSING {key}: {e['mp3']}")
            missing += 1
        elif sha256(full) != e["sha256"]:
            print(f"STALE   {key}: file changed since verification — re-verify")
            stale += 1
        else:
            print(f"OK      {key} ({e['verified_at']}) {e.get('note', '')}")
            ok += 1
    print(f"\n{ok} ok, {stale} stale, {missing} missing")


if __name__ == "__main__":
    args = sys.argv[1:]
    if args and args[0] == "--check":
        check()
    elif args:
        note = ""
        if "--note" in args:
            i = args.index("--note")
            note = args[i + 1] if i + 1 < len(args) else ""
            del args[i:i + 2]
        mark(args[0], note)
    else:
        print(__doc__)