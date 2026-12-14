/** Percurso pelos lugares de Pessoa em Lisboa; cada paragem abre e fecha. */
class PercursoLisboa extends Componente {
    render() {
        this.$("#route").innerHTML = this.dados.lugares.map(l =>
            `<li><button type="button" class="stop" aria-expanded="false"><b>${Dom.esc(l.titulo)}</b><small>${Dom.esc(l.zona)}</small><p>${Dom.esc(l.descricao)}</p></button></li>`
        ).join("");
    }

    ligar() {
        this.$("#route").addEventListener("click", ev => {
            const paragem = ev.target.closest(".stop");
            if (paragem) {
                paragem.setAttribute("aria-expanded", paragem.getAttribute("aria-expanded") === "true" ? "false" : "true");
            }
        });
    }
}
