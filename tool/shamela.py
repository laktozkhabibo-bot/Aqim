"""Books of المكتبة الشاملة (shamela.ws), whose robots.txt welcomes every reader.

python3 -I tool/shamela.py DIR BOOK...  saves every page to DIR/pBOOK/N.html
"""
import concurrent.futures
import html
import pathlib
import re
import subprocess
import sys

DIGITS = str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789')


def plain(markup):
    lines = re.sub(r'<br ?/?>|</p>|<hr>', '\n', markup)
    return html.unescape(re.sub('<[^>]+>', '', lines)).strip()


def page(books, book, number):
    """The text of one page, and its footnotes by number."""
    source = (books / f'p{book}/{number}.html').read_text()
    markup = re.search(r'<div class="nass"[^>]*>(.*?)</div>\s*<div id="appended', source, re.S)[1]
    markup = re.sub(r'<a .*?</a>', '', markup, flags=re.S)
    body, _, foot = markup.partition('<p class="hamesh">')
    notes = {
        int(m[1].translate(DIGITS)): ' '.join(m[2].split())
        for m in re.finditer(r'^\(?([٠-٩]+)\)?\s+(.*?)(?=^\(?[٠-٩]+\)?\s|\Z)', plain(foot), re.S | re.M)
    }
    return plain(body), notes


def save(books, book):
    folder = books / f'p{book}'
    folder.mkdir(parents=True, exist_ok=True)

    def fetch(number):
        path = folder / f'{number}.html'
        if not path.exists():
            url = f'https://shamela.ws/book/{book}/{number}'
            path.write_bytes(subprocess.run(['curl', '-fsS', '--retry', '3', url], capture_output=True, check=True).stdout)
        return path.read_text()

    last = max(int(n) for n in re.findall(rf'/book/{book}/(\d+)', fetch(1)))
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        list(pool.map(fetch, range(1, last + 1)))
    print(book, last, 'pages')


if __name__ == '__main__':
    for number in sys.argv[2:]:
        save(pathlib.Path(sys.argv[1]), number)
