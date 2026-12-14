/**
 * Classe base de todos os blocos do site (padrão "método modelo"):
 * iniciar() chama render() para desenhar e ligar() para ligar os eventos.
 * As subclasses implementam esses dois passos.
 */
class Componente {
    constructor(raiz) {
        if (new.target === Componente) {
            throw new Error("Componente é abstrata e não pode ser instanciada.");
        }
        this.raiz = typeof raiz === "string" ? Dom.$(raiz) : raiz;
        if (!this.raiz) {
            throw new Error("Elemento não encontrado: " + raiz);
        }
        this.dados = null;
    }

    iniciar(dados) {
        this.dados = dados;
        this.render();
        this.ligar();
        return this;
    }

    render() {
        throw new Error("render() tem de ser implementado.");
    }

    ligar() {
        /* opcional */
    }

    $(seletor) {
        return Dom.$(seletor, this.raiz);
    }

    $$(seletor) {
        return Dom.$$(seletor, this.raiz);
    }
}
