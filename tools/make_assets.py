#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460) do ARA 526:
a planta baixa em papel milimetrado com régua no topo, cômodos, bússola
e a fita métrica medindo a sala (quadros animados) com dados da demo."""
from PIL import Image, ImageDraw, ImageFont
import os

W, H = 820, 460
MONO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
MONO_B = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
RAIZ = os.path.join(os.path.dirname(__file__), "..", "assets")
AZUL = (29, 78, 107)
ESCURO = (20, 56, 77)
VERMELHO = (168, 50, 50)


def fonte(caminho, tamanho):
    return ImageFont.truetype(caminho, tamanho)


def cena(medida_frac=1.0):
    img = Image.new("RGB", (W, H), (234, 242, 245))
    d = ImageDraw.Draw(img, "RGBA")
    # papel milimetrado
    for x in range(0, W, 20):
        d.line([(x, 0), (x, H)], fill=(201, 221, 230))
    for y in range(0, H, 20):
        d.line([(0, y), (W, y)], fill=(201, 221, 230))
    # régua de madeira no topo
    d.rectangle([30, 18, 790, 52], fill=(243, 223, 174), outline=(138, 109, 59), width=2)
    for x in range(40, 790, 10):
        altura = 16 if (x - 40) % 50 == 0 else 9
        d.line([(x, 18), (x, 18 + altura)], fill=(74, 52, 25), width=2 if altura == 16 else 1)
    for i, x in enumerate(range(40, 790, 75)):
        d.text((x, 36), str(i * 10), font=fonte(MONO, 11), fill=(74, 52, 25))
    d.text((790, 34), "cm", font=fonte(MONO, 12), fill=(74, 52, 25), anchor="ra")
    # planta baixa
    d.rectangle([50, 86, 500, 396], outline=AZUL, width=6)
    d.line([(50, 250), (300, 250)], fill=AZUL, width=4)
    d.line([(300, 86), (300, 396)], fill=AZUL, width=4)
    d.line([(300, 240), (500, 240)], fill=AZUL, width=4)
    d.line([(400, 240), (400, 396)], fill=AZUL, width=4)
    # aberturas (janelas/portas) e arcos de porta
    d.rectangle([110, 82, 210, 92], fill=(234, 242, 245))
    d.rectangle([350, 82, 450, 92], fill=(234, 242, 245))
    d.arc([300, 195, 410, 305], start=270, end=360, fill=VERMELHO, width=2)
    d.arc([355, 300, 445, 390], start=90, end=180, fill=VERMELHO, width=2)
    comodos = [("SALA", "3,40 × 4,60", 90, 140), ("QUARTO 1", "3,10 × 3,80", 330, 140),
               ("COZINHA", "2,20 × 3,90", 90, 305), ("QUARTO 2", "", 308, 300),
               ("BANHO", "1,40×2,30", 408, 300)]
    for nome, cota, x, y in comodos:
        d.text((x, y), nome, font=fonte(MONO_B, 17 if len(nome) > 7 else 19), fill=ESCURO)
        if cota:
            d.text((x, y + 26), cota, font=fonte(MONO, 14), fill=(61, 100, 120))
    # fita métrica animada sobre a sala
    x0, x1, y = 60, 290, 222
    xm = x0 + (x1 - x0) * medida_frac
    d.rectangle([x0, y - 7, xm, y + 7], fill=(250, 204, 21), outline=(138, 109, 59), width=1)
    for x in range(x0 + 10, int(xm), 14):
        d.line([(x, y - 7), (x, y - 1)], fill=(74, 52, 25))
    d.rectangle([x0 - 12, y - 11, x0 + 2, y + 11], fill=(90, 90, 90))
    if medida_frac > 0.55:
        d.text(((x0 + xm) / 2, y - 26), "4,60 m", font=fonte(MONO_B, 15), fill=VERMELHO, anchor="ma")
    # cota inferior
    d.line([(50, 420), (500, 420)], fill=VERMELHO, width=2)
    d.line([(50, 412), (50, 428)], fill=VERMELHO, width=2)
    d.line([(500, 412), (500, 428)], fill=VERMELHO, width=2)
    d.text((275, 426), "8,50 m", font=fonte(MONO, 14), fill=VERMELHO, anchor="ma")
    # bússola
    cx, cy = 462, 132
    d.ellipse([cx - 22, cy - 22, cx + 22, cy + 22], outline=VERMELHO, width=2)
    d.polygon([(cx, cy - 20), (cx + 6, cy), (cx, cy + 20), (cx - 6, cy)], fill=VERMELHO)
    d.text((cx, cy - 42), "N", font=fonte(MONO_B, 15), fill=VERMELHO, anchor="ma")
    # tabela de medidas ao lado
    d.rectangle([528, 86, 790, 396], fill=(255, 255, 255, 190), outline=AZUL, width=3)
    d.text((546, 100), "ARA 526 · Imobiliário", font=fonte(MONO_B, 18), fill=ESCURO)
    d.text((546, 128), "ranking da demo (R$/m²)", font=fonte(MONO, 13), fill=(61, 100, 120))
    linhas = [("1º Casa Vila 140m²", "5.571", "95"), ("2º Apto Jardim 92m²", "6.630", "72"),
              ("3º Apto Centro 68m²", "6.176", "70"), ("4º Studio Metrô 34m²", "9.118", "44")]
    y = 162
    for nome, m2, nota in linhas:
        d.text((546, y), nome, font=fonte(MONO, 14.5), fill=ESCURO)
        d.text((546, y + 21), f"R$ {m2}/m²", font=fonte(MONO, 13.5), fill=(61, 100, 120))
        d.ellipse([728, y, 762, y + 34], outline=VERMELHO, width=2)
        d.text((745, y + 17), nota, font=fonte(MONO_B, 15), fill=VERMELHO, anchor="mm")
        y += 56
    d.text((546, 374), "escala 1:50 · local", font=fonte(MONO, 12.5), fill=(61, 100, 120))
    return img


def main():
    os.makedirs(RAIZ, exist_ok=True)
    cena(1.0).save(os.path.join(RAIZ, "print.png"))
    quadros = [cena(0.12 + i * 0.08) for i in range(12)]  # 0,12 → 1,00 sem repetir
    quadros[0].save(os.path.join(RAIZ, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=180, loop=0)
    print("assets gerados: print.png, demo.gif (12 quadros)")


if __name__ == "__main__":
    main()
