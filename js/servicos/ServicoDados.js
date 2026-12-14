/**
 * Vai buscar o conteúdo do site. Tenta primeiro a API Java; se ela não responder (ou se a página
 * foi aberta com duplo clique), usa os dados incluídos em data/dados.js, gerados pelo ExportadorJson.
 */
class ServicoDados {
    constructor(fontes = ["api/dados", "data/dados.json"]) {
        this.fontes = fontes;
        this.origem = null;
        this.dados = null;
    }

    async carregar() {
        // Com duplo clique (file://) o navegador não deixa fazer pedidos: vai direto aos dados incluídos.
        const fontes = location.protocol === "file:" ? [] : this.fontes;
        for (const fonte of fontes) {
            try {
                const resposta = await fetch(fonte);
                if (resposta.ok) {
                    this.dados = await resposta.json();
                    this.origem = fonte;
                    return this.dados;
                }
            } catch (erro) {
                /* tenta a fonte seguinte */
            }
        }
        if (window.DADOS_PESSOA) {
            this.dados = window.DADOS_PESSOA;
            this.origem = "dados.js";
            return this.dados;
        }
        throw new Error("Nenhuma fonte de dados respondeu.");
    }

    get viaApi() {
        return this.origem !== null && this.origem.startsWith("api/");
    }

    /** Pesquisa na API Java; sem API, pesquisa nos dados já carregados. */
    async pesquisar(consulta) {
        if (this.viaApi) {
            try {
                const resposta = await fetch("api/pesquisa?q=" + encodeURIComponent(consulta));
                if (resposta.ok) {
                    return await resposta.json();
                }
            } catch (erro) {
                /* cai para a pesquisa local */
            }
        }
        return this.pesquisarLocalmente(consulta);
    }

    pesquisarLocalmente(consulta) {
        const q = Dom.normalizar(consulta);
        if (!q || !this.dados) {
            return [];
        }
        const d = this.dados;
        const grupos = [
            ["Heterónimo", "heteronimos", d.heteronimos, h => h.voz, h => [h.voz, ...h.temas]],
            ["Poema", "poemas", d.poemas, p => p.tema, p => [p.tema, ...p.recursos, ...p.analise]],
            ["Evento", "linha-do-tempo", d.eventos, e => `${e.ano}: ${e.descricao}`, e => [e.descricao]],
            ["Glossário", "glossario", d.glossario, t => t.definicao, t => [t.definicao]],
            ["Lugar", "lisboa", d.lugares, l => `${l.zona}. ${l.descricao}`, l => [l.zona, l.descricao]],
            ["Curiosidade", "biografia", d.curiosidades, c => c.texto, c => [c.texto]]
        ];
        const resultados = [];
        for (const [categoria, secao, itens, resumo, campos] of grupos) {
            for (const item of itens) {
                const texto = Dom.normalizar([item.titulo, ...campos(item)].join(" "));
                if (texto.includes(q)) {
                    const r = String(resumo(item));
                    resultados.push({categoria, secao, id: item.id, titulo: item.titulo, resumo: r.length > 140 ? r.slice(0, 140) + "…" : r});
                }
            }
        }
        return resultados.sort((a, b) => a.secao.localeCompare(b.secao) || a.titulo.localeCompare(b.titulo));
    }
}
