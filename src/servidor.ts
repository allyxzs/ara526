// servidor.ts — servidor local do ARA 526 (só 127.0.0.1).
import { createServer, type Server } from "node:http";
import { PAGINA } from "./pagina.ts";
import { dadosDemo } from "./demo.ts";
import {
  compararImoveis,
  simularFinanciamento,
  validarImovel,
  type Imovel,
} from "./imobiliario.ts";

export const PORTA_PADRAO = 5260;
export const VERSAO = "1.0.0";

function json(res: import("node:http").ServerResponse, status: number, corpo: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(corpo, null, 2) + "\n");
}

async function lerCorpo(req: import("node:http").IncomingMessage): Promise<string> {
  const partes: Buffer[] = [];
  let total = 0;
  for await (const parte of req) {
    total += (parte as Buffer).length;
    if (total > 512 * 1024) throw new Error("corpo grande demais");
    partes.push(parte as Buffer);
  }
  return Buffer.concat(partes).toString("utf-8");
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    try {
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(PAGINA);
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { status: "ok", agente: "ara526", nome: "Imobiliário", versao: VERSAO, porta: PORTA_PADRAO });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        json(res, 200, dadosDemo());
      } else if (req.method === "POST" && url.pathname === "/api/comparar") {
        const entrada = JSON.parse(await lerCorpo(req)) as { imoveis: Imovel[] };
        if (!Array.isArray(entrada.imoveis) || entrada.imoveis.length === 0) {
          json(res, 400, { erro: 'envie {"imoveis":[...]} com ao menos um imóvel' });
          return;
        }
        const erros = entrada.imoveis.flatMap((im) => validarImovel(im).map((e) => `${im.nome || "?"}: ${e}`));
        if (erros.length) {
          json(res, 400, { erro: erros.join("; ") });
          return;
        }
        json(res, 200, { ranking: compararImoveis(entrada.imoveis) });
      } else if (req.method === "POST" && url.pathname === "/api/financiar") {
        const e = JSON.parse(await lerCorpo(req)) as {
          valor: number; entrada: number; taxaAnualPct: number; meses: number;
        };
        json(res, 200, {
          price: simularFinanciamento(e.valor, e.entrada, e.taxaAnualPct, e.meses, "price"),
          sac: simularFinanciamento(e.valor, e.entrada, e.taxaAnualPct, e.meses, "sac"),
        });
      } else {
        json(res, 404, { erro: "rota não encontrada" });
      }
    } catch (erro) {
      json(res, 400, { erro: erro instanceof Error ? erro.message : String(erro) });
    }
  });
}

export function servir(porta = PORTA_PADRAO): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 526 Imobiliário — planta aberta em http://127.0.0.1:${porta}/ (só nesta máquina; Ctrl+C fecha)`);
  });
  return servidor;
}
