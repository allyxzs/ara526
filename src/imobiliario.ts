// imobiliario.ts — núcleo do ARA 526 Imobiliário.
//
// Compara imóveis com números de verdade: preço por m², custo mensal total
// (condomínio + IPTU), rendimento de aluguel, financiamento Price × SAC e
// nota ponderada. Tudo local, com dados que você digita — sem portal, sem
// anúncio ao vivo, sem fingir avaliação profissional.

export interface Imovel {
  nome: string;
  preco: number; // R$
  areaM2: number;
  quartos: number;
  banheiros: number;
  vagas: number;
  condominioMes: number; // R$/mês
  iptuAno: number; // R$/ano
  aluguelMes?: number; // aluguel estimado, se for para investir
}

export interface ImovelAvaliado extends Imovel {
  precoM2: number;
  custoMensal: number; // condomínio + IPTU/12
  custoAnualManter: number; // custoMensal * 12
  rendimentoAluguelPct: number | null; // aluguel anual / preço
  nota: number; // 0–100 ponderada dentro do conjunto comparado
  selos: string[];
}

function arredondar(v: number, casas = 2): number {
  const f = 10 ** casas;
  return Math.round(v * f) / f;
}

export function formatarReais(v: number): string {
  const neg = v < 0;
  const abs = Math.abs(v);
  const inteiro = Math.floor(abs);
  const centavos = Math.round((abs - inteiro) * 100);
  const digitos = String(centavos === 100 ? inteiro + 1 : inteiro);
  const grupos: string[] = [];
  let resto = digitos;
  while (resto.length > 3) {
    grupos.unshift(resto.slice(-3));
    resto = resto.slice(0, -3);
  }
  grupos.unshift(resto);
  const c = centavos === 100 ? 0 : centavos;
  return (neg ? "-" : "") + "R$ " + grupos.join(".") + "," + String(c).padStart(2, "0");
}

export function validarImovel(im: Imovel): string[] {
  const erros: string[] = [];
  if (!im.nome?.trim()) erros.push("nome vazio");
  if (!(im.preco > 0)) erros.push("preço deve ser positivo");
  if (!(im.areaM2 > 0)) erros.push("área deve ser positiva");
  if (im.quartos < 0 || im.banheiros < 0 || im.vagas < 0) erros.push("quartos/banheiros/vagas não podem ser negativos");
  if (im.condominioMes < 0 || im.iptuAno < 0) erros.push("condomínio/IPTU não podem ser negativos");
  return erros;
}

function mediana(valores: number[]): number {
  const ordenados = [...valores].sort((a, b) => a - b);
  const meio = Math.floor(ordenados.length / 2);
  return ordenados.length % 2 ? ordenados[meio] : (ordenados[meio - 1] + ordenados[meio]) / 2;
}

/**
 * Avalia e ordena os imóveis (melhor nota primeiro).
 * Nota = 45% preço/m² vs. mediana do conjunto + 20% custo mensal relativo
 * + 20% área + 15% quartos/vagas. É comparação dentro do conjunto, não
 * avaliação de mercado.
 */
export function compararImoveis(imoveis: Imovel[]): ImovelAvaliado[] {
  if (imoveis.length === 0) return [];
  const precosM2 = imoveis.map((im) => im.preco / im.areaM2);
  const medM2 = mediana(precosM2);
  const custos = imoveis.map((im) => im.condominioMes + im.iptuAno / 12);
  const maxCusto = Math.max(...custos, 1);
  const maxArea = Math.max(...imoveis.map((im) => im.areaM2), 1);
  const maxComodos = Math.max(...imoveis.map((im) => im.quartos + im.vagas), 1);

  const avaliados = imoveis.map((im, i) => {
    const precoM2 = precosM2[i];
    const custoMensal = custos[i];
    const notaPreco = Math.max(0, Math.min(100, 100 - ((precoM2 - medM2) / medM2) * 100));
    const notaCusto = 100 - (custoMensal / maxCusto) * 100;
    const notaArea = (im.areaM2 / maxArea) * 100;
    const notaComodos = ((im.quartos + im.vagas) / maxComodos) * 100;
    const nota = Math.round(notaPreco * 0.45 + notaCusto * 0.2 + notaArea * 0.2 + notaComodos * 0.15);
    const selos: string[] = [];
    if (precoM2 === Math.min(...precosM2)) selos.push("menor R$/m²");
    if (custoMensal === Math.min(...custos)) selos.push("menor custo mensal");
    if (im.areaM2 === maxArea) selos.push("maior área");
    return {
      ...im,
      precoM2: arredondar(precoM2),
      custoMensal: arredondar(custoMensal),
      custoAnualManter: arredondar(custoMensal * 12),
      rendimentoAluguelPct: im.aluguelMes ? arredondar(((im.aluguelMes * 12) / im.preco) * 100) : null,
      nota,
      selos,
    };
  });
  return avaliados.sort((a, b) => b.nota - a.nota || a.precoM2 - b.precoM2);
}

