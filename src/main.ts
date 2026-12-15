// main.ts — CLI do ARA 526 Imobiliário (planta baixa com régua, local).
import { readFileSync, writeFileSync } from "node:fs";
import { relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
import {
  compararImoveis,
  simularFinanciamento,
  validarImovel,
  formatarReais,
  type Imovel,
} from "./imobiliario.ts";

const AJUDA = `ARA 526 · Imobiliário ${VERSAO}
A planta baixa desenhada à mão, com a régua do preço por metro quadrado.

Uso:
  ./bin/ara526 demo                    quatro imóveis fictícios comparados
  ./bin/ara526 comparar arquivo.json   compara os imóveis do arquivo (lista JSON)
  ./bin/ara526 financiar 420000 84000 10.5 360
                                       Price × SAC: valor, entrada, taxa %/ano, meses
  ./bin/ara526 serve [--porta 5260]    planta web em http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara526 grafico [arquivo]       SVG determinístico de R$/m²
  ./bin/ara526 --version               mostra a versão
  ./bin/ara526 --help                  esta ajuda

Tudo local: nenhum portal, nenhum anúncio ao vivo — os números são os que
você digita. A nota compara dentro do conjunto; não é avaliação profissional.
`;

function numero(texto: string | undefined, nome: string): number {
  const v = Number(String(texto ?? "").replace(",", "."));
  if (!Number.isFinite(v)) throw new Error(`${nome} inválido: ${texto}`);
  return v;
}

const args = process.argv.slice(2);
const comando = args[0] ?? "help";

try {
  if (comando === "help" || comando === "--help" || comando === "-h" || comando === "ajuda") {
    process.stdout.write(AJUDA);
  } else if (comando === "--version" || comando === "-v" || comando === "versao") {
    console.log(`ARA 526 Imobiliário ${VERSAO}`);
  } else if (comando === "demo") {
    process.stdout.write(relatorioDemo());
  } else if (comando === "grafico") {
    const destino = args[1];
    if (destino) {
      writeFileSync(destino, gerarGrafico());
      console.log("gráfico gravado em " + destino);
    } else {
      process.stdout.write(gerarGrafico());
    }
  } else if (comando === "comparar") {
    if (!args[1]) throw new Error("informe o arquivo JSON com a lista de imóveis");
    const imoveis = JSON.parse(readFileSync(args[1], "utf-8")) as Imovel[];
    const erros = imoveis.flatMap((im) => validarImovel(im).map((e) => `${im.nome || "?"}: ${e}`));
    if (erros.length) throw new Error(erros.join("; "));
    for (const [i, im] of compararImoveis(imoveis).entries()) {
      console.log(
        `${i + 1}º ${im.nome} — nota ${im.nota}/100 · ${formatarReais(im.precoM2)}/m² · manter ${formatarReais(im.custoMensal)}/mês` +
          (im.selos.length ? " · " + im.selos.join(", ") : ""),
      );
    }
  } else if (comando === "financiar") {
    const [valor, entrada, taxa, meses] = [
      numero(args[1], "valor"), numero(args[2], "entrada"),
      numero(args[3], "taxa"), numero(args[4], "meses"),
    ];
    for (const sistema of ["price", "sac"] as const) {
      const s = simularFinanciamento(valor, entrada, taxa, meses, sistema);
      console.log(
        `${sistema.toUpperCase()}: financiado ${formatarReais(s.valorFinanciado)} · primeira ${formatarReais(s.primeiraParcela)} · ` +
          `última ${formatarReais(s.ultimaParcela)} · juros totais ${formatarReais(s.totalJuros)} · total pago ${formatarReais(s.totalPago)}`,
      );
    }
  } else if (comando === "serve" || comando === "servir") {
    const idx = args.indexOf("--porta");
    servir(idx >= 0 ? numero(args[idx + 1], "porta") : PORTA_PADRAO);
  } else {
    console.error(`comando desconhecido "${comando}"\n`);
    process.stdout.write(AJUDA);
    process.exit(2);
  }
} catch (erro) {
  console.error("erro:", erro instanceof Error ? erro.message : String(erro));
  process.exit(1);
}
