"""Writes the privacy page from the text the app shows. usage: privacy.py privacy.txt out_dir"""
import html
import pathlib
import sys

source, out = map(pathlib.Path, sys.argv[1:])
parts, items = [], []


def close_list():
    if items:
        parts.append('<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>')
        items.clear()


for line in source.read_text('utf-8').strip().splitlines():
    text = html.escape(line)
    if line.startswith('- '):
        items.append(text[2:])
        continue
    close_list()
    parts.append(f'<h2>{text[2:]}</h2>' if line.startswith('# ') else f'<p>{text}</p>')
close_list()
out.mkdir(parents=True, exist_ok=True)
(out / 'index.html').write_text(f'''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>سياسة الخصوصية: أَقِمْ</title>
<meta name="description" content="ما يحفظه تطبيق أَقِمْ، وأين يذهب، وكيف تمحوه.">
<link rel="icon" href="/img/icon.png">
<style>
@font-face{{font-family:Alexandria;src:url(/fonts/alexandria-400.woff2) format("woff2");font-weight:400;font-display:swap}}
@font-face{{font-family:Alexandria;src:url(/fonts/alexandria-600.woff2) format("woff2");font-weight:600;font-display:swap}}
body{{margin:0;background:#1A2C36;color:#F3EDE1;font:400 17px/1.9 Alexandria,system-ui,sans-serif}}
main{{max-width:42rem;margin:auto;padding:2.5rem 1.25rem 4rem}}
img{{height:64px;width:auto;filter:brightness(0) invert(.93)}}
h1{{font-size:1.9rem;font-weight:600;margin:1.2rem 0 0}}
h2{{font-size:1.15rem;font-weight:600;color:#E9B872;margin:2.2rem 0 .3rem}}
p{{margin:.5rem 0}}ul{{margin:.5rem 0;padding-inline-start:1.3rem}}li{{margin:.35rem 0}}
</style>
</head>
<body>
<main>
<a href="/" aria-label="أقم، الصفحة الرئيسية"><img src="/img/logo.svg" alt="" width="58" height="64"></a>
<h1>سياسة الخصوصية</h1>
{chr(10).join(parts)}
</main>
</body>
</html>
''', 'utf-8')
