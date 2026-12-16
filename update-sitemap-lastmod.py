#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Обновляет <lastmod> в sitemap.xml по фактической дате изменения страниц.

Зачем: 17.12.2026 в карте стояли октябрь–ноябрьские даты, хотя сайт менялся
14–16.12. Google может не спешить пересканировать страницы с устаревшим
lastmod. Скрипт берёт дату последнего коммита каждого HTML-файла, а если
правки ещё не закоммичены — сегодняшнюю дату по Тбилиси.

Запуск из папки сайта:
    python update-sitemap-lastmod.py

После коммита и пуша заново запускать не нужно: даты уже будут в sitemap.
Если менялся контент страницы — достаточно повторить скрипт перед коммитом.
"""

from __future__ import annotations

import re
import subprocess
import sys
import urllib.parse
from collections import Counter
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

for stream in (sys.stdout, sys.stderr):
    try:
        stream.reconfigure(encoding="utf-8", errors="replace")
    except (AttributeError, ValueError):
        pass

ROOT = Path(__file__).resolve().parent
SITEMAP = ROOT / "sitemap.xml"
SITE_HOST = "mastera.ge"
TBILISI_TZ = ZoneInfo("Asia/Tbilisi")


def page_path(loc: str) -> str | None:
    """URL из sitemap → относительный путь HTML-файла в репозитории."""
    parsed = urllib.parse.urlsplit(loc)
    if parsed.scheme != "https" or parsed.netloc != SITE_HOST:
        return None
    path = urllib.parse.unquote(parsed.path)
    if path.endswith("/"):
        path += "index.html"
    rel = path.lstrip("/")
    if not rel or not (ROOT / rel).is_file():
        return None
    return rel


def last_modified(rel: str, today: str) -> str:
    """%Y-%m-%d последнего изменения файла.

    Есть незакоммиченные правки → сегодня (дата изменится после коммита, но
    «сегодня» для ещё не закоммиченной версии — честнее старого коммита).
    Иначе — дата последнего коммита этого файла.
    """
    status = subprocess.run(
        ["git", "status", "--porcelain", "--", rel],
        cwd=ROOT, capture_output=True, text=True, encoding="utf-8",
    )
    if status.stdout.strip():
        return today
    log = subprocess.run(
        ["git", "log", "-1", "--format=%cs", "--", rel],
        cwd=ROOT, capture_output=True, text=True, encoding="utf-8",
    )
    return log.stdout.strip() or today


def main() -> int:
    if not SITEMAP.is_file():
        print("sitemap.xml не найден")
        return 1
    raw = SITEMAP.read_bytes()
    text = raw.decode("utf-8")
    today = datetime.now(TBILISI_TZ).date().isoformat()
    seen: Counter[str] = Counter()
    changed = 0

    def replace_url(match: re.Match) -> str:
        nonlocal changed
        block = match.group(0)
        loc_match = re.search(r"<loc>([^<]+)</loc>", block)
        if not loc_match:
            return block
        rel = page_path(loc_match.group(1))
        if not rel:
            print(f"  ! не найден файл для {loc_match.group(1)}")
            return block
        new_date = last_modified(rel, today)
        seen[new_date] += 1
        new_block, n = re.subn(r"<lastmod>[^<]*</lastmod>",
                               f"<lastmod>{new_date}</lastmod>", block, count=1)
        if n and new_block != block:
            changed += 1
        return new_block

    new_text = re.sub(r"<url>.*?</url>", replace_url, text, flags=re.S)
    if new_text != text:
        # sitemap.xml в рабочей копии с CRLF — пишем байтами, чтобы не менять
        # переводы строк всего файла.
        SITEMAP.write_bytes(new_text.encode("utf-8"))
    print(f"Обновлено lastmod: {changed} из {sum(seen.values())} URL")
    print("Даты:", ", ".join(f"{d} — {n}" for d, n in sorted(seen.items())))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
