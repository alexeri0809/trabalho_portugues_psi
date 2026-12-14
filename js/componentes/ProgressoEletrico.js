/** O eléctrico do cabeçalho avança conforme se lê a página. */
class ProgressoEletrico {
    constructor(trilho) {
        this.trilho = trilho;
        this.pendente = false;
    }

    iniciar() {
        addEventListener("scroll", () => {
            if (!this.pendente) {
                this.pendente = true;
                requestAnimationFrame(() => this.atualizar());
            }
        }, {passive: true});
        this.atualizar();
        return this;
    }

    atualizar() {
        const altura = document.documentElement.scrollHeight - innerHeight;
        const progresso = altura > 0 ? Math.min(1, scrollY / altura) : 0;
        this.trilho.style.setProperty("--p", progresso);
        this.pendente = false;
    }
}
