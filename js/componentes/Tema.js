/** Botão de modo dia / modo noite. Guarda a escolha no navegador. */
class Tema {
    static CHAVE = "pessoa-tema";

    constructor(botao, raiz = document.documentElement) {
        this.botao = botao;
        this.raiz = raiz;
    }

    iniciar() {
        const guardado = Armazenamento.ler(Tema.CHAVE);
        if (guardado) {
            this.raiz.setAttribute("data-theme", guardado);
        }
        this.atualizarRotulo();
        this.botao.addEventListener("click", () => this.alternar());
        return this;
    }

    get escuro() {
        const explicito = this.raiz.getAttribute("data-theme");
        return explicito ? explicito === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    }

    alternar() {
        const novo = this.escuro ? "light" : "dark";
        this.raiz.setAttribute("data-theme", novo);
        Armazenamento.guardar(Tema.CHAVE, novo);
        this.atualizarRotulo();
    }

    atualizarRotulo() {
        this.botao.textContent = this.escuro ? "Modo dia" : "Modo noite";
    }
}
