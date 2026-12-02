export const MOCK_ALUNO = {
  nome: "JOÃOZINHO",
  faixa: "Azul",
  categoria: "Infantil",
  bolsa_atleta: true,
  fotoUrl: 'https://via.placeholder.com/150',
};

export const MOCK_PRESENCA = {
  porcentagem: 90,
  faltas: 1,
  total_aulas: 10
};

export const MOCK_BOLETIM = [
  { periodo: "1º Semestre", media_geral: 7.5 },
  { periodo: "2º Semestre", media_geral: 8.9 }
];

export const MOCK_REFORCO = [
  { id: 1, data_lancamento: "2026-11-20", materia: "Matemática", evolucao: "Excelente evolução na tabuada e resolução de problemas." },
  { id: 2, data_lancamento: "2026-11-13", materia: "Leitura", evolucao: "Melhorou a fluência, mas ainda precisa de atenção na pontuação." }
];

export const MOCK_RANKING = [
  { id: 1, nome: "Joãozinho", total_pontos: 180 },
  { id: 2, nome: "Maria", total_pontos: 150 },
  { id: 3, nome: "Pedro", total_pontos: 120 },
];

export const MOCK_DASHBOARD_ADMIN = {
  totalAlunos: 98,
  presencaMedia: "85%",
  topFaltas: [
    { nome: "Pedro Henrique", faltas: 7 },
    { nome: "Ana Clara", faltas: 5 },
    { nome: "Lucas Martins", faltas: 4 },
  ]
};

export const MOCK_PROFESSOR = {
  nome: "Professora Juliana",
  email: "professora@engel.com",
  role: "Professora de Reforço"
};
