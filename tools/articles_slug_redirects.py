# SPDX-License-Identifier: AGPL-3.0-or-later
"""Раньше писал stub.md редиректы старых имён → slug.

Сейчас не используем: Andre — не плодить сущности ради SEO/старых URL,
пока проект не готов к индексации (см. .cursor/rules/no-old-url-redirects.mdc).
Карта docs/data/articles-slug-map.json может остаться как справка миграции;
live-редиректы из неё не делаем.
"""
from __future__ import annotations

raise SystemExit(
    "articles_slug_redirects.py отключён: stub-редиректы старых URL не нужны "
    "(правило no-old-url-redirects). Когда понадобится SEO — отдельная задача."
)
