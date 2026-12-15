"""Refresh the lab's static list from the personal site's publications file."""

import argparse
import html
import json
from pathlib import Path
from urllib.parse import urlsplit

INDEX = Path(__file__).resolve().parents[1] / 'index.html'
START = '        <!-- Start featured publications -->'
END = '        <!-- End featured publications -->'


def render(paper):
    authors = paper['authors']
    if not authors or 'Taiyu Zhu' not in (authors[0], authors[-1]):
        raise ValueError(f"Unexpected byline for {paper['title']}")
    link = urlsplit(paper['url'])
    if link.scheme != 'https' or link.hostname not in ('doi.org', 'ceur-ws.org'):
        raise ValueError(f"Expected a DOI or published proceedings link for {paper['title']}")
    title = html.escape(paper['title'])
    url = html.escape(paper['url'])
    venue = html.escape(paper['venue'])
    return f'''        <li>
          <a href="{url}">
            <span class="journal">{venue} · {int(paper['year'])}</span>
            <span class="paper-title">{title} <svg class="arrow" aria-hidden="true"><use href="#out"/></svg></span>
          </a>
        </li>'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Path to _data/publications.json")
    args = parser.parse_args()
    papers = json.loads(args.source.read_text(encoding='utf-8'))
    featured = [p for p in papers if p.get('featured') is True]
    if not featured or len({p['url'] for p in featured}) != len(featured):
        raise ValueError('Choose a nonempty set of distinct papers.')
    page = INDEX.read_text(encoding='utf-8')
    if page.count(START) != 1 or page.count(END) != 1 or page.index(END) < page.index(START):
        raise ValueError('Missing or ambiguous publication list markers.')
    before, after = page.split(START)[0], page.split(END)[1]
    items = '\n'.join(map(render, featured))
    INDEX.write_text(f'{before}{START}\n{items}\n{END}{after}', encoding='utf-8')


if __name__ == '__main__':
    main()
