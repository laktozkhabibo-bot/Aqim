"""Cuts the sky out of the village photo and makes the drifting cloud texture.

Usage: python3 tool/prepare_sky.py PHOTO
"""
import sys

import numpy as np
from PIL import Image

rng = np.random.default_rng(11)


def village(path):
    image = np.asarray(Image.open(path).convert("RGB")).astype(float) / 255
    height, width, _ = image.shape
    # The clear sky is a smooth ramp: fit it to rows above every treetop.
    y, x = np.mgrid[0:height, 0:width]
    y, x = y / height, x / width
    basis = np.stack([np.ones_like(x), x, y, x * y, y * y], -1)
    sky_like = (image[..., 2] > 0.8) & (image[..., 2] - image[..., 0] > 0.12) & (y < 0.42)
    fit, *_ = np.linalg.lstsq(basis[sky_like], image[sky_like], rcond=None)
    sky = basis @ fit
    distance = np.linalg.norm(image - sky, axis=-1)
    alpha = np.clip((distance - 0.1) / 0.34, 0, 1)
    # Below the hills everything is ground, however blue a stone may look.
    solid = np.clip((y - 0.40) / 0.02, 0, 1)
    alpha = np.maximum(alpha, solid)
    # Take the old sky's blue out of the half-covered edges.
    safe = np.maximum(alpha, 0.25)[..., None]
    clean = np.clip((image - (1 - alpha[..., None]) * sky) / safe, 0, 1)
    # Nothing on the skyline is bluer than it is green or red.
    skyline = y < 0.46
    warm = np.minimum(clean[..., 2], clean[..., :2].max(-1) * 0.92)
    clean[..., 2] = np.where(skyline, warm, clean[..., 2])
    out = np.dstack([clean, alpha])[:-2]
    Image.fromarray((out * 255).round().astype("uint8"), "RGBA").save(
        "assets/sky/village.webp", quality=90, alpha_quality=95, method=6
    )


def noise(width, height, cells_x, cells_y):
    """Smooth noise that repeats left to right."""
    grid = rng.random((cells_y + 2, cells_x))
    xs = np.arange(width) / width * cells_x
    ys = np.arange(height) / height * cells_y
    x0, y0 = xs.astype(int), ys.astype(int)
    fx, fy = xs - x0, ys - y0
    fx, fy = fx * fx * (3 - 2 * fx), (fy * fy * (3 - 2 * fy))[:, None]
    x1 = (x0 + 1) % cells_x
    top = grid[y0][:, x0] * (1 - fx) + grid[y0][:, x1] * fx
    low = grid[y0 + 1][:, x0] * (1 - fx) + grid[y0 + 1][:, x1] * fx
    return top * (1 - fy) + low * fy


def clouds(width=1536, height=512):
    field = sum(
        noise(width, height, 4 * 2**i, 3 * 2**i) * 0.54**i for i in range(8)
    )
    field = (field - field.min()) / np.ptp(field)
    y = np.linspace(0, 1, height)[:, None]
    edge = np.clip(y / 0.15, 0, 1) * np.clip((1 - y) / 0.3, 0, 1)
    density = np.clip((field - 0.47) / 0.42, 0, 1) * edge
    # Light falls from above: cloud with more cloud over it is greyer.
    above = sum(np.roll(density, s, axis=0) for s in (8, 18, 30, 44)) / 4
    detail = noise(width, height, 48, 24) - 0.5 + (noise(width, height, 110, 50) - 0.5) * 0.6
    light = np.clip(1.03 - 0.3 * above + 0.1 * detail * density, 0, 1)
    rgb = np.dstack([light * 0.985, light * 0.99, light])
    out = np.dstack([np.clip(rgb, 0, 1), np.clip(density * 1.25, 0, 0.9)])
    Image.fromarray((out * 255).round().astype("uint8"), "RGBA").save(
        "assets/sky/clouds.webp", quality=82, alpha_quality=85, method=6
    )


village(sys.argv[1])
clouds()
