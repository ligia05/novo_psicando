// ==========================================
// PSICANDO - QUESTIONÁRIO DE AFINIDADE
// Arquivo: perguntas.js
// ==========================================

// ABORDAGENS TERAPÊUTICAS

const abordagens = {
  tcc: {
    nome: "Terapia Cognitivo-Comportamental",
    cor: "#527FA3",
  },

  tac: {
    nome: "Terapia Analítico-Comportamental",
    cor: "#D4A05A",
  },

  freud: {
    nome: "Psicanálise Freudiana",
    cor: "#9274A8",
  },

  jung: {
    nome: "Psicologia Analítica",
    cor: "#52658C",
  },

  gestalt: {
    nome: "Gestalt-terapia",
    cor: "#729780",
  },

  existencial: {
    nome: "Abordagem Existencial",
    cor: "#B87968",
  },

  sistemica: {
    nome: "Terapia Sistêmica",
    cor: "#569D9D",
  },
};

// ESCALA DE RESPOSTAS

const escalaRespostas = [
  {
    valor: 0,
    texto: "Não me identifico",
  },
  {
    valor: 1,
    texto: "Me identifico muito pouco",
  },
  {
    valor: 2,
    texto: "Me identifico pouco",
  },
  {
    valor: 3,
    texto: "Me identifico moderadamente",
  },
  {
    valor: 4,
    texto: "Me identifico bastante",
  },
  {
    valor: 5,
    texto: "Me identifico totalmente",
  },
];

// PERGUNTAS E PESOS

const perguntas = [
  {
    id: 1,
    texto:
      "Gostaria de compreender por que repito determinados padrões emocionais, mesmo sabendo que me fazem mal.",
    pesos: {
      freud: 1,
      jung: 0.25,
    },
  },

  {
    id: 2,
    texto:
      "Gosto da ideia de aprender técnicas práticas para lidar com pensamentos negativos.",
    pesos: {
      tcc: 1,
      tac: 0.25,
    },
  },

  {
    id: 3,
    texto:
      "Gostaria de entender como as relações familiares influenciam minhas dificuldades atuais.",
    pesos: {
      sistemica: 1,
      freud: 0.25,
    },
  },

  {
    id: 4,
    texto:
      "Tenho curiosidade sobre os significados que meus sonhos podem carregar.",
    pesos: {
      jung: 1,
      freud: 0.25,
    },
  },

  {
    id: 5,
    texto:
      "Gostaria de aprender a reconhecer minhas emoções no momento em que elas acontecem.",
    pesos: {
      gestalt: 1,
      tcc: 0.25,
    },
  },

  {
    id: 6,
    texto:
      "Gostaria de refletir sobre o sentido da minha vida e das minhas escolhas.",
    pesos: {
      existencial: 1,
      jung: 0.25,
    },
  },

  {
    id: 7,
    texto:
      "Gostaria de identificar quais situações do meu cotidiano mantêm comportamentos que desejo mudar.",
    pesos: {
      tac: 1,
      tcc: 0.25,
    },
  },

  {
    id: 8,
    texto:
      "Tenho interesse em compreender como minhas experiências de infância influenciam meus desejos e conflitos atuais.",
    pesos: {
      freud: 1,
      sistemica: 0.25,
    },
  },

  {
    id: 9,
    texto:
      "Gostaria de aprender a questionar pensamentos que considero verdadeiros, mas que podem não corresponder à realidade.",
    pesos: {
      tcc: 1,
    },
  },

  {
    id: 10,
    texto:
      "Tenho interesse em conhecer aspectos da minha personalidade que costumo esconder ou rejeitar.",
    pesos: {
      jung: 1,
      freud: 0.25,
      gestalt: 0.25,
    },
  },

  {
    id: 11,
    texto:
      "Gostaria de perceber melhor como meu corpo expressa aquilo que estou sentindo.",
    pesos: {
      gestalt: 1,
    },
  },

  {
    id: 12,
    texto:
      "Gostaria de compreender os papéis que assumo dentro da minha família e dos meus relacionamentos.",
    pesos: {
      sistemica: 1,
      jung: 0.25,
    },
  },

  {
    id: 13,
    texto:
      "Quero aprender a fazer escolhas que representem quem realmente sou, mesmo diante das incertezas da vida.",
    pesos: {
      existencial: 1,
      gestalt: 0.25,
    },
  },

  {
    id: 14,
    texto:
      "Gosto da ideia de experimentar novos comportamentos e observar seus efeitos na minha rotina.",
    pesos: {
      tac: 1,
      tcc: 0.25,
    },
  },

  {
    id: 15,
    texto:
      "Gostaria de ter liberdade para falar o que vier à minha cabeça durante a terapia, mesmo que inicialmente pareça não fazer sentido.",
    pesos: {
      freud: 1,
    },
  },

  {
    id: 16,
    texto:
      "Prefiro um processo terapêutico com objetivos definidos e estratégias para alcançá-los.",
    pesos: {
      tcc: 1,
      tac: 0.25,
    },
  },

  {
    id: 17,
    texto:
      "Tenho interesse em explorar imagens, histórias e símbolos como formas de compreender quem sou.",
    pesos: {
      jung: 1,
    },
  },

  {
    id: 18,
    texto:
      "Gostaria de experimentar, durante a própria sessão de terapia, novas maneiras de expressar meus sentimentos e necessidades.",
    pesos: {
      gestalt: 1,
      tac: 0.25,
    },
  },

  {
    id: 19,
    texto:
      "Gostaria de compreender como minhas reações e as reações das outras pessoas se influenciam mutuamente.",
    pesos: {
      sistemica: 1,
      tac: 0.25,
    },
  },

  {
    id: 20,
    texto:
      "Gostaria de refletir sobre como construir uma vida significativa, mesmo diante de situações que não posso controlar.",
    pesos: {
      existencial: 1,
    },
  },

  {
    id: 21,
    texto:
      "Gostaria de compreender o que acontece antes e depois dos meus comportamentos para conseguir modificá-los.",
    pesos: {
      tac: 1,
    },
  },
];
