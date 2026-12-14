/** Atalhos para trabalhar com o DOM. Classe estática: não se instancia. */
class Dom {
    static $(seletor, raiz = document) {
        return raiz.querySelector(seletor);
    }

    static $$(seletor, raiz = document) {
        return [...raiz.querySelectorAll(seletor)];
    }

    /** Escapa texto para o poder colocar dentro de HTML sem riscos. */
    static esc(texto) {
        const mapa = {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"};
        return String(texto ?? "").replace(/[&<>"']/g, c => mapa[c]);
    }

    /** Remove acentos e maiúsculas, para comparar texto de forma tolerante. */
    static normalizar(texto) {
        return String(texto ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
    }

    static irPara(idDaSecao) {
        const alvo = document.getElementById(idDaSecao);
        if (alvo) {
            alvo.scrollIntoView({behavior: "smooth"});
        }
    }
}
