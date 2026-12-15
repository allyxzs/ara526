import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { imoveisDemo } from "../src/demo.ts";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";

let servidor: Server;
let base: string;

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${(servidor.address() as AddressInfo).port}`;
});
after(() => servidor.close());

test("health responde ok", async () => {
  const r = await fetch(base + "/api/health");
  const corpo = (await r.json()) as { agente: string; status: string };
  assert.equal(r.status, 200);
  assert.equal(corpo.agente, "ara526");
  assert.equal(corpo.status, "ok");
});

test("página é a planta baixa com régua", async () => {
  const html = await (await fetch(base + "/")).text();
  for (const esperado of ["planta", "regua", "QUARTO 1", "CARIMBO DE HONESTIDADE"]) {
    assert.ok(html.includes(esperado), `página sem ${esperado}`);
  }
});

test("POST /api/comparar ordena e POST /api/financiar simula", async () => {
  const r = await fetch(base + "/api/comparar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imoveis: imoveisDemo }),
  });
  const corpo = (await r.json()) as { ranking: { nome: string; nota: number }[] };
  assert.equal(r.status, 200);
  assert.match(corpo.ranking[0].nome, /Casa Vila/);

  const f = await fetch(base + "/api/financiar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ valor: 420000, entrada: 84000, taxaAnualPct: 10.5, meses: 360 }),
  });
  const fin = (await f.json()) as { price: { primeiraParcela: number }; sac: { totalJuros: number } };
  assert.equal(fin.price.primeiraParcela, 2955.14);
  assert.ok(fin.sac.totalJuros > 0);
});

test("comparar vazio dá 400 e rota desconhecida dá 404", async () => {
  const r = await fetch(base + "/api/comparar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imoveis: [] }),
  });
  assert.equal(r.status, 400);
  assert.equal((await fetch(base + "/nada")).status, 404);
});
