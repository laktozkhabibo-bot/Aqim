"""Draws the launcher icons from assets/images/logo.png: the logo in its dark ink on the light ground.

usage: python3 -I tool/prepare_launcher.py
"""
import pathlib

from PIL import Image, ImageDraw

ROOT = pathlib.Path(__file__).resolve().parent.parent
RES = ROOT / 'android/app/src/main/res'
GROUND, INK = (231, 236, 239), (34, 56, 67)
SHAPE = Image.open(ROOT / 'assets/images/logo.png').getchannel('A')
SHAPE = SHAPE.crop(SHAPE.getbbox())


def logo(side, height):
    """The logo centred on a clear square, [height] of its side tall."""
    size = (round(SHAPE.width * side * height / SHAPE.height), round(side * height))
    mask = Image.new('L', (side, side))
    mask.paste(SHAPE.resize(size, Image.LANCZOS), ((side - size[0]) // 2, (side - size[1]) // 2))
    ink = Image.new('RGBA', (side, side), (*INK, 0))
    ink.putalpha(mask)
    return ink


def tile(side):
    """A rounded square that carries the logo, for places that do not cut their own shape."""
    big = side * 4
    mask = Image.new('L', (big, big))
    edge = round(big * 0.03)
    ImageDraw.Draw(mask).rounded_rectangle((edge, edge, big - edge - 1, big - edge - 1), radius=big * 0.22, fill=255)
    out = Image.new('RGBA', (big, big), (*GROUND, 0))
    out.putalpha(mask)
    return Image.alpha_composite(out, logo(big, 0.62)).resize((side, side), Image.LANCZOS)


for name, scale in {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}.items():
    folder = RES / f'mipmap-{name}'
    tile(round(48 * scale)).save(folder / 'ic_launcher.png', optimize=True)
    logo(round(108 * scale), 0.46).save(folder / 'ic_launcher_foreground.png', optimize=True)

windows = ROOT / 'windows/runner/resources'
if windows.exists():
    sizes = [16, 20, 24, 32, 40, 48, 64, 128, 256]
    tile(256).save(windows / 'app_icon.ico', sizes=[(s, s) for s in sizes], append_images=[tile(s) for s in sizes[:-1]],
                   bitmap_format='bmp')
