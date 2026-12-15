// ==========================================
// PSICANDO - QUESTIONÁRIO DE AFINIDADE
// Arquivo: teste.js
// ==========================================

let perguntaAtual = 0;
let respostas = {};
let ordemPerguntas = [];

// ==========================================
// ELEMENTOS DO HTML
// ==========================================

const telaInicial = document.getElementById("tela-inicial");
const telaPerguntas = document.getElementById("tela-perguntas");
const telaResultado = document.getElementById("tela-resultado");

const btnIniciar = document.getElementById("btn-iniciar");
const btnProximo = document.getElementById("btn-proximo");
const btnVoltar = document.getElementById("btn-voltar");
const btnRefazer = document.getElementById("btn-refazer");

const textoPergunta = document.getElementById("texto-pergunta");
const contador = document.getElementById("contador");
const progresso = document.getElementById("progresso");
const descricaoNota = document.getElementById("descricao-nota");

const botoesNota = document.querySelectorAll(".nota");

// ==========================================
// CONTROLE DAS TELAS
// ==========================================

function mostrarTela(tela) {
  telaInicial.hidden = true;
  telaPerguntas.hidden = true;
  telaResultado.hidden = true;

  tela.hidden = false;

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// ==========================================
// EMBARALHAR PERGUNTAS
// ==========================================

function embaralhar(lista) {
  const copia = [...lista];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
}

// ==========================================
// INICIAR TESTE
// ==========================================

function iniciarTeste() {
  perguntaAtual = 0;
  respostas = {};

  ordemPerguntas = embaralhar(perguntas);

  mostrarTela(telaPerguntas);
  exibirPergunta();
}

// ==========================================
// EXIBIR PERGUNTA
// ==========================================

function exibirPergunta() {
  const pergunta = ordemPerguntas[perguntaAtual];

  textoPergunta.textContent = pergunta.texto;

  contador.textContent =
    String(perguntaAtual + 1).padStart(2, "0") + " / " + ordemPerguntas.length;

  const percentual =
    (Object.keys(respostas).length / ordemPerguntas.length) * 100;

  progresso.style.width = percentual + "%";

  descricaoNota.textContent = "";

  botoesNota.forEach((botao) => {
    botao.classList.remove("selecionada");

    botao.setAttribute("aria-pressed", "false");
  });

  btnProximo.disabled = true;

  // Recupera uma resposta anterior, caso exista.

  if (respostas[pergunta.id] !== undefined) {
    selecionarNota(respostas[pergunta.id]);
  }

  // Altera o texto do botão na última pergunta.

  if (perguntaAtual === ordemPerguntas.length - 1) {
    btnProximo.textContent = "Ver meu resultado →";
  } else {
    btnProximo.textContent = "Continuar →";
  }

  btnVoltar.textContent = perguntaAtual === 0 ? "Início" : "← Voltar";
}

// ==========================================
// SELECIONAR NOTA DE 0 A 5
// ==========================================

function selecionarNota(nota) {
  const pergunta = ordemPerguntas[perguntaAtual];

  respostas[pergunta.id] = nota;

  botoesNota.forEach((botao) => {
    const valor = Number(botao.dataset.valor);

    const selecionado = valor === nota;

    botao.classList.toggle("selecionada", selecionado);

    botao.setAttribute("aria-pressed", String(selecionado));
  });

  descricaoNota.textContent = escalaRespostas.find(
    (item) => item.valor === nota,
  ).texto;

  btnProximo.disabled = false;

  progresso.style.width =
    (Object.keys(respostas).length / ordemPerguntas.length) * 100 + "%";
}

// ==========================================
// AVANÇAR
// ==========================================

function proximaPergunta() {
  const pergunta = ordemPerguntas[perguntaAtual];

  if (respostas[pergunta.id] === undefined) {
    return;
  }

  if (perguntaAtual < ordemPerguntas.length - 1) {
    perguntaAtual++;

    exibirPergunta();
  } else {
    finalizarTeste();
  }
}

// ==========================================
// VOLTAR
// ==========================================

function voltarPergunta() {
  if (perguntaAtual > 0) {
    perguntaAtual--;

    exibirPergunta();
  } else {
    mostrarTela(telaInicial);
  }
}

// ==========================================
// CALCULAR PONTUAÇÃO
// ==========================================

function calcularResultado() {
  const pontuacoes = {};
  const pontuacoesMaximas = {};

  Object.keys(abordagens).forEach((chave) => {
    pontuacoes[chave] = 0;
    pontuacoesMaximas[chave] = 0;
  });

  perguntas.forEach((pergunta) => {
    const nota = respostas[pergunta.id];

    if (nota === undefined) {
      throw new Error("Existem perguntas sem resposta.");
    }

    Object.entries(pergunta.pesos).forEach(([abordagem, peso]) => {
      pontuacoes[abordagem] += nota * peso;

      pontuacoesMaximas[abordagem] += 5 * peso;
    });
  });

  // Normalização das pontuações.

  const resultado = Object.keys(abordagens).map((chave) => {
    const afinidade =
      pontuacoesMaximas[chave] > 0
        ? pontuacoes[chave] / pontuacoesMaximas[chave]
        : 0;

    return {
      id: chave,
      nome: abordagens[chave].nome,
      cor: abordagens[chave].cor,
      afinidade: afinidade,
      porcentagem: 0,
    };
  });

  const total = resultado.reduce((soma, item) => soma + item.afinidade, 0);

  if (total === 0) {
    return resultado;
  }

  // Converte as pontuações em porcentagens.

  resultado.forEach((item) => {
    item.porcentagem = (item.afinidade / total) * 100;
  });

  resultado.sort((a, b) => b.porcentagem - a.porcentagem);

  // Arredondamento garantindo soma de 100%.

  const arredondamentos = resultado.map((item) => {
    return {
      item: item,
      inteiro: Math.floor(item.porcentagem),
      resto: item.porcentagem - Math.floor(item.porcentagem),
    };
  });

  let faltam =
    100 - arredondamentos.reduce((soma, item) => soma + item.inteiro, 0);

  arredondamentos.sort((a, b) => b.resto - a.resto);

  arredondamentos.forEach((item) => {
    item.item.porcentagem = item.inteiro;

    if (faltam > 0) {
      item.item.porcentagem++;
      faltam--;
    }
  });

  return resultado;
}

// ==========================================
// FINALIZAR TESTE
// ==========================================

function finalizarTeste() {
  if (Object.keys(respostas).length !== perguntas.length) {
    alert("Responda todas as perguntas.");

    return;
  }

  const resultado = calcularResultado();

  mostrarTela(telaResultado);

  exibirResultado(resultado);
}

// ==========================================
// EXIBIR RESULTADO
// ==========================================

function exibirResultado(resultado) {
  const resumo = document.getElementById("resumo-resultado");

  const grafico = document.getElementById("grafico-resultado");

  const porcentagemPrincipal = document.getElementById("porcentagem-principal");

  const abordagemPrincipal = document.getElementById("abordagem-principal");

  const legenda = document.getElementById("legenda-resultado");

  const explicacoes = document.getElementById("explicacoes-resultado");

  legenda.innerHTML = "";
  explicacoes.innerHTML = "";

  const totalAfinidade = resultado.reduce(
    (soma, item) => soma + item.afinidade,
    0,
  );

  // Caso a pessoa tenha marcado zero em tudo.

  if (totalAfinidade === 0) {
    resumo.textContent =
      "Suas respostas não indicaram uma preferência " +
      "por nenhuma das abordagens apresentadas.";

    grafico.style.background = "#E0E5DC";

    porcentagemPrincipal.textContent = "—";

    abordagemPrincipal.textContent = "Sem preferência identificada";

    return;
  }

  const principal = resultado[0];

  const diferenca =
    resultado[0].afinidade - resultado[resultado.length - 1].afinidade;

  const perfilEquilibrado = diferenca < 0.1;

  // Verifica se existe uma abordagem predominante.

  if (perfilEquilibrado) {
    resumo.textContent =
      "Você apresentou afinidades semelhantes com " +
      "diferentes abordagens terapêuticas, sem uma " +
      "preferência claramente predominante.";

    porcentagemPrincipal.textContent = "≈";

    abordagemPrincipal.textContent = "Perfil equilibrado";
  } else {
    resumo.textContent =
      "Suas respostas indicam maior afinidade com " +
      principal.nome +
      ". Você também pode se identificar com " +
      "outras abordagens terapêuticas.";

    porcentagemPrincipal.textContent = principal.porcentagem + "%";

    abordagemPrincipal.textContent = principal.nome;
  }

  criarGrafico(resultado, grafico);

  criarLegenda(resultado, legenda);

  criarExplicacoes(resultado, explicacoes, perfilEquilibrado);
}

// ==========================================
// CRIAR GRÁFICO CIRCULAR
// ==========================================

function criarGrafico(resultado, grafico) {
  let inicio = 0;

  const segmentos = [];

  resultado.forEach((item) => {
    if (item.porcentagem > 0) {
      const fim = inicio + item.porcentagem;

      segmentos.push(`${item.cor} ${inicio}% ${fim}%`);

      inicio = fim;
    }
  });

  grafico.style.background = `conic-gradient(${segmentos.join(", ")})`;
}

// ==========================================
// LEGENDA DO GRÁFICO
// ==========================================

function criarLegenda(resultado, legenda) {
  resultado.forEach((item) => {
    const linha = document.createElement("div");

    linha.className = "linha-resultado";

    linha.innerHTML = `

            <div class="identificacao-abordagem">

                <span
                    class="cor-abordagem"
                    style="background-color: ${item.cor}">
                </span>

                <span>${item.nome}</span>

            </div>

            <strong>${item.porcentagem}%</strong>

        `;

    legenda.appendChild(linha);
  });
}

// ==========================================
// EXPLICAÇÕES DAS ABORDAGENS
// ==========================================

function criarExplicacoes(resultado, container, perfilEquilibrado) {
  const relevantes = perfilEquilibrado
    ? resultado.filter((item) => item.afinidade > 0)
    : resultado.filter((item) => item.porcentagem > 0).slice(0, 3);

  relevantes.forEach((item) => {
    const bloco = document.createElement("article");

    bloco.className = "explicacao-abordagem";

    const titulo = document.createElement("h3");

    titulo.textContent = item.nome;

    titulo.style.color = item.cor;

    bloco.appendChild(titulo);

    const texto = document.createElement("p");

    // Carrega as descrições do resultados.js,
    // quando esse arquivo estiver disponível.

    if (
      typeof descricoesAbordagens !== "undefined" &&
      descricoesAbordagens[item.id]
    ) {
      texto.textContent = descricoesAbordagens[item.id];
    } else {
      texto.textContent =
        "Afinidade relativa identificada: " + item.porcentagem + "%.";
    }

    bloco.appendChild(texto);

    container.appendChild(bloco);
  });
}

// ==========================================
// EVENTOS DOS BOTÕES
// ==========================================

btnIniciar.addEventListener("click", iniciarTeste);

btnProximo.addEventListener("click", proximaPergunta);

btnVoltar.addEventListener("click", voltarPergunta);

btnRefazer.addEventListener("click", iniciarTeste);

botoesNota.forEach((botao) => {
  botao.addEventListener("click", () => {
    selecionarNota(Number(botao.dataset.valor));
  });
});

// ==========================================
// ESTADO INICIAL
// ==========================================

mostrarTela(telaInicial);
