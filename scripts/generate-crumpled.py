"""Gera textures/crumpled.avif: papel amassado, sem emenda, com fundo transparente.

    pip install numpy scipy 'pillow>=11.3'
    python3 packages/stageui/scripts/generate-crumpled.py

O relevo soma camadas de facetas que se encontram em vincos, do amasso grande
ao pequeno, e é iluminado de cima à esquerda. Tudo é periódico: o ladrilho
repete sem emenda.
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

N = 720
# Parte da folha em sombra; o resto recebe luz.
PIVOT = 0.5
rng = np.random.default_rng(27)
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)


def blur(a, s):
    return gaussian_filter(a, s, mode="wrap")


def noise(s):
    n = blur(rng.standard_normal((N, N)).astype(np.float32), s)
    return n / n.std()


def folds(cells, warp, seed_weight=0.5):
    """Facetas que se encontram em vincos: distância² ao ponto mais próximo, com
    um peso por ponto (diagrama de potências). Contínua e periódica."""
    wx, wy = xx + noise(34) * warp, yy + noise(34) * warp
    size = N / np.sqrt(cells)
    pts = rng.random((cells, 2)) * N
    weight = rng.random(cells) * seed_weight * size**2
    low = np.full((N, N), 1e9, np.float32)
    for (px, py), w in zip(pts, weight):
        dx = (wx - px + N / 2) % N - N / 2
        dy = (wy - py + N / 2) % N - N / 2
        low = np.minimum(low, dx * dx + dy * dy + w)
    return low / size


h = 0.5 * folds(12, 10) - 0.62 * folds(30, 8) + 0.6 * folds(80, 5) - 0.46 * folds(210, 3) + 0.24 * folds(560, 2)
h = 0.8 * blur(h, 0.8) + 0.2 * blur(h, 4)
gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / 2
gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) / 2
light = gx * 0.62 + gy * 0.78
light -= blur(light, 60)  # sem manchas grandes, que denunciam a repetição
light = np.tanh(light / light.std() * 0.55)
light -= np.quantile(light, PIVOT)
# Sombra quente e luz branca, cada uma com a própria transparência: serve para
# qualquer fundo sem mix-blend-mode. AVIF porque comprime o alfa com perda.
shade = light < 0
alpha = np.where(shade, -light / -light.min(), light / light.max())
alpha = np.clip(alpha, 0, 1) * 255
rgb = np.where(shade[..., None], (44, 32, 16), (255, 255, 255))
img = np.dstack([rgb, alpha]).astype(np.uint8)
out = Path(__file__).resolve().parent.parent / "textures" / "crumpled.avif"
Image.fromarray(img, "RGBA").save(out, quality=55, speed=2)
print(out, out.stat().st_size, "bytes")
