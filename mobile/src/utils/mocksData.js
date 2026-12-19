export const MOCK_ALUNOS = [
  { id: 1, nome: "João Pedro Silva", faixa: "Azul", categoria: "Infantil", escola: "E.M. Antônio Carlos", bolsa_atleta: true, fotoUrl: 'https://cdn-icons-png.flaticon.com/512/149/149071.png', responsavel_id: 1 },
  { id: 2, nome: "Maria Eduarda", faixa: "Verde", categoria: "Juvenil", escola: "E.E. Dom Pedro", bolsa_atleta: false, fotoUrl: 'https://cdn-icons-png.flaticon.com/512/4140/4140047.png', responsavel_id: null },
  { id: 3, nome: "Lucas Martins", faixa: "Preta", categoria: "Adulto", escola: "E.M. São José", bolsa_atleta: true, fotoUrl: 'https://cdn-icons-png.flaticon.com/512/4140/4140048.png', responsavel_id: null },
];

export const MOCK_ALUNO = {
  id: 1,
  nome: "JOÃOZINHO",
  faixa: "Azul",
  categoria: "Infantil",
  bolsa_atleta: true,
  fotoUrl: 'https://cdn-icons-png.flaticon.com/512/149/149071.png',
  escola: "E.M. Antônio Carlos",
  ano_escolar: "7º Ano"
};

export const MOCK_PROFESSOR = {
  id: 3,
  nome: "Professora Juliana",
  email: "professora@engel.com",
  role: "professor"
};

export const MOCK_DASHBOARD = {
  totalAlunos: 98,

  evolucaoEquipe: {
    labels: ["1º Semestre", "2º Semestre"],
    valores: [7.2, 8.1] 
  },

  rendimentoAnual: [
    { 
      aluno_id: 1, 
      aluno_nome: "João Pedro Silva", 
      faixa: "Azul", 
      boletins_enviados: 2, 
      status_ano: "Fechado", 
      media_final_ano: 8.5, 
      total_faltas_ano: 2 
    },
    { 
      aluno_id: 2, 
      aluno_nome: "Maria Eduarda", 
      faixa: "Verde", 
      boletins_enviados: 2, 
      status_ano: "Fechado", 
      media_final_ano: 8.0, 
      total_faltas_ano: 0 
    },
    { 
      aluno_id: 3, 
      aluno_nome: "Lucas Martins", 
      faixa: "Preta", 
      boletins_enviados: 1, 
      status_ano: "Parcial", 
      media_final_ano: 6.5, 
      total_faltas_ano: 5 
    },
    { 
      aluno_id: 4, 
      aluno_nome: "Ana Clara", 
      faixa: "Amarela", 
      boletins_enviados: 2, 
      status_ano: "Fechado", 
      media_final_ano: 7.2, 
      total_faltas_ano: 3 
    },
  ]
};

// Mock de presença (resumo do aluno)
export const MOCK_PRESENCA = {
  porcentagem: 90,
  faltas: 1,
  total_aulas: 10,
  presencas: 9
};

// Mock de boletins (lista de bimestres do aluno)
export const MOCK_BOLETIM = [
  { id: 1, periodo: "1º Bimestre", media_geral: 7.5, faltas_escolares: 2 },
  { id: 2, periodo: "2º Bimestre", media_geral: 8.2, faltas_escolares: 1 },
  { id: 3, periodo: "3º Bimestre", media_geral: 8.6, faltas_escolares: 0 },
  { id: 4, periodo: "4º Bimestre", media_geral: 9.0, faltas_escolares: 1 },
];

// Mock de reforço (para a tela do Pai)
export const MOCK_REFORCO = [
  { id: 1, materia: "Matemática", evolucao: "Excelente evolução na tabuada e resolução de problemas.", data_lancamento: "2026-12-10", professor_nome: "Professora Juliana" },
  { id: 2, materia: "Leitura", evolucao: "Melhorou a fluência, mas ainda precisa de atenção na pontuação.", data_lancamento: "2026-11-13", professor_nome: "Professora Juliana" },
];

// Mock de estatísticas do aluno (para o gráfico de desempenho)
export const MOCK_ESTATISTICAS_ALUNO = {
  temDados: true,
  labels: ["1º Semestre", "2º Semestre"],
  notas: [7.5, 8.9],
  faltas: [2, 0],
  mediaAnual: 8.2,
  tendencia: "melhorou",
  diferenca: 1.4
};

export const MOCK_ALUNOS_PROFESSOR = [
  { id: 1, nome: "João Pedro Silva", faixa: "Azul" },
  { id: 2, nome: "Maria Eduarda", faixa: "Verde" },
  { id: 3, nome: "Lucas Martins", faixa: "Preta" },
];

export const MOCK_REFORCOS_PROFESSOR = [
  { 
    id: 1, 
    aluno_nome: "João Pedro Silva", 
    materia: "Matemática", 
    evolucao: "Excelente evolução na tabuada e resolução de problemas.", 
    data_lancamento: "2026-12-10" 
  },
];

export const MOCK_AULAS= [
  { id: 1, titulo: "Treino de Faixa Azul", data: "2026-12-10", horario_inicio: "18:00", horario_fim: "19:30", tipo_faixa: "Colorida" },
  { id: 2, titulo: "Treino de Faixa Preta", data: "2026-12-11", horario_inicio: "20:00", horario_fim: "21:30", tipo_faixa: "Preta" },
];

export const MOCK_ALUNOS_CHAMADA = [
  { id: 1, nome: "João Pedro Silva", faixa: "Azul", presente: true },
  { id: 2, nome: "Maria Eduarda", faixa: "Verde", presente: false },
  { id: 3, nome: "Lucas Martins", faixa: "Azul", presente: true },
];

export const MOCK_RANKING = [
  { id: 1, nome: "João Pedro", total_pontos: 180 },
  { id: 2, nome: "Maria Eduarda", total_pontos: 150 },
  { id: 3, nome: "Lucas Martins", total_pontos: 120 },
];


export const MOCK_RESPONSAVEIS = [
  { id: 1, nome: "Carlos Silva (Pai do João)", email: "carlos@email.com", role: "responsavel" },
  { id: 2, nome: "Ana Souza (Mãe da Maria)", email: "ana@email.com", role: "responsavel" },
  { id: 3, nome: "Professora Juliana", email: "professora@engel.com", role: "professor" },
];

export const MOCK_DOSSIE_ALUNO = {
  aluno: { nome: "João Pedro Silva", faixa: "Azul", categoria: "Infantil", escola: "E.M. Antônio Carlos", ano_escolar: "7º Ano" },
  escola: { media_final: 8.2, tendencia: "melhorou", diferenca: 1.4 },
  treinos: { porcentagem: 90, faltas: 1 },
  reforco: { materia: "Matemática", evolucao: "Excelente evolução na tabuada e resolução de problemas." },
  competicoes: {
    total: 2,
    historico: [
      { nome_campeonato: "Copa Estadual", colocacao: 1, pontos: 100 },
      { nome_campeonato: "Copa Regional", colocacao: 2, pontos: 80 }
    ]
  }
};