#!/usr/bin/env python3
"""Regenerate all Zhuangzi sentence MP3s with edge-tts (full re-synthesis, one voice).

Default voice: zh-HK-HiuGaaiNeural (女聲), rate -6%.
2026-12-23 由 zh-HK-HiuMaanNeural 轉聲：用戶聽音報告 HiuMaan 讀音問題多
（例：「無力」之「無」讀錯），全書 1,529 句以女聲重灌，避免新舊聲混雜。

Homophone substitutions (SUBS_ALL) are carried over verbatim from the
HiuMaan calibration rounds 1–7 (documented in content/editorial-policy.md §2):
each entry maps (char, audited-jyutping) -> single-reading homophone, aligned
per CJK character against the sentence's jyutping annotation, so the
synthesizer hits the audited reading. Displayed zh/jyutping are NEVER touched.
注意：替換表係喺 HiuMaan 聲學實測校准；轉聲後已原封套用，新聲調用是否同步
待聽音核實（見編輯方針第二節）。

audio-verified.json 保護規則：ch01/s001 已有人耳核對，但核對係喺舊聲（HiuMaan）
下做嘅；轉聲令舊核對失效，故本次全書重灌（用戶明確指示「regen all」）。
重灌後行 `python3 tools/mark_audio_verified.py --check` 會見 STALE，
要重新聽音核對再標記。

Usage:
  python3 tools/regen_audio.py                          # 全書重灌（3 workers）
  python3 tools/regen_audio.py --only ch01/s004,ch01/s06 # 指定句
  python3 tools/regen_audio.py --voice zh-HK-HiuMaanNeural
Resumable: completed keys in tools/debug/regen_done.txt (delete file to redo).
"""
import argparse
import os
import re
import subprocess
import sys
import threading
import time

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CJK = re.compile(r"[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff\U00020000-\U0002ebef]")

# Combined substitution table, rounds 1–7 (verbatim from /tmp/regen7.py SUBS_ALL).
SUBS_ALL = {
    ('朝', 'ziu1'): '昭', ('惡', 'wu1'): '烏', ('女', 'jyu5'): '汝', ('龜', 'gwan1'): '軍',
    ('說', 'seoi3'): '稅', ('說', 'jyut6'): '月', ('齊', 'zaai1'): '齋', ('從', 'zung1'): '終',
    ('伯', 'baai3'): '霸', ('鯤', 'kwan1'): '坤', ('𡟬', 'mit6'): '密', ('𢮞', 'sou1'): '搜',
    ('𧓽', 'hit3'): '蝎', ('𩑺', 'jim4'): '炎', ('𧙍', 'dit6'): '跌', ('𨇤', 'sin1'): '仙',
    ('𤴯', 'wun6'): '患', ('夫', 'fu4'): '符', ('焉', 'jin4'): '言', ('坐', 'zo6'): '座',
    ('縣', 'jyun4'): '懸', ('語', 'jyu6'): '御', ('遺', 'wai6'): '謂', ('摶', 'tyun4'): '團',
    ('說', 'tyut3'): '脫', ('數', 'sou2'): '叟', ('施', 'ji6'): '翼', ('冥', 'ming5'): '皿',
    ('惴', 'zeoi3'): '醉', ('竅', 'kiu3'): '躈', ('呺', 'hiu1'): '梟', ('知', 'zi3'): '智',
    ('邪', 'je4'): '耶', ('應', 'jing3'): '印', ('見', 'jin6'): '現', ('曾', 'zang1'): '增',
    ('樂', 'ngok6'): '岳', ('瞑', 'ming5'): '皿', ('溟', 'ming5'): '皿', ('鋣', 'je4'): '耶',
}

lock = threading.Lock()
fails = []


def find_edge_tts():
    p = os.path.expanduser("~/Library/Python/3.9/bin/edge-tts")
    if os.path.exists(p):
        return [p]
    return [sys.executable, "-m", "edge_tts"]


def tts_text_for(zh, jyutping):
    """Return (tts_text, n_subs) with homophone substitutions applied per CJK char."""
    zc = CJK.findall(zh)
    jps = [t.strip(":,.;?!()！，。？；：「」") for t in jyutping.split()]
    if len(zc) != len(jps):
        return None, -1
    pos_map = {i: SUBS_ALL[(c, s)] for i, (c, s) in enumerate(zip(zc, jps)) if (c, s) in SUBS_ALL}
    out = []
    ci = 0
    for ch in zh:
        if CJK.match(ch):
            out.append(pos_map.get(ci, ch))
            ci += 1
        else:
            out.append(ch)
    return "".join(out), len(pos_map)


