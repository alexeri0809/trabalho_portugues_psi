/** Linha de tempo cronológica com filtros por tipo de acontecimento. */
class LinhaTempo extends Componente {
    constructor(raiz) {
        super(raiz);
        this.filtro = "todos";
    }

    render() {
        this.$("#tl").innerHTML = this.dados.eventos.map(e => `
          <li data-t="${Dom.esc(e.tipo)}">
            <div><div class="yr">${e.ano}</div>${e.ano > Constantes.ANO_MORTE ? `<span class="post">depois de 1935</span>` : ""}</div>
            <div><span class="tg">${Constantes.ETIQUETAS_EVENTO[e.tipo]} · ${Dom.esc(e.cidade)}</span><h3>${Dom.esc(e.titulo)}</h3><p>${Dom.esc(e.descricao)}</p></div>
          </li>`).join("");
        this.aplicarFiltro();
    }

    ligar() {
        this.$("#tfilters").addEventListener("click", ev => {
            const botao = ev.target.closest("[data-k]");
            if (botao) {
                this.filtro = botao.dataset.k;
                this.aplicarFiltro();
            }
        });
    }

    aplicarFiltro() {
        const opcoes = ["todos", ...Object.keys(Constantes.ETIQUETAS_EVENTO)];
        this.$("#tfilters").innerHTML = opcoes.map(k =>
            `<button class="fchip" type="button" data-k="${k}" aria-pressed="${this.filtro === k}">${k === "todos" ? "Tudo" : Constantes.ETIQUETAS_EVENTO[k]}</button>`
        ).join("");
        this.$$("#tl li").forEach(li => {
            li.hidden = !(this.filtro === "todos" || li.dataset.t === this.filtro);
        });
    }
}
