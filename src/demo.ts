// demo.ts — quatro imóveis fictícios, financiamento e comprar×alugar fixos.
import {
  compararImoveis,
  simularFinanciamento,
  comprometimentoRenda,
  comprarVsAlugar,
  formatarReais,
  type Imovel,
} from "./imobiliario.ts";

export const imoveisDemo: Imovel[] = [
  { nome: "Apto Centro 68m² (fictício)", preco: 420000, areaM2: 68, quartos: 2, banheiros: 1, vagas: 1, condominioMes: 650, iptuAno: 1800, aluguelMes: 2100 },
  { nome: "Apto Jardim 92m² (fictício)", preco: 610000, areaM2: 92, quartos: 3, banheiros: 2, vagas: 2, condominioMes: 980, iptuAno: 2600, aluguelMes: 2900 },
  { nome: "Casa Vila 140m² (fictícia)", preco: 780000, areaM2: 140, quartos: 3, banheiros: 2, vagas: 2, condominioMes: 0, iptuAno: 3400, aluguelMes: 3400 },
  { nome: "Studio Perto do Metrô 34m² (fictício)", preco: 310000, areaM2: 34, quartos: 1, banheiros: 1, vagas: 0, condominioMes: 520, iptuAno: 950, aluguelMes: 1750 },
];

export function dadosDemo() {
  const ranking = compararImoveis(imoveisDemo);
  const price = simularFinanciamento(420000, 84000, 10.5, 360, "price");
  const sac = simularFinanciamento(420000, 84000, 10.5, 360, "sac");
  const renda = comprometimentoRenda(price.primeiraParcela, 12000);
  const vs = comprarVsAlugar({
    preco: 420000, entrada: 84000, taxaAnualPct: 10.5, mesesFinanciamento: 360,
    custoMensalManter: ranking.find((r) => r.nome.startsWith("Apto Centro"))!.custoMensal,
    aluguelMes: 2100, anos: 10,
  });
  return { ranking, price, sac, renda, vs };
}

export function relatorioDemo(): string {
  const { ranking, price, sac, renda, vs } = dadosDemo();
  const linhas: string[] = [];
  linhas.push("ARA 526 — Imobiliário · planta baixa da demonstração");
  linhas.push("Quatro imóveis fictícios medidos com a régua (sem portal, sem anúncio ao vivo).");
  linhas.push("");
  ranking.forEach((im, i) => {
    linhas.push(
      `${i + 1}º ${im.nome} — nota ${im.nota}/100${im.selos.length ? " · " + im.selos.join(", ") : ""}`,
    );
    linhas.push(
      `   ${formatarReais(im.preco)} · ${im.areaM2} m² · ${formatarReais(im.precoM2)}/m² · ${im.quartos}q ${im.banheiros}b ${im.vagas} vaga(s)`,
    );
    linhas.push(
      `   manter: ${formatarReais(im.custoMensal)}/mês (condomínio + IPTU) · aluguel rende ${im.rendimentoAluguelPct!.toFixed(2).replace(".", ",")}% ao ano`,
    );
  });
  linhas.push("");
  linhas.push("Financiamento do Apto Centro: R$ 420.000,00, entrada de R$ 84.000,00 (20%), 10,5% ao ano, 360 meses");
  linhas.push(
    `   Price: parcela fixa de ${formatarReais(price.primeiraParcela)} · juros totais ${formatarReais(price.totalJuros)}`,
  );
  linhas.push(
    `   SAC:   primeira ${formatarReais(sac.primeiraParcela)} → última ${formatarReais(sac.ultimaParcela)} · juros totais ${formatarReais(sac.totalJuros)}`,
  );
  linhas.push(
    `   Parcela Price sobre renda de R$ 12.000,00: ${renda.pct.toFixed(1).replace(".", ",")}% — ${renda.nivel}.`,
  );
  linhas.push("");
  linhas.push("Comprar × alugar o mesmo apto em 10 anos (fluxo de caixa puro):");
  linhas.push(`   comprar: ${formatarReais(vs.custoComprar)} · alugar: ${formatarReais(vs.custoAlugar)} · diferença ${formatarReais(vs.diferenca)}`);
  linhas.push("   " + vs.nota);
  linhas.push("");
  linhas.push("Honestidade da régua: nota compara dentro do conjunto digitado; não é avaliação profissional nem recomendação de compra.");
  return linhas.join("\n") + "\n";
}