def collect_jobs():
    """All sentences from all 33 chapters: (key, tts_text, dest_abs_path)."""
    jobs = []
    for path in sorted(
        os.path.join(REPO, "content", d, f)
        for d in ("neipian", "waipian", "zapian")
        for f in os.listdir(os.path.join(REPO, "content", d))
        if re.match(r"\d\d-.*\.md$", f)
    ):
        text = open(path, encoding="utf-8").read()
        for m in re.finditer(r"\[\[extra\.sentences\]\](.*?)(?=\n\[\[extra\.|\Z)", text, re.S):
            b = m.group(1)
            sid = re.search(r"id\s*=\s*(\d+)", b)
            zm = re.search(r'\nzh\s*=\s*"([^"]*)"', b)
            jm = re.search(r'\njyutping\s*=\s*"([^"]*)"', b)
            am = re.search(r'\naudio\s*=\s*"([^"]*)"', b)
            if not (sid and zm and jm and am):
                fails.append(f"{os.path.basename(path)}#s{sid and sid.group(1)}: missing field")
                continue
            tts, nsub = tts_text_for(zm.group(1), jm.group(1))
            if tts is None:
                fails.append(f"{os.path.basename(path)}#s{sid.group(1)}: zh/jyutping alignment failed")
                continue
            chap = "ch" + re.match(r"(\d\d)", os.path.basename(path)).group(1)
            key = f"{chap}/s{int(sid.group(1)):03d}"
            dest = os.path.join(REPO, "static" + am.group(1))
            jobs.append((key, tts, dest, nsub))
    return jobs


def synth_one(key, tts, dest, voice, rate):
    tmp_mp3 = dest + ".tmp"
    tmp_txt = dest + ".txt"
    open(tmp_txt, "w", encoding="utf-8").write(tts)
    try:
        for attempt in range(5):
            r = subprocess.run(
                find_edge_tts() + ["--voice", voice, f"--rate={rate}", "--file", tmp_txt,
                                   "--write-media", tmp_mp3],
                capture_output=True, text=True, timeout=300)
            if r.returncode == 0 and os.path.exists(tmp_mp3) and os.path.getsize(tmp_mp3) > 10000:
                os.replace(tmp_mp3, dest)
                return None
            time.sleep(5 * (attempt + 1))
        return f"{key}: FAILED after 5 attempts"
    finally:
        for f in (tmp_txt, tmp_mp3):
            if os.path.exists(f):
                os.remove(f)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default="zh-HK-HiuGaaiNeural")
    ap.add_argument("--rate", default="-6%")
    ap.add_argument("--workers", type=int, default=3)
    ap.add_argument("--only", default="", help="comma-separated keys, e.g. ch01/s001,ch01/s004")
    ap.add_argument("--done-file", default=os.path.join(REPO, "tools", "debug", "regen_done.txt"))
    args = ap.parse_args()

    os.makedirs(os.path.dirname(args.done_file), exist_ok=True)
    done = set()
    if os.path.exists(args.done_file):
        done = {l.strip() for l in open(args.done_file) if l.strip()}

    all_jobs = collect_jobs()
    if args.only:
        want = {k.strip() for k in args.only.split(",") if k.strip()}
        all_jobs = [j for j in all_jobs if j[0] in want]
    todo = [j for j in all_jobs if j[0] not in done]
    nsub_files = sum(1 for j in all_jobs if j[3] > 0)
    print(f"voice={args.voice} rate={args.rate} workers={args.workers}", flush=True)
    print(f"total={len(all_jobs)} (with substitutions: {nsub_files}) done={len(done)} todo={len(todo)}", flush=True)
    if not todo:
        return

    def worker(shard):
        for key, tts, dest, nsub in shard:
            err = synth_one(key, tts, dest, args.voice, args.rate)
            with lock:
                done.add(key)
                with open(args.done_file, "a") as f:
                    f.write(key + "\n")
                if err:
                    fails.append(err)
                    print(f"[{len(done)}] ERROR {err}", flush=True)
                elif len(done) % 25 == 0:
                    print(f"[{len(done)}/{len(all_jobs)}] ok", flush=True)

    shards = [todo[i::args.workers] for i in range(args.workers)]
    t0 = time.time()
    threads = [threading.Thread(target=worker, args=(sh,)) for sh in shards]
    for t in threads:
        t.start()
    for t in threads:
        t.join()

    print(f"COMPLETE in {(time.time() - t0) / 60:.1f} min; done={len(done)}/{len(all_jobs)}; "
          f"fails={len(fails)}", flush=True)
    for f in fails:
        print("  FAIL:", f)
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()