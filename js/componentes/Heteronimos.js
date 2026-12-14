/** Secção dos heterónimos: separadores, ficha de cada voz e tabela comparativa. */
class Heteronimos extends Componente {
    constructor(raiz) {
        super(raiz);
        this.atual = "pessoa";
        /** Função chamada quando o leitor quer ver os poemas de um autor. */
        this.aoVerPoemas = () => {};
    }

    render() {
        this.$("#htabs").innerHTML = this.dados.heteronimos.map(h =>
            `<button type="button" class="tab" role="tab" data-id="${Dom.esc(h.id)}" style="--c:var(--${Dom.esc(h.cor)})" aria-selected="false">${Dom.esc(h.titulo)}</button>`
        ).join("");
        this.desenharComparacao();
        this.selecionar(this.atual);
    }

    ligar() {
        this.$("#htabs").addEventListener("click", ev => {
            const separador = ev.target.closest(".tab");
            if (separador) {
                this.selecionar(separador.dataset.id);
            }
        });
    }

    procurar(id) {
        return this.dados.heteronimos.find(h => h.id === id);
    }

    selecionar(id) {
        const h = this.procurar(id);
        if (!h) {
            return;
        }
        this.atual = id;
        this.$$("#htabs .tab").forEach(b => b.setAttribute("aria-selected", b.dataset.id === id));
        const temPoemas = this.dados.poemas.some(p => p.heteronimo === id);
        this.$("#hpanel").innerHTML = `
          <div class="het" style="--c:var(--${Dom.esc(h.cor)})">
            <div>
              <div class="tag">${Dom.esc(h.etiqueta)}</div>
              <h3>${Dom.esc(h.titulo)}</h3>
              ${h.anos ? `<div class="anos">${Dom.esc(h.anos)}</div>` : ""}
              <p class="voz">${Dom.esc(h.voz)}</p>
              <div class="chips">${h.temas.map(t => `<span class="chip">${Dom.esc(t)}</span>`).join("")}</div>
              <p><strong>Para começar:</strong> ${Dom.esc(h.leitura)}</p>
              ${temPoemas ? `<button class="btn alt" type="button" id="hgo" style="color:var(--c);border-color:var(--c)">Ver poemas deste autor</button>` : ""}
            </div>
            <dl>${h.factos.map(f => `<dt>${Dom.esc(f.rotulo)}</dt><dd>${Dom.esc(f.valor)}</dd>`).join("")}</dl>
          </div>`;
        const botao = this.$("#hgo");
        if (botao) {
            botao.addEventListener("click", () => this.aoVerPoemas(id));
        }
    }

    desenharComparacao() {
        const colunas = Constantes.COLUNAS_COMPARACAO.map(id => this.procurar(id));
        const cabecalho = colunas.map(h => `<th data-c="${Dom.esc(h.id)}">${Dom.esc(h.titulo.split(" ").pop())}</th>`).join("");
        const linhas = this.dados.comparacao.map(l =>
            `<tr><td>${Dom.esc(l.rotulo)}</td>${l.valores.map(v => `<td>${Dom.esc(v)}</td>`).join("")}</tr>`
        ).join("");
        this.$("#cmp").innerHTML = `<thead><tr><th></th>${cabecalho}</tr></thead><tbody>${linhas}</tbody>`;
    }
}
