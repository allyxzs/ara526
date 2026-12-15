// pagina.ts — a planta baixa: papel milimetrado azulado, régua no topo,
// cômodos desenhados à mão e a tabela de medidas do corretor honesto.

export const PAGINA = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 526 · Imobiliário — planta baixa com régua</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; min-height:100vh; font-family:"Courier New", Courier, monospace; color:#14384d;
    background:
      repeating-linear-gradient(0deg, transparent 0 23px, rgba(29,78,107,.13) 23px 24px),
      repeating-linear-gradient(90deg, transparent 0 23px, rgba(29,78,107,.13) 23px 24px),
      linear-gradient(160deg,#eef6f9,#dcebf1);
    padding:26px 14px 56px; }
  .prancha { max-width:1020px; margin:0 auto; position:relative; }
  .regua { height:34px; border:2px solid #8a6d3b; border-radius:3px; margin-bottom:18px;
    background:
      repeating-linear-gradient(90deg, #4a3419 0 2px, transparent 2px 50px),
      repeating-linear-gradient(90deg, rgba(74,52,25,.55) 0 1px, transparent 1px 10px),
      linear-gradient(#f3dfae,#e7cd8d);
    background-size:100% 16px, 100% 9px, 100% 100%; background-repeat:no-repeat; background-position:top left;
    display:flex; align-items:flex-end; justify-content:space-between; padding:0 8px 3px;
    font-size:11px; color:#4a3419; box-shadow:0 3px 8px rgba(20,56,77,.25); }
  h1 { margin:0; font-size:33px; letter-spacing:.02em; }
  .slogan { margin:4px 0 2px; font-style:italic; }
  .escala { font-size:12.5px; color:#3d6478; margin-bottom:16px; }
  .desenho { display:grid; grid-template-columns: 1.25fr 1fr; gap:18px; }
  @media (max-width:820px){ .desenho{grid-template-columns:1fr} }
  .folha { background:rgba(255,255,255,.72); border:2.5px solid #1d4e6b; border-radius:2px;
    padding:18px 20px; box-shadow:4px 5px 0 rgba(29,78,107,.18); }
  .folha h2 { margin:0 0 12px; font-size:17px; text-transform:uppercase; letter-spacing:.12em;
    border-bottom:2px solid #1d4e6b; padding-bottom:6px; }
  .cota { font-size:12px; color:#3d6478; }
  table { width:100%; border-collapse:collapse; font-size:13.5px; }
  th, td { border-bottom:1px dashed #7fa6ba; padding:6px 6px; text-align:left; vertical-align:top; }
  th { text-transform:uppercase; font-size:11.5px; letter-spacing:.08em; }
  .nota { display:inline-block; border:2px solid #a83232; color:#a83232; border-radius:50%;
    width:34px; height:34px; line-height:31px; text-align:center; font-weight:bold; transform:rotate(-6deg); }
  .selo { background:#fdf3d8; border:1px solid #b07d2b; color:#7a5510; border-radius:10px;
    padding:1px 8px; font-size:11.5px; white-space:nowrap; }
  label { display:block; font-size:11.5px; text-transform:uppercase; letter-spacing:.08em; margin:8px 0 3px; }
  input { width:100%; font-family:inherit; font-size:14px; padding:7px 9px; color:#14384d;
    border:1.5px solid #1d4e6b; border-radius:2px; background:rgba(255,255,255,.85); }
  .grade2 { display:grid; grid-template-columns:1fr 1fr; gap:0 14px; }
  button { font-family:inherit; cursor:pointer; margin-top:14px; background:#1d4e6b; color:#eef6f9;
    border:2px solid #14384d; border-radius:2px; padding:9px 18px; font-size:14px; letter-spacing:.05em; }
  button:hover { background:#2e7d9b; }
  .resultado { margin-top:14px; font-size:14px; line-height:1.7; white-space:pre-line; }
  .carimbo { margin-top:18px; border:2.5px solid #a83232; color:#8e2626; border-radius:4px;
    padding:10px 14px; transform:rotate(-.6deg); background:rgba(255,255,255,.55); font-size:13.5px; }
  .rodape { text-align:center; color:#3d6478; font-size:12.5px; margin-top:20px; }
  svg text { font-family:"Courier New",monospace; }
</style>
</head>
<body>
<div class="prancha">
  <div class="regua"><span>0</span><span>10</span><span>20</span><span>30</span><span>40</span><span>50</span><span>60</span><span>70</span><span>80</span><span>90</span><span>100 cm · régua do R$/m²</span></div>
  <h1>ARA 526 · Imobiliário</h1>
  <p class="slogan">A planta baixa desenhada à mão, com a régua do preço por metro quadrado.</p>
  <p class="escala">ESCALA 1:50 · PRANCHA 526 · DESENHO LOCAL — NENHUM PORTAL, NENHUM ANÚNCIO AO VIVO · 127.0.0.1:5260</p>

  <div class="desenho">
    <section class="folha">
      <h2>Planta do imóvel-modelo</h2>
      <svg viewBox="0 0 460 330" width="100%" role="img" aria-label="Planta baixa desenhada à mão com sala, quartos, cozinha e banheiro">
        <rect x="20" y="20" width="420" height="290" fill="none" stroke="#1d4e6b" stroke-width="5"/>
        <line x1="20" y1="180" x2="250" y2="180" stroke="#1d4e6b" stroke-width="3"/>
        <line x1="250" y1="20" x2="250" y2="310" stroke="#1d4e6b" stroke-width="3"/>
        <line x1="250" y1="165" x2="440" y2="165" stroke="#1d4e6b" stroke-width="3"/>
        <line x1="345" y1="165" x2="345" y2="310" stroke="#1d4e6b" stroke-width="3"/>
        <path d="M 250 180 A 55 55 0 0 1 305 125" fill="none" stroke="#a83232" stroke-width="1.6" stroke-dasharray="4 3"/>
        <path d="M 345 240 A 45 45 0 0 0 300 285" fill="none" stroke="#a83232" stroke-width="1.6" stroke-dasharray="4 3"/>
        <rect x="60" y="20" width="90" height="7" fill="#eef6f9"/><rect x="300" y="20" width="90" height="7" fill="#eef6f9"/>
        <rect x="440" y="210" width="7" height="70" fill="#eef6f9"/>
        <text x="70" y="95" font-size="17" fill="#14384d">SALA</text>
        <text x="70" y="117" font-size="12" fill="#3d6478">3,40 × 4,60</text>
        <text x="290" y="85" font-size="17" fill="#14384d">QUARTO 1</text>
        <text x="290" y="107" font-size="12" fill="#3d6478">3,10 × 3,80</text>
        <text x="60" y="240" font-size="17" fill="#14384d">COZINHA</text>
        <text x="60" y="262" font-size="12" fill="#3d6478">2,20 × 3,90</text>
        <text x="262" y="228" font-size="15" fill="#14384d">QUARTO 2</text>
        <text x="362" y="228" font-size="15" fill="#14384d">BANHO</text>
        <text x="362" y="250" font-size="12" fill="#3d6478">1,40 × 2,30</text>
        <g transform="translate(408,52)">
          <circle r="21" fill="none" stroke="#a83232" stroke-width="1.6"/>
          <path d="M0,-19 L5,0 L0,19 L-5,0 Z" fill="#a83232"/>
          <text x="-4" y="-26" font-size="13" fill="#a83232">N</text>
        </g>
        <line x1="20" y1="326" x2="440" y2="326" stroke="#a83232" stroke-width="1.4"/>
        <text x="196" y="322" font-size="12" fill="#a83232">8,50 m</text>
      </svg>
      <p class="cota">Cotas em metros. A planta é o objeto; os números abaixo são a régua de verdade.</p>
      <h2 style="margin-top:20px">Tabela de medidas — ranking da demo</h2>
      <table>
        <thead><tr><th>#</th><th>Imóvel</th><th>R$/m²</th><th>Manter/mês</th><th>Nota</th></tr></thead>
        <tbody id="ranking"></tbody>
      </table>
      <p class="cota" id="resumo-demo"></p>
    </section>

    <div>
      <section class="folha">
        <h2>Medir um imóvel seu</h2>
        <label for="nome">Nome / apelido</label><input id="nome" value="Meu candidato">
        <div class="grade2">
          <div><label for="preco">Preço (R$)</label><input id="preco" type="number" value="450000"></div>
          <div><label for="area">Área (m²)</label><input id="area" type="number" value="75"></div>
          <div><label for="quartos">Quartos</label><input id="quartos" type="number" value="2"></div>
          <div><label for="vagas">Vagas</label><input id="vagas" type="number" value="1"></div>
          <div><label for="condo">Condomínio/mês (R$)</label><input id="condo" type="number" value="700"></div>
          <div><label for="iptu">IPTU/ano (R$)</label><input id="iptu" type="number" value="2000"></div>
        </div>
        <button id="comparar">Colocar na planta e comparar</button>
        <div class="resultado" id="resultado-imovel"></div>
      </section>

      <section class="folha" style="margin-top:18px">
        <h2>Financiamento Price × SAC</h2>
        <div class="grade2">
          <div><label for="f-valor">Valor (R$)</label><input id="f-valor" type="number" value="420000"></div>
          <div><label for="f-entrada">Entrada (R$)</label><input id="f-entrada" type="number" value="84000"></div>
          <div><label for="f-taxa">Taxa (% ao ano)</label><input id="f-taxa" type="number" step="0.1" value="10.5"></div>
          <div><label for="f-meses">Meses</label><input id="f-meses" type="number" value="360"></div>
        </div>
        <button id="financiar">Passar a régua no financiamento</button>
        <div class="resultado" id="resultado-fin"></div>
      </section>
    </div>
  </div>

  <p class="carimbo">CARIMBO DE HONESTIDADE: a nota compara os imóveis dentro do conjunto digitado —
  não é avaliação profissional, não busca anúncio em portal e não recomenda compra.
  Confira matrícula, dívidas e o imóvel pessoalmente.</p>
  <p class="rodape">ARA 526 · família de agentes de domínio · TypeScript só com a biblioteca padrão do Node · sem nuvem, sem conta</p>
</div>

<script>
var imoveisDemo = [];
function reais(v){ return "R$ " + Number(v).toFixed(2).replace(".", ",").replace(/\\B(?=(\\d{3})+(?!\\d))/g, "."); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function desenharRanking(ranking){
  document.getElementById("ranking").innerHTML = ranking.map(function(im, i){
    var selos = im.selos.map(function(s){ return ' <span class="selo">' + esc(s) + '</span>'; }).join("");
    return "<tr><td>" + (i+1) + "º</td><td><strong>" + esc(im.nome) + "</strong><br>" + reais(im.preco) +
      " · " + im.areaM2 + " m² · " + im.quartos + "q " + im.vagas + " vaga(s)" + selos + "</td><td>" +
      reais(im.precoM2) + "</td><td>" + reais(im.custoMensal) + '</td><td><span class="nota">' + im.nota + "</span></td></tr>";
  }).join("");
}
fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){
  imoveisDemo = d.ranking.map(function(im){
    return { nome: im.nome, preco: im.preco, areaM2: im.areaM2, quartos: im.quartos,
      banheiros: im.banheiros, vagas: im.vagas, condominioMes: im.condominioMes,
      iptuAno: im.iptuAno, aluguelMes: im.aluguelMes };
  });
  desenharRanking(d.ranking);
  document.getElementById("resumo-demo").textContent =
    Financiamento do Apto Centro (exemplo): Price " + reais(d.price.primeiraParcela) +
    "/mês · SAC de " + reais(d.sac.primeiraParcela) + " a " + reais(d.sac.ultimaParcela) +
    " · juros Price " + reais(d.price.totalJuros) + " × SAC " + reais(d.sac.totalJuros) + ".";
});
document.getElementById("comparar").onclick = function(){
  var novo = { nome: document.getElementById("nome").value || "Meu candidato",
    preco: Number(document.getElementById("preco").value),
    areaM2: Number(document.getElementById("area").value),
    quartos: Number(document.getElementById("quartos").value), banheiros: 1,
    vagas: Number(document.getElementById("vagas").value),
    condominioMes: Number(document.getElementById("condo").value),
    iptuAno: Number(document.getElementById("iptu").value) };
  fetch("/api/comparar", { method:"POST", headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ imoveis: imoveisDemo.concat([novo]) }) })
    .then(function(r){ return r.json(); }).then(function(d){
      if (d.erro) { document.getElementById("resultado-imovel").textContent = "Erro: " + d.erro; return; }
      desenharRanking(d.ranking);
      var pos = d.ranking.findIndex(function(im){ return im.nome === novo.nome; });
      var meu = d.ranking[pos];
      document.getElementById("resultado-imovel").textContent =
        novo.nome + " entrou em " + (pos+1) + "º de " + d.ranking.length +
        " · nota " + meu.nota + "/100 · " + reais(meu.precoM2) + "/m² · manter " + reais(meu.custoMensal) + "/mês.";
    });
};
document.getElementById("financiar").onclick = function(){
  fetch("/api/financiar", { method:"POST", headers:{"Content-Type":"application/json"},
    body: JSON.stringify({ valor: Number(document.getElementById("f-valor").value),
      entrada: Number(document.getElementById("f-entrada").value),
      taxaAnualPct: Number(document.getElementById("f-taxa").value),
      meses: Number(document.getElementById("f-meses").value) }) })
    .then(function(r){ return r.json(); }).then(function(d){
      document.getElementById("resultado-fin").textContent = d.erro ? ("Erro: " + d.erro)
        : ("PRICE: parcela fixa " + reais(d.price.primeiraParcela) + " · juros " + reais(d.price.totalJuros) +
           "\\nSAC: " + reais(d.sac.primeiraParcela) + " → " + reais(d.sac.ultimaParcela) +
           " · juros " + reais(d.sac.totalJuros) +
           "\\nDiferença de juros: " + reais(d.price.totalJuros - d.sac.totalJuros) + " a favor do SAC.");
    });
};
</script>
</body>
</html>
`;
