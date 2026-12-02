/* ==========================================================================
   PainelResultados - o que a pessoa ve depois de jogar.
   --------------------------------------------------------------------------
   Diagnostico por sinal (RF-43), ranking por fase (RF-40), tela de fim
   (RF-53) e tela de desempenho. Usa a Interface para criar e achar os
   elementos; como ela, poe todo texto do jogador por textContent (RNF-30).

   Separado da Interface para nenhuma classe passar de 200 linhas (RNF-32).
   ========================================================================== */
var VD = VD || {};

VD.PainelResultados = class PainelResultados {
  constructor(ui) {
    this.ui = ui;
  }

  /* ------------------------------------------------------------ diagnostico */
  /* desempenhos: [DesempenhoPorSinal]; sinais: catalogo {S1: SinalDeAlerta} */
  renderizarDiagnostico(container, desempenhos, sinais) {
    container.textContent = "";
    const porCodigo = {};
    desempenhos.forEach(function (d) { porCodigo[d.codigoSinal] = d; });
    const bem = [], atencao = [], nunca = [];
    Object.keys(sinais).forEach(function (codigo) {
      const d = porCodigo[codigo];
      const taxa = d ? d.taxaAcerto() : null;
      const item = { sinal: sinais[codigo], taxa: taxa, d: d };
      if (taxa === null) nunca.push(item);
      else if (taxa >= VD.CONFIG.LIMIAR_RECONHECE_BEM) bem.push(item);
      else atencao.push(item);
    });
    /* Wireframe 5 e Guia de Estilo: o que a pessoa ja reconhece vem
       primeiro, e o ponto fraco fecha a lista (o pior por ultimo). */
    bem.sort(function (a, b) { return b.taxa - a.taxa; });
    atencao.sort(function (a, b) { return b.taxa - a.taxa; });

    if (bem.length + atencao.length === 0) {
      container.appendChild(this.ui.criar("p", "diag-vazio",
        "Ainda não há golpes suficientes para mostrar. Jogue uma partida e volte aqui."));
      return;
    }
    if (bem.length) this.grupoDiagnostico(container, "✓ Você reconhece bem:", bem);
    if (atencao.length) this.grupoDiagnostico(container, "! Preste mais atenção em:", atencao);
    if (nunca.length) {
      container.appendChild(this.ui.criar("p", "diag-vazio",
        "Ainda não apareceram para você: " + nunca.map(function (i) { return i.sinal.nome; }).join(", ") + "."));
    }
  }

  grupoDiagnostico(container, titulo, itens) {
    const grupo = this.ui.criar("div", "diag-grupo");
    grupo.appendChild(this.ui.criar("h4", "", titulo));
    const ul = this.ui.criar("ul", "diag-lista");
    const self = this;
    itens.forEach(function (i) {
      const pct = Math.round(i.taxa * 100);
      const li = self.ui.criar("li", "diag-item");
      li.appendChild(self.ui.criar("span", "", i.sinal.nome));
      const barra = self.ui.criar("span", "barra");
      barra.setAttribute("role", "img");
      barra.setAttribute("aria-label", "Evitou " + i.d.acertos + " de " + (i.d.acertos + i.d.erros) + " golpes");
      const cheio = self.ui.criar("span");
      cheio.style.width = pct + "%";
      barra.appendChild(cheio);
      li.appendChild(barra);
      li.appendChild(self.ui.criar("span", "pct", pct + "%"));
      ul.appendChild(li);
    });
    grupo.appendChild(ul);
    container.appendChild(grupo);
  }

  /* ------------------------------------------------------------ ranking */
  renderizarRanking(ol, ranking, idDestaque) {
    ol.textContent = "";
    if (ranking.length === 0) {
      const li = this.ui.criar("li", "diag-vazio", "Ninguém jogou esta fase ainda.");
      li.style.listStyle = "none";
      ol.appendChild(li);
      return;
    }
    const self = this;
    ranking.forEach(function (r) {
      const li = self.ui.criar("li", r.id === idDestaque ? "voce" : "", r.apelido + " — " + r.pontos + " pontos");
      ol.appendChild(li);
    });
  }

  preencherTelaRanking(fases, obterRanking) {
    const grade = this.ui.el("ranking-fases");
    grade.textContent = "";
    const self = this;
    fases.forEach(function (f) {
      const painel = self.ui.criar("div", "painel");
      painel.appendChild(self.ui.criar("h3", "rotulo", "Fase " + f.numero + ": " + f.nome));
      const ol = self.ui.criar("ol", "ranking");
      self.renderizarRanking(ol, obterRanking(f.numero), null);
      painel.appendChild(ol);
      grade.appendChild(painel);
    });
  }

  /* ------------------------------------------------------------ fim */
  preencherFim(partida, desempenhos, sinais, ranking, registro) {
    const vitoria = partida.resultado === VD.ResultadoPartida.VITORIA;
    this.ui.el("titulo-fim").textContent = vitoria
      ? "Fase " + partida.fase.numero + " concluída!"
      : "Fim da partida";
    this.ui.el("frase-fim").textContent = vitoria
      ? "Você chegou ao fim do tempo com " + partida.vidas + (partida.vidas === 1 ? " vida." : " vidas.")
      : "As vidas acabaram desta vez, mas cada cartão foi uma lição. Tente de novo quando quiser.";
    this.ui.el("fim-pontos").textContent = String(partida.pontos);
    this.ui.el("fim-acertos").textContent = String(partida.acertos);
    this.ui.el("fim-erros").textContent = String(partida.erros);
    this.ui.el("fim-nome-fase").textContent = "Fase " + partida.fase.numero + ": " + partida.fase.nome;
    this.renderizarDiagnostico(this.ui.el("fim-diagnostico"), desempenhos, sinais);
    this.renderizarRanking(this.ui.el("fim-ranking"), ranking, registro ? registro.id : null);
  }

  preencherDesempenho(jogador, partidas, desempenhos, sinais) {
    const n = partidas.length;
    this.ui.el("titulo-desempenho").textContent = "Desempenho de " + jogador.apelido;
    this.ui.el("resumo-desempenho").textContent = n === 0
      ? "Você ainda não terminou nenhuma partida."
      : "Baseado em " + n + (n === 1 ? " partida" : " partidas") + " neste aparelho.";
    this.renderizarDiagnostico(this.ui.el("desempenho-diagnostico"), desempenhos, sinais);
  }
};
