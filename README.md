<p align="center">
  <img src="assets/logo.svg" width="120" alt="Planta baixa em papel milimetrado com régua de madeira e selo 526">
</p>

<h1 align="center">ARA 526 — Imobiliário</h1>

<p align="center"><em>A planta baixa desenhada à mão, com a régua do preço por metro quadrado.</em></p>

<p align="center">
  <img src="assets/demo.gif" width="820" alt="A fita métrica amarela mede a sala da planta baixa enquanto o ranking dos imóveis aparece ao lado">
</p>

<p align="center">
  <img src="assets/print.png" width="820" alt="Planta baixa com régua no topo, cômodos cotados, bússola e a tabela de medidas com notas 95, 72, 70 e 44">
</p>

O **Imobiliário** é o agente **526** da família ARA de agentes de domínio:
uma planta baixa local para **buscar com critério, comparar e avaliar**
imóveis com os números que você digita — sem portal, sem anúncio ao vivo,
sem fingir avaliação profissional. Para cada imóvel ele mede preço por m²,
custo mensal de manter (condomínio + IPTU/12), rendimento de aluguel e uma
nota ponderada dentro do conjunto comparado (45% preço/m² contra a mediana,
20% custo mensal, 20% área, 15% quartos+vagas). E passa a régua no
financiamento: **Price × SAC** lado a lado, comprometimento de renda e
comprar × alugar em fluxo de caixa puro.

TypeScript só com a biblioteca padrão do Node 22+ (type stripping nativo),
zero dependências, sem nuvem, sem conta, sem telemetria.

## A demonstração (determinística, offline)

`./bin/ara526 demo` mede quatro imóveis **fictícios** e imprime sempre os
mesmos valores:

| # | Imóvel fictício | Nota | Preço | R$/m² | Manter/mês | Aluguel rende |
|---|---|---|---|---|---|---|
| 1º | Casa Vila 140m² | **95/100** | R$ 780.000,00 | R$ 5.571,43 | R$ 283,33 | 5,23%/ano |
| 2º | Apto Jardim 92m² | **72/100** | R$ 610.000,00 | R$ 6.630,43 | R$ 1.196,67 | 5,70%/ano |
| 3º | Apto Centro 68m² | **70/100** | R$ 420.000,00 | R$ 6.176,47 | R$ 800,00 | 6,00%/ano |
| 4º | Studio Perto do Metrô 34m² | **44/100** | R$ 310.000,00 | R$ 9.117,65 | R$ 599,17 | 6,77%/ano |

Financiamento do Apto Centro (R$ 420.000,00, entrada de 20%, 10,5% ao ano,
360 meses): **Price** com parcela fixa de **R$ 2.955,14** e juros totais de
R$ 727.852,04; **SAC** de R$ 3.740,67 até R$ 941,13, com juros de
R$ 506.723,48 — R$ 221.128,56 a menos. A parcela Price compromete 24,6% de
uma renda de R$ 12.000,00 (dentro da régua dos 30%). Comprar × alugar em 10
anos: R$ 534.616,80 × R$ 252.000,00 em fluxo de caixa puro (sem valorização
inventada — a nota de honestidade vai junto no relatório).

<p align="center">
  <img src="assets/grafico.svg" width="820" alt="Gráfico gerado pelo próprio agente: barras de preço por metro quadrado e notas dos quatro imóveis da demo">
</p>

## Como rodar

Requer Node 22.18+ (sem build, sem `npm install`).

```sh
./bin/ara526 demo                                # a planta da demonstração
./bin/ara526 comparar exemplo/imoveis-exemplo.json
./bin/ara526 financiar 420000 84000 10.5 360     # Price × SAC
./bin/ara526 grafico assets/grafico.svg          # regenera o gráfico (byte a byte)
./bin/ara526 serve                               # planta web local
```

O arquivo de comparação é uma lista JSON com `nome`, `preco`, `areaM2`,
`quartos`, `banheiros`, `vagas`, `condominioMes`, `iptuAno` e, se quiser,
`aluguelMes` — veja `exemplo/imoveis-exemplo.json`.

## Interface web — a planta baixa

`./bin/ara526 serve` abre **http://127.0.0.1:5260/** (só localhost): papel
milimetrado, régua de madeira no topo, planta com cômodos cotados, arcos de
porta e bússola. A tabela de medidas mostra o ranking da demo; o formulário
"Medir um imóvel seu" coloca o seu candidato na planta e recalcula o
ranking na hora, e o painel Price × SAC simula o financiamento com os seus
números.

## API JSON (local)

| Rota | O que devolve |
|---|---|
| `GET /api/health` | `{"status":"ok","agente":"ara526",...}` |
| `GET /api/demo` | ranking, Price, SAC, renda e comprar × alugar da demo |
| `POST /api/comparar` | `{"imoveis":[...]}` → ranking avaliado |
| `POST /api/financiar` | `{"valor":420000,"entrada":84000,"taxaAnualPct":10.5,"meses":360}` → Price e SAC |

## Honestidade da régua

- A **nota compara dentro do conjunto digitado** — trocar os concorrentes
  muda a nota. Não é avaliação de mercado nem recomendação de compra.
- O financiamento usa a taxa mensal equivalente à anual e amortização
  Price/SAC clássica, **sem seguros, taxas administrativas ou TR** — o
  contrato real do banco terá esses itens.
- Comprar × alugar é fluxo de caixa puro: sem valorização do imóvel, sem
  reajuste de aluguel e sem custo de oportunidade da entrada.
- Confira matrícula, dívidas e o imóvel pessoalmente antes de qualquer
  decisão; a planta ajuda a medir, não a assinar.

## Testes

```sh
make test    # node --test tests/*.test.ts (14 testes: núcleo, demo, servidor)
make check   # testes + gráfico regenerado idêntico byte a byte + demo
make assets  # regenera print.png e demo.gif (Python + PIL)
```

## Privacidade

Tudo roda em `127.0.0.1`, sem dependências externas e sem enviar seus
números para lugar nenhum. A régua é sua; a planta também.

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
