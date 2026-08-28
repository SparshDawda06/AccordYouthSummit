#!/usr/bin/env python3
"""Scrawl the Paper Archive Pinterest pin with scrawler + enrich OG assets."""

from __future__ import annotations

import json
import re
from pathlib import Path

import requests
from scrawler import Scraper
from scrawler.attributes import ExportAttributes, SearchAttributes
from scrawler.data_extractors import (
    DescriptionExtractor,
    GeneralHtmlTagExtractor,
    TitleExtractor,
    UrlExtractor,
    WebsiteTextExtractor,
)

PIN = "https://in.pinterest.com/pin/563018699576073/"
OUT = Path(__file__).resolve().parents[1] / ".scrape"
OUT.mkdir(parents=True, exist_ok=True)

search_attrs = SearchAttributes(
    UrlExtractor(),
    TitleExtractor(),
    DescriptionExtractor(),
    GeneralHtmlTagExtractor(
        tag_types=("meta",),
        tag_attrs={"property": "og:image"},
        attr_to_extract="content",
    ),
    GeneralHtmlTagExtractor(
        tag_types=("meta",),
        tag_attrs={"property": "og:title"},
        attr_to_extract="content",
    ),
    WebsiteTextExtractor(mode="by_length", min_length=20),
)

export_attrs = ExportAttributes(
    directory=str(OUT),
    fn="scrawler-pin-export",
    header=["URL", "Title", "Description", "OG Image", "OG Title", "Text"],
)

USER_AGENT = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
    "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
)

scraper = Scraper(
    PIN,
    search_attributes=search_attrs,
    export_attributes=export_attrs,
    user_agent=USER_AGENT,
)
results = scraper.run()
scraper.export_data()

# Enrich with direct HTML parse (Pinterest is JS-heavy; OG tags still land).
html = requests.get(PIN, headers={"User-Agent": USER_AGENT}, timeout=30).text
og_image = next(
    (
        m.group(1)
        for m in re.finditer(
            r'property=["\']og:image["\']\s+content=["\']([^"\']+)', html
        )
    ),
    None,
)
if not og_image:
    og_image = next(
        (
            m.group(1)
            for m in re.finditer(
                r'content=["\']([^"\']+)["\']\s+property=["\']og:image["\']', html
            )
        ),
        None,
    )

batch = {
    "source": PIN,
    "scrawler_results": results if isinstance(results, list) else str(results),
    "og_image": og_image,
    "export_csv": str(OUT / "scrawler-pin-export.csv"),
    "local_ref": str(OUT / "paper-archive-pin.jpg"),
    "composition_notes": [
        "pure black field",
        "nav HOME / THE LOCALS / THE SETTINGS / CONTACTS evenly spaced",
        "coral string with dual bows across upper third",
        "title centered stacked serif Paper Archive",
        "letter beads upper-left of camera",
        "purple flora left of camera",
        "pink camera mid-left large hero",
        "tan sticky overlapping camera top-right",
        "pink envelope upper-right of title",
        "black vinyl right of title mid under envelope",
        "pink poster lower-right over vinyl",
        "yellow flower far-right mid",
        "tiny purple bloom near flower",
        "ceramic bowl far-left lower edge bleed",
        "ticket stack overlapping bowl toward title",
        "cherries under title center",
        "crossword far-right lower",
    ],
}
(OUT / "scrawler-batch.json").write_text(json.dumps(batch, indent=2), encoding="utf-8")
print(json.dumps({"ok": True, "og_image": og_image, "csv": batch["export_csv"]}, indent=2))
