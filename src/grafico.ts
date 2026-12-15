// grafico.ts — SVG determinístico: R$/m² e nota dos imóveis da demo.
import { dadosDemo } from "./demo.ts";
import { formatarReais } from "./imobiliario.ts";

export function gerarGrafico(): string {
  const { ranking } = dadosDemo();
  const maxM2 = Math.max(...ranking.map((r) => r.precoM2));
  const cores = ["#1d4e6b", "#2e7d9b", "#b07d2b", "#a83232"];
  const partes: string[] = [];
  partes.push('<svg xmlns="http://www.w3.org/2000/svg" width="820" height="440" viewBox="0 0 820 440">');
  partes.push('<rect width="820" height="440" fill="#eaf2f5"/>');
  // grade de papel milimetrado
  for (let x = 40; x <= 780; x += 20) partes.push(`<line x1="${x}" y1="30" x2="${x}" y2="400" stroke="#c9dde6" stroke-width="1"/>`);
  for (let y = 30; y <= 400; y += 20) partes.push(`<line x1="40" y1="${y}" x2="780" y2="${y}" stroke="#c9dde6" stroke-width="1"/>`);
  partes.push('<rect x="40" y="30" width="740" height="370" fill="none" stroke="#1d4e6b" stroke-width="2.5"/>');
  partes.push('<text x="64" y="72" font-family="Courier New,monospace" font-size="23" fill="#14384d">ARA 526 · Preço por m² na planta</text>');
  partes.push('<text x="64" y="96" font-family="Courier New,monospace" font-size="13.5" fill="#3d6478">quatro imóveis fictícios da demo · barra = R$/m² · selo = nota do conjunto</text>');
  ranking.forEach((im, i) => {
    const y = 130 + i * 66;
    const largura = Math.round((im.precoM2 / maxM2) * 420);
    const nome = im.nome.replace(" (fictício)", "").replace(" (fictícia)", "");
    partes.push(`<text x="64" y="${y + 20}" font-family="Courier New,monospace" font-size="15" fill="#14384d">${nome}</text>`);
    partes.push(`<rect x="300" y="${y}" width="${largura}" height="26" fill="${cores[i]}" opacity="0.85"/>`);
    partes.push(`<text x="${308 + largura}" y="${y + 19}" font-family="Courier New,monospace" font-size="14.5" fill="#14384d">${formatarReais(im.precoM2)}/m²</text>`);
    partes.push(`<circle cx="742" cy="${y + 13}" r="17" fill="none" stroke="#a83232" stroke-width="2"/>`);
    partes.push(`<text x="742" y="${y + 19}" text-anchor="middle" font-family="Courier New,monospace" font-size="15" fill="#a83232">${im.nota}</text>`);
  });
  partes.push('<text x="64" y="392" font-family="Courier New,monospace" font-size="12.5" fill="#3d6478">escala: régua do conjunto digitado — não é avaliação de mercado</text>');
  partes.push("</svg>");
  return partes.join("\n") + "\n";
}
