/** Pesquisa em todo o site (via API Java) e glossário filtrável. */
class Pesquisa extends Componente {
    constructor(raiz, servico) {
        super(raiz);
        this.servico = servico;
        this.temporizador = null;
        /** Função chamada quando o leitor escolhe um resultado. */
        this.aoAbrir = () => {};
    }

    render() {
        this.$("#gl").innerHTML = this.dados.glossario.map(t =>
            `<div data-k="${Dom.esc(Dom.normalizar(t.titulo + " " + t.definicao))}"><dt>${Dom.esc(t.titulo)}</dt><dd>${Dom.esc(t.definicao)}</dd></div>`
        ).join("");
        this.$("#gstatus").textContent = this.servico.viaApi
            ? "A pesquisa corre na API Java."
            : "A pesquisa corre no navegador.";
    }

    ligar() {
        this.$("#gsearch").addEventListener("input", ev => {
            clearTimeout(this.temporizador);
            this.temporizador = setTimeout(() => this.procurar(ev.target.value), 200);
        });
        this.$("#gres").addEventListener("click", ev => {
            const ligacao = ev.target.closest("a[data-secao]");
            if (ligacao) {
                ev.preventDefault();
                this.aoAbrir(ligacao.dataset.secao, ligacao.dataset.id);
            }
        });
    }

    async procurar(texto) {
        const q = Dom.normalizar(texto);
        this.$$("#gl div").forEach(d => (d.hidden = q !== "" && !d.dataset.k.includes(q)));
        if (!q) {
            this.$("#gres").innerHTML = "";
            return;
        }
        const resultados = await this.servico.pesquisar(texto);
        this.$("#gres").innerHTML = resultados.length
            ? resultados.slice(0, 12).map(r => `<li><a href="#${Dom.esc(r.secao)}" data-secao="${Dom.esc(r.secao)}" data-id="${Dom.esc(r.id)}"><small>${Dom.esc(r.categoria)}</small><b>${Dom.esc(r.titulo)}</b><span>${Dom.esc(r.resumo)}</span></a></li>`).join("")
            : `<li><span>Sem resultados para «${Dom.esc(texto)}».</span></li>`;
    }
}