// --- Financiamento: Price × SAC --------------------------------------------

export interface Simulacao {
  sistema: "price" | "sac";
  valorFinanciado: number;
  meses: number;
  taxaMensalPct: number;
  primeiraParcela: number;
  ultimaParcela: number;
  totalPago: number;
  totalJuros: number;
}

/** Simula amortização Price (parcela fixa) ou SAC (amortização constante). */
export function simularFinanciamento(
  valorImovel: number,
  entrada: number,
  taxaAnualPct: number,
  meses: number,
  sistema: "price" | "sac",
): Simulacao {
  if (!(valorImovel > 0)) throw new Error("valor do imóvel deve ser positivo");
  if (entrada < 0 || entrada >= valorImovel) throw new Error("entrada deve ser menor que o valor do imóvel");
  if (!(meses > 0) || !Number.isInteger(meses)) throw new Error("meses deve ser inteiro positivo");
  if (taxaAnualPct < 0) throw new Error("taxa não pode ser negativa");
  const principal = valorImovel - entrada;
  const i = Math.pow(1 + taxaAnualPct / 100, 1 / 12) - 1; // taxa mensal equivalente
  let saldo = principal;
  let totalPago = 0;
  let primeira = 0;
  let ultima = 0;
  const parcelaPrice = i === 0 ? principal / meses : (principal * i) / (1 - Math.pow(1 + i, -meses));
  const amortSAC = principal / meses;
  for (let m = 1; m <= meses; m++) {
    const juros = saldo * i;
    const parcela = sistema === "price" ? parcelaPrice : amortSAC + juros;
    const amortizacao = parcela - juros;
    saldo = Math.max(0, saldo - amortizacao);
    totalPago += parcela;
    if (m === 1) primeira = parcela;
    ultima = parcela;
  }
  return {
    sistema,
    valorFinanciado: arredondar(principal),
    meses,
    taxaMensalPct: arredondar(i * 100, 4),
    primeiraParcela: arredondar(primeira),
    ultimaParcela: arredondar(ultima),
    totalPago: arredondar(totalPago),
    totalJuros: arredondar(totalPago - principal),
  };
}

/** Comprometimento da renda: parcela / renda mensal, com a régua dos 30%. */
export function comprometimentoRenda(parcela: number, rendaMensal: number): { pct: number; nivel: string } {
  if (!(rendaMensal > 0)) throw new Error("renda deve ser positiva");
  const pct = arredondar((parcela / rendaMensal) * 100, 1);
  const nivel = pct <= 30 ? "dentro da régua dos 30%" : pct <= 40 ? "apertado (30–40% da renda)" : "acima de 40% da renda — risco alto";
  return { pct, nivel };
}

/** Comprar × alugar em N anos, sem valorização inventada: só fluxo de caixa. */
export function comprarVsAlugar(op: {
  preco: number;
  entrada: number;
  taxaAnualPct: number;
  mesesFinanciamento: number;
  custoMensalManter: number;
  aluguelMes: number;
  anos: number;
}): { custoComprar: number; custoAlugar: number; diferenca: number; nota: string } {
  const sim = simularFinanciamento(op.preco, op.entrada, op.taxaAnualPct, op.mesesFinanciamento, "price");
  const meses = op.anos * 12;
  const parcelasPagas = sim.primeiraParcela * Math.min(meses, op.mesesFinanciamento);
  const custoComprar = arredondar(op.entrada + parcelasPagas + op.custoMensalManter * meses);
  const custoAlugar = arredondar(op.aluguelMes * meses);
  return {
    custoComprar,
    custoAlugar,
    diferenca: arredondar(custoComprar - custoAlugar),
    nota: "Fluxo de caixa puro: não inclui valorização do imóvel, reajuste do aluguel nem custo de oportunidade da entrada.",
  };
}
