/** Lista de poemas, detalhe com análise e caderno de notas guardado no navegador. */
class Poemas extends Componente {
    constructor(raiz) {
        super(raiz);
        this.filtro = "todos";
        this.atual = null;
    }

    render() {
        this.atual = this.dados.poemas[0].id;
        this.desenhar();
    }

    ligar() {
        this.$("#pfilters").addEventListener("click", ev => {
            const botao = ev.target.closest("[data-f]");
            if (botao) {
                this.filtrar(botao.dataset.f);
            }
        });
        this.$("#plist").addEventListener("click", ev => {
            const item = ev.target.closest(".pitem");
            if (item) {
                this.abrir(item.dataset.id);
            }
        });
    }

    visiveis() {
        return this.dados.poemas.filter(p => this.filtro === "todos" || p.heteronimo === this.filtro);
    }

    filtrar(filtro) {
        this.filtro = filtro;
        const lista = this.visiveis();
        if (lista.length && !lista.some(p => p.id === this.atual)) {
            this.atual = lista[0].id;
        }
        this.desenhar();
    }

    abrir(id) {
        const poema = this.dados.poemas.find(p => p.id === id);
        if (!poema) {
            return;
        }
        if (this.filtro !== "todos" && this.filtro !== poema.heteronimo) {
            this.filtro = "todos";
        }
        this.atual = id;
        this.desenhar();
    }

    autor(id) {
        return this.dados.heteronimos.find(h => h.id === id);
    }

    desenhar() {
        const filtros = ["todos", ...Constantes.PROTAGONISTAS];
        this.$("#pfilters").innerHTML = filtros.map(f => {
            const a = this.autor(f);
            return `<button class="tab" type="button" style="--c:var(--${a ? Dom.esc(a.cor) : "azul"})" aria-selected="${this.filtro === f}" data-f="${f}">${a ? Dom.esc(a.titulo) : "Todos"}</button>`;
        }).join("");
        this.$("#plist").innerHTML = this.visiveis().map(p => {
            const a = this.autor(p.heteronimo);
            return `<button type="button" class="pitem" style="--c:var(--${Dom.esc(a.cor)})" data-id="${Dom.esc(p.id)}" aria-current="${p.id === this.atual}"><b>${Dom.esc(p.titulo)}</b><small>${Dom.esc(a.titulo)}</small></button>`;
        }).join("");
        this.desenharDetalhe();
    }

    desenharDetalhe() {
        const p = this.dados.poemas.find(x => x.id === this.atual);
        if (!p) {
            return;
        }
        const a = this.autor(p.heteronimo);
        const chave = "pessoa-nota-" + p.id;
        const caixa = this.$("#pdetail");
        caixa.style.setProperty("--c", `var(--${a.cor})`);
        caixa.innerHTML = `
          <h3>${Dom.esc(p.titulo)}</h3>
          <div class="pmeta">${Dom.esc(a.titulo)} · ${Dom.esc(p.ano)}<br>${Dom.esc(p.obra)}</div>
          <div class="pcols"><div><b>Tema</b>${Dom.esc(p.tema)}</div><div><b>Forma</b>${Dom.esc(p.forma)}</div></div>
          <div class="chips" style="--c:var(--${Dom.esc(a.cor)})">${p.recursos.map(r => `<span class="chip">${Dom.esc(r)}</span>`).join("")}</div>
          ${p.texto
            ? `<div class="verso">${Dom.esc(p.texto)}</div>`
            : `<p class="read">Lê o poema na íntegra no <a href="https://arquivopessoa.net/" target="_blank" rel="noopener">Arquivo Pessoa</a> ou numa edição impressa antes de passares à análise.</p>`}
          <h4>Contexto</h4><p>${Dom.esc(p.contexto)}</p>
          <h4>Análise</h4>${p.analise.map(par => `<p>${Dom.esc(par)}</p>`).join("")}
          <div class="discuss"><b>Para discutir</b><p style="margin:6px 0 0">${Dom.esc(p.discutir)}</p></div>
          <label class="nl" for="nota">As tuas notas</label>
          <textarea id="nota" placeholder="Escreve aqui as tuas ideias. Ficam guardadas neste navegador."></textarea>`;
        const nota = this.$("#nota");
        nota.value = Armazenamento.ler(chave) || "";
        nota.addEventListener("input", () => Armazenamento.guardar(chave, nota.value));
    }
}
