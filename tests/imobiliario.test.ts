import { test } from "node:test";
import assert from "node:assert/strict";
import {
  compararImoveis,
  simularFinanciamento,
  comprometimentoRenda,
  comprarVsAlugar,
  formatarReais,
  validarImovel,
} from "../src/imobiliario.ts";
import { dadosDemo, relatorioDemo, imoveisDemo } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("ranking da demo: Casa Vila lidera com 95 e três selos", () => {
  const { ranking } = dadosDemo();
  assert.equal(ranking.length, 4);
  assert.match(ranking[0].nome, /Casa Vila/);
  assert.equal(ranking[0].nota, 95);
  assert.equal(ranking[0].selos.length, 3);
  assert.equal(ranking[0].precoM2, 5571.43);
  assert.equal(ranking[3].nota, 44);
  for (let i = 1; i < ranking.length; i++) assert.ok(ranking[i - 1].nota >= ranking[i].nota);
});

test("custo mensal soma condomínio e IPTU/12", () => {
  const [im] = compararImoveis([
    { nome: "x", preco: 300000, areaM2: 60, quartos: 2, banheiros: 1, vagas: 1, condominioMes: 600, iptuAno: 2400 },
  ]);
  assert.equal(im.custoMensal, 800);
  assert.equal(im.custoAnualManter, 9600);
  assert.equal(im.rendimentoAluguelPct, null);
});

test("Price: parcela fixa confere com a fórmula", () => {
  const s = simularFinanciamento(420000, 84000, 10.5, 360, "price");
  assert.equal(s.valorFinanciado, 336000);
  assert.equal(s.primeiraParcela, 2955.14);
  assert.equal(s.primeiraParcela, s.ultimaParcela);
  assert.equal(s.totalJuros, 727852.04);
});

test("SAC: parcela cai e juros são menores que no Price", () => {
  const sac = simularFinanciamento(420000, 84000, 10.5, 360, "sac");
  const price = simularFinanciamento(420000, 84000, 10.5, 360, "price");
  assert.equal(sac.primeiraParcela, 3740.67);
  assert.equal(sac.ultimaParcela, 941.13);
  assert.ok(sac.totalJuros < price.totalJuros);
});

test("taxa zero: Price e SAC coincidem sem juros", () => {
  const p = simularFinanciamento(120000, 20000, 0, 10, "price");
  const s = simularFinanciamento(120000, 20000, 0, 10, "sac");
  assert.equal(p.primeiraParcela, 10000);
  assert.equal(p.totalJuros, 0);
  assert.equal(s.totalPago, p.totalPago);
});

test("financiamento rejeita entradas inválidas", () => {
  assert.throws(() => simularFinanciamento(100000, 100000, 10, 12, "price"));
  assert.throws(() => simularFinanciamento(100000, 0, 10, 0, "sac"));
  assert.throws(() => simularFinanciamento(-1, 0, 10, 12, "price"));
});

test("comprometimento de renda usa a régua dos 30%", () => {
  const ok = comprometimentoRenda(2955.14, 12000);
  assert.equal(ok.pct, 24.6);
  assert.match(ok.nivel, /30%/);
  assert.match(comprometimentoRenda(6000, 12000).nivel, /risco alto/);
});

test("comprar × alugar em 10 anos bate com a demo", () => {
  const { vs } = dadosDemo();
  assert.equal(vs.custoComprar, 534616.8);
  assert.equal(vs.custoAlugar, 252000);
  assert.equal(vs.diferenca, 282616.8);
  assert.match(vs.nota, /valorização/);
});

test("formatarReais e validação", () => {
  assert.equal(formatarReais(1234567.89), "R$ 1.234.567,89");
  assert.equal(formatarReais(5571.43), "R$ 5.571,43");
  assert.ok(validarImovel({ nome: "", preco: -1, areaM2: 0, quartos: 0, banheiros: 0, vagas: 0, condominioMes: 0, iptuAno: 0 }).length >= 3);
  assert.deepEqual(validarImovel(imoveisDemo[0]), []);
});

test("demo e gráfico são determinísticos", () => {
  assert.equal(relatorioDemo(), relatorioDemo());
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.match(relatorioDemo(), /não é avaliação profissional/);
});
