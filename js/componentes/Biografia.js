/** Biografia interativa: cursor sobre os acontecimentos da vida e factos curiosos. */
class Biografia extends Componente {
    render() {
        this.momentos = this.dados.eventos.filter(e => e.tipo !== "mundo" && e.ano <= Constantes.ANO_MORTE);
        this.indice = 0;
        this.cursor = this.$("#bslider");
        this.cursor.max = this.momentos.length - 1;
        this.$("#facts").innerHTML = this.dados.curiosidades.map(c =>
            `<button type="button" class="fact" aria-expanded="false"><strong>${Dom.esc(c.titulo)}</strong><span>${Dom.esc(c.texto)}</span></button>`
        ).join("");
        this.mostrar(0);
    }

    ligar() {
        this.cursor.addEventListener("input", () => this.mostrar(Number(this.cursor.value)));
        this.$("#bprev").addEventListener("click", () => this.mostrar(this.indice - 1));
        this.$("#bnext").addEventListener("click", () => this.mostrar(this.indice + 1));
        this.$("#facts").addEventListener("click", ev => {
            const botao = ev.target.closest(".fact");
            if (botao) {
                botao.setAttribute("aria-expanded", botao.getAttribute("aria-expanded") === "true" ? "false" : "true");
            }
        });
    }

    mostrar(indice) {
        this.indice = Math.max(0, Math.min(this.momentos.length - 1, indice));
        const e = this.momentos[this.indice];
        const intervalo = Constantes.ANO_MORTE - Constantes.ANO_NASCIMENTO;
        this.cursor.value = this.indice;
        this.$("#by").textContent = e.ano;
        this.$("#bmeta").innerHTML = `Idade: ${e.ano - Constantes.ANO_NASCIMENTO} anos<br>Cidade: ${Dom.esc(e.cidade)}<br>Tipo: ${Constantes.ETIQUETAS_EVENTO[e.tipo]}`;
        this.$("#bt").textContent = e.titulo;
        this.$("#bd").textContent = e.descricao;
        this.$("#pmark").style.left = ((e.ano - Constantes.ANO_NASCIMENTO) / intervalo * 100) + "%";
        this.$("#bprev").disabled = this.indice === 0;
        this.$("#bnext").disabled = this.indice === this.momentos.length - 1;
    }
}
