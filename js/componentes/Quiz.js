/**
 * Modos de jogo (padrão "estratégia"): cada modo sabe processar uma resposta e
 * mostrar o resultado final. O componente Quiz não precisa de saber qual está a usar.
 */
class ModoJogo {
    constructor(quiz) {
        this.quiz = quiz;
    }

    textoDaOpcao(opcao) {
        return opcao;
    }

    responder(pergunta, indice) {
        throw new Error("responder() tem de ser implementado.");
    }

    resultadoHtml() {
        throw new Error("resultadoHtml() tem de ser implementado.");
    }
}

class ModoPerfil extends ModoJogo {
    constructor(quiz) {
        super(quiz);
        this.pontos = {};
    }

    textoDaOpcao(opcao) {
        return opcao.texto;
    }

    responder(pergunta, indice) {
        const perfil = pergunta.opcoes[indice].perfil;
        this.pontos[perfil] = (this.pontos[perfil] || 0) + 1;
        return null;
    }

    get vencedor() {
        return Object.entries(this.pontos).sort((a, b) => b[1] - a[1])[0][0];
    }

    resultadoHtml() {
        const r = this.quiz.resultados.find(x => x.id === this.vencedor);
        return `<div class="qprog">Resultado</div>
          <div class="result" style="--c:var(--${Dom.esc(r.id)})"><h4>${Dom.esc(r.titulo)}</h4><p>${Dom.esc(r.descricao)}</p></div>
          <div class="cta"><button class="btn" type="button" id="qgo" data-id="${Dom.esc(r.id)}">Conhecer ${Dom.esc(r.titulo)}</button><button class="btn alt" type="button" id="qre">Jogar de novo</button></div>`;
    }
}

class ModoConhecimento extends ModoJogo {
    constructor(quiz) {
        super(quiz);
        this.certas = 0;
    }

    responder(pergunta, indice) {
        if (indice === pergunta.correta) {
            this.certas++;
        }
        return {correta: pergunta.correta, explicacao: pergunta.explicacao};
    }

    resultadoHtml() {
        const total = this.quiz.perguntas.length;
        const mensagem = this.certas === total ? "Estás pronto para a defesa do trabalho."
            : this.certas >= total / 2 ? "Bom resultado. Revê as secções onde falhaste."
            : "Volta à biografia e aos heterónimos e tenta de novo.";
        return `<div class="qprog">Resultado</div><h3>${this.certas} em ${total}</h3><p>${mensagem}</p><button class="btn" type="button" id="qre">Jogar de novo</button>`;
    }
}

/** Componente dos quizzes: separadores, perguntas e resultado. */
class Quiz extends Componente {
    constructor(raiz) {
        super(raiz);
        /** Função chamada quando o leitor quer conhecer o heterónimo que saiu no resultado. */
        this.aoConhecer = () => {};
    }

    render() {
        this.iniciarJogo(this.dados.quizzes[0].id);
    }

    ligar() {
        this.$("#qtabs").addEventListener("click", ev => {
            const botao = ev.target.closest("[data-k]");
            if (botao) {
                this.iniciarJogo(botao.dataset.k);
            }
        });
        this.$("#qbox").addEventListener("click", ev => this.aoClicar(ev));
    }

    iniciarJogo(id) {
        this.quiz = this.dados.quizzes.find(q => q.id === id);
        this.modo = this.quiz.modalidade === "perfil" ? new ModoPerfil(this.quiz) : new ModoConhecimento(this.quiz);
        this.indice = 0;
        this.bloqueado = false;
        this.$("#qtabs").innerHTML = this.dados.quizzes.map(q =>
            `<button class="tab" type="button" role="tab" data-k="${Dom.esc(q.id)}" aria-selected="${q.id === id}">${Dom.esc(q.titulo)}</button>`
        ).join("");
        this.desenhar();
    }

    desenhar() {
        const caixa = this.$("#qbox");
        if (this.indice >= this.quiz.perguntas.length) {
            caixa.innerHTML = this.modo.resultadoHtml();
            return;
        }
        const p = this.quiz.perguntas[this.indice];
        this.bloqueado = false;
        caixa.innerHTML = `<div class="qprog">Pergunta ${this.indice + 1} de ${this.quiz.perguntas.length}</div><h3>${Dom.esc(p.enunciado)}</h3>
          <div class="opts">${p.opcoes.map((o, n) => `<button class="opt" type="button" data-n="${n}">${Dom.esc(this.modo.textoDaOpcao(o))}</button>`).join("")}</div><div id="qx"></div>`;
    }

    aoClicar(ev) {
        if (ev.target.closest("#qre")) {
            return this.iniciarJogo(this.quiz.id);
        }
        const conhecer = ev.target.closest("#qgo");
        if (conhecer) {
            return this.aoConhecer(conhecer.dataset.id);
        }
        const proxima = ev.target.closest("#qn");
        if (proxima) {
            this.indice++;
            return this.desenhar();
        }
        const botao = ev.target.closest(".opt");
        if (!botao || this.bloqueado) {
            return;
        }
        this.bloqueado = true;
        const escolha = Number(botao.dataset.n);
        const feedback = this.modo.responder(this.quiz.perguntas[this.indice], escolha);
        if (!feedback) {
            this.indice++;
            return this.desenhar();
        }
        const opcoes = this.$$(".opt");
        opcoes.forEach(o => (o.disabled = true));
        opcoes[feedback.correta].classList.add("ok");
        if (escolha !== feedback.correta) {
            botao.classList.add("bad");
        }
        const ultima = this.indice + 1 === this.quiz.perguntas.length;
        this.$("#qx").innerHTML = `<p class="expl">${Dom.esc(feedback.explicacao)}</p><button class="btn" type="button" id="qn" style="margin-top:8px">${ultima ? "Ver resultado" : "Seguinte"}</button>`;
    }
}
