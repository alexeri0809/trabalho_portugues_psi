/** Acesso seguro ao localStorage: se o navegador o bloquear, o site continua a funcionar. */
class Armazenamento {
    static ler(chave) {
        try {
            return localStorage.getItem(chave);
        } catch (erro) {
            return null;
        }
    }

    static guardar(chave, valor) {
        try {
            localStorage.setItem(chave, valor);
        } catch (erro) {
            /* sem armazenamento disponível: ignora */
        }
    }
}
