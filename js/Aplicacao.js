/** Orquestra o site: carrega os dados, cria os componentes e liga uns aos outros. */
class Aplicacao {
    constructor() {
        this.servico = new ServicoDados();
    }

    async iniciar() {
        new Tema(Dom.$("#mode")).iniciar();
        new ProgressoEletrico(Dom.$(".rail")).iniciar();

        let dados;
        try {
            dados = await this.servico.carregar();
        } catch (erro) {
            this.mostrarErro();
            return;
        }

        this.biografia = new Biografia("#biografia").iniciar(dados);
        this.heteronimos = new Heteronimos("#heteronimos").iniciar(dados);
        this.poemas = new Poemas("#poemas").iniciar(dados);
        this.linhaTempo = new LinhaTempo("#linha-do-tempo").iniciar(dados);
        this.percurso = new PercursoLisboa("#lisboa").iniciar(dados);
        this.quiz = new Quiz("#quiz").iniciar(dados);
        this.pesquisa = new Pesquisa("#glossario", this.servico).iniciar(dados);

        this.ligarComponentes();
        Dom.$("#origem").textContent = this.servico.viaApi
            ? "Conteúdo carregado da API Java."
            : "Conteúdo carregado dos dados incluídos no site (sem servidor).";
    }

    ligarComponentes() {
        this.heteronimos.aoVerPoemas = id => {
            this.poemas.filtrar(id);
            Dom.irPara("poemas");
        };
        this.quiz.aoConhecer = id => {
            this.heteronimos.selecionar(id);
            Dom.irPara("heteronimos");
        };
        this.pesquisa.aoAbrir = (secao, id) => {
            if (secao === "heteronimos") {
                this.heteronimos.selecionar(id);
            } else if (secao === "poemas") {
                this.poemas.abrir(id);
            }
            Dom.irPara(secao);
        };
        Dom.$$(".tile[data-het]").forEach(a =>
            a.addEventListener("click", () => this.heteronimos.selecionar(a.dataset.het))
        );
    }

    mostrarErro() {
        const caixa = Dom.$("#erro");
        caixa.hidden = false;
        caixa.innerHTML = `<div class="erro"><strong>Não foi possível carregar o conteúdo.</strong><p>Confirma que o ficheiro data/dados.js existe ao lado do index.html.</p></div>`;
    }
}
