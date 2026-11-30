const http = require('http');
const fs = require('fs');
const path = require('path');

const materias = [
  {
    id: "matematica",
    instituicao: "SESI - Ensino Médio",
    tipo: "bimestral",
    nome: "Matemática e suas Tecnologias",
    codigo: "3º Ano EM - FGB",
    fundamentos: "Estudo aprofundado de Funções (afim, quadrática e exponencial), Matemática Financeira (juros simples, compostos e porcentagem) e Trigonometria no triângulo retângulo e na circunferência.",
    participacaoBimestres: {
      1: "1º Bimestre: Revisão de funções e resolução de listas sobre gráficos e domínio.",
      2: "2º Bimestre: Cálculos de juros compostos e análise de situações financeiras do cotidiano.",
      3: "3º Bimestre: Relações trigonométricas, seno, cosseno e tangente aplicados a problemas práticos.",
      4: "4º Bimestre: Revisão geral para fechamento do 3º ano, simulados e resolução comentada em grupo."
    },
    projetos: "Resolução de estudos de caso envolvendo planejamento financeiro pessoal e aplicação de trigonometria para cálculo de alturas inacessíveis.",
    evidenciaTitulo: "Evidência Prática: Cálculo de Juros Compostos",
    evidenciaCodigo: "// Matemática Financeira (M = C * (1 + i)^t)\nCapital Inicial (C): R$ 1.000,00\nTaxa Mensal (i):     2% ao mês (0,02)\nTempo (t):           12 meses\n\nM = 1000 * (1 + 0,02)^12 = R$ 1.268,24",
    reflexaoCritica: "Fechar meu 3º ano do Ensino Médio com esses conhecimentos em Matemática fez toda a diferença. Aprendi conteúdos como funções, matemática financeira e trigonometria. Minha maior evolução foi conseguir entender melhor os assuntos e resolver problemas que antes pareciam difíceis.",
    conexoes: "A Matemática se conecta diretamente com a programação no SENAI, principalmente na Lógica Computacional, criação de algoritmos, cálculos em sistemas e análise de dados.",
    aprendizadosVida: "Com a ajuda do professor e das atividades em sala, desenvolvi meu raciocínio lógico e percebi como a Matemática pode ser útil no meu dia a dia e na minha futura carreira na área de TI."
  },
  {
    id: "testes-backend",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Testes de Back-End",
    codigo: "TEC-040-016",
    fundamentos: "Conceitos de qualidade de software, testes unitários, testes de integração, validação de rotas de API e tratamento de erros e exceções.",
    participacaoUnica: "Acompanhei as aulas práticas realizando testes de validação nas rotas criadas em sala, verificando retornos de status HTTP (200, 400, 404) e corrigindo falhas de entrada de dados.",
    projetos: "Criação de roteiros de testes para validar o cadastro, consulta e exclusão de dados em rotas de servidor.",
    evidenciaTitulo: "teste_rotas.js",
    evidenciaCodigo: "function testarCadastro(usuario) {\n  if (!usuario.nome || !usuario.email) {\n    return { status: 400, erro: 'Campos obrigatórios' };\n  }\n  return { status: 201, msg: 'Usuário validado com sucesso' };\n}",
    reflexaoCritica: "Entendi que programar não é só fazer funcionar, mas garantir que o sistema não quebre quando o usuário enviar dados errados.",
    conexoes: "Relaciona-se diretamente com Desenvolvimento de APIs e Codificação para Back-End.",
    aprendizadosVida: "Desenvolvi atenção aos detalhes e paciência para investigar e corrigir problemas de forma organizada."
  },
  {
    id: "interacao-apis",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Interação com APIs",
    codigo: "TEC-040-016",
    fundamentos: "Consumo de APIs RESTful no front-end utilizando Fetch API, manipulação de dados no formato JSON e requisições assíncronas (async/await).",
    participacaoUnica: "Participei das atividades de integração conectando páginas HTML/JS com APIs locais e externas, tratando as respostas em JSON para exibir os dados na tela.",
    projetos: "Desenvolvimento de páginas dinâmicas que buscam informações em tempo real sem precisar recarregar o navegador.",
    evidenciaTitulo: "consumo_api.js",
    evidenciaCodigo: "async function buscarDados() {\n  const res = await fetch('/api/materias');\n  const dados = await res.json();\n  console.log('Total carregado:', dados.length);\n}",
    reflexaoCritica: "Foi o ponto de virada para entender como o front-end e o back-end conversam na prática.",
    conexoes: "Liga diretamente as matérias de Front-End com Back-End e Banco de Dados.",
    aprendizadosVida: "Aprendi a importância da comunicação clara entre sistemas e pessoas dentro de um projeto."
  },
  {
    id: "projeto-frontend",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Projeto de Front-End",
    codigo: "TEC-040-016",
    fundamentos: "Planejamento de interfaces web, estruturação semântica, responsividade, organização de arquivos e boas práticas de navegação.",
    participacaoUnica: "Desenvolvi layouts completos desde o rascunho da estrutura até a organização final das pastas HTML, CSS e JavaScript.",
    projetos: "Construção de interfaces completas focadas na experiência do usuário, incluindo este próprio portfólio.",
    evidenciaTitulo: "estrutura_projeto.txt",
    evidenciaCodigo: "projeto/\n├── backend/\n│   └── server.js\n└── frontend/\n    ├── index.html\n    ├── style.css\n    └── script.js",
    reflexaoCritica: "Consegui colocar meu lado criativo em prática para deixar as páginas agradáveis e fáceis de usar.",
    conexoes: "Conecta-se com Fundamentos de UI/UX e Codificação para Front-End.",
    aprendizadosVida: "Aprendi a planejar antes de executar e a pensar sempre em quem vai utilizar o produto final."
  },
  {
    id: "projeto-backend",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Projeto de Back-End",
    codigo: "TEC-040-016",
    fundamentos: "Arquitetura de servidores, regras de negócio, estruturação de rotas, controle de fluxo de dados e segurança básica.",
    participacaoUnica: "Participei ativamente da montagem de servidores em Node.js, estruturando rotas e organizando a lógica por trás das aplicações.",
    projetos: "Desenvolvimento de servidor em Node.js responsável por gerenciar e entregar informações estruturadas.",
    evidenciaTitulo: "servidor.js",
    evidenciaCodigo: "const http = require('http');\nhttp.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify({ status: 'Online' }));\n}).listen(3000);",
    reflexaoCritica: "Superei a dificuldade inicial de trabalhar sem interface visual, entendendo a lógica por trás dos sistemas.",
    conexoes: "Integra-se com Banco de Dados, Codificação para Back-End e Projeto Integrador II.",
    aprendizadosVida: "Reforçou minha capacidade de estruturar soluções lógicas para problemas complexos."
  },
  {
    id: "desenvolvimento-apis",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Desenvolvimento de APIs",
    codigo: "TEC-040-016",
    fundamentos: "Criação de serviços REST, padrões de rotas, códigos de status HTTP (200, 400, 404, 500) e envio de dados em JSON.",
    participacaoUnica: "Criei endpoints REST durante as aulas práticas para disponibilizar listas de dados no formato JSON para o front-end consumir.",
    projetos: "Construção de APIs próprias para alimentar aplicações web desenvolvidas em sala.",
    evidenciaTitulo: "rota_api.js",
    evidenciaCodigo: "if (req.url === '/api/materias') {\n  res.writeHead(200, { 'Content-Type': 'application/json' });\n  res.end(JSON.stringify(materias));\n}",
    reflexaoCritica: "Aprendi a organizar o código do servidor de forma limpa para que qualquer tela consiga consumir os dados.",
    conexoes: "Base para Interação com APIs e Testes de Back-End.",
    aprendizadosVida: "Mostrou o valor da padronização e organização no ambiente profissional."
  },
  {
    id: "codificacao-frontend",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Codificação para Front-End",
    codigo: "TEC-040-016",
    fundamentos: "HTML5 semântico, estilização com CSS3 (Flexbox e Grid) e interatividade com JavaScript manipulando o DOM.",
    participacaoUnica: "Pratiquei bastante a criação de telas responsivas com Flexbox e a manipulação de eventos e classes no DOM com JavaScript puro.",
    projetos: "Páginas interativas, formulários validados e sistemas de abas dinâmicas em JavaScript puro.",
    evidenciaTitulo: "estilo_e_dom.js",
    evidenciaCodigo: "// Alternando abas ativas na tela\nconst botoes = document.querySelectorAll('.aba-btn');\nbotoes.forEach(b => b.classList.remove('ativa'));\nbotaoAtual.classList.add('ativa');",
    reflexaoCritica: "É uma das áreas que mais gosto no curso porque permite unir código com criatividade visual.",
    conexoes: "Trabalha em conjunto com Projeto de Front-End e Fundamentos de UI/UX.",
    aprendizadosVida: "Desenvolveu minha criatividade e capricho na entrega de resultados."
  },
  {
    id: "banco-dados",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Banco de Dados",
    codigo: "TEC-040-016",
    fundamentos: "Modelagem conceitual e lógica, tabelas, chaves primárias e estrangeiras, e comandos SQL (SELECT, INSERT, UPDATE, DELETE).",
    participacaoUnica: "Realizei exercícios de modelagem DER e escrita de scripts SQL para criação de tabelas, inserção de registros e consultas filtradas.",
    projetos: "Modelagem e criação de banco de dados relacional para controle de cadastros.",
    evidenciaTitulo: "banco_escola.sql",
    evidenciaCodigo: "CREATE TABLE estudantes (\n  id INT PRIMARY KEY,\n  nome VARCHAR(100),\n  turma VARCHAR(20)\n);\n\nINSERT INTO estudantes VALUES (1, 'Kauã Oliveira Viana', 'TEC-040-016');\nSELECT * FROM estudantes;",
    reflexaoCritica: "Entendi como as informações ficam salvas de forma segura e organizada nos sistemas reais.",
    conexoes: "Fundamental para Codificação para Back-End e Projeto Integrador II.",
    aprendizadosVida: "Ensinou a importância de organizar informações antes de tomar decisões."
  },
  {
    id: "codificacao-backend",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Codificação para Back-End",
    codigo: "TEC-040-016",
    fundamentos: "Lógica de programação aplicada ao servidor, manipulação de rotas, processamento de requisições e integração com dados.",
    participacaoUnica: "Desenvolvi scripts e funções no lado do servidor para filtrar, validar e organizar informações antes de enviá-las ao usuário.",
    projetos: "Scripts e servidores capazes de processar informações e responder às ações do usuário.",
    evidenciaTitulo: "filtro_servidor.js",
    evidenciaCodigo: "const materiasSenai = materias.filter(\n  m => m.instituicao.includes('SENAI')\n);\nconsole.log('Total SENAI:', materiasSenai.length);",
    reflexaoCritica: "Consolidou minha base de lógica e me deu segurança para programar fora do navegador.",
    conexoes: "Conecta-se diretamente com Lógica Computacional e Banco de Dados.",
    aprendizadosVida: "Fortaleceu minha resiliência para resolver bugs e erros de sintaxe."
  },
  {
    id: "intro-desenvolvimento",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Introdução ao Desenvolvimento",
    codigo: "TEC-040-016",
    fundamentos: "Fundamentos da engenharia de software, ciclo de vida de sistemas, ferramentas de versionamento e ambiente de desenvolvimento (VS Code).",
    participacaoUnica: "Configurei meu ambiente de trabalho no VS Code e pratiquei comandos essenciais de terminal e controle de versão com Git.",
    projetos: "Primeiros projetos estruturados no VS Code seguindo padrões profissionais.",
    evidenciaTitulo: "terminal_git.sh",
    evidenciaCodigo: "git init\ngit add .\ngit commit -m \"feat: estrutura inicial do portfolio\"",
    reflexaoCritica: "Deu a base necessária para entender como o mercado de TI funciona.",
    conexoes: "Base introdutória para todas as disciplinas técnicas do curso.",
    aprendizadosVida: "Mostrou a importância de dominar as ferramentas certas de trabalho."
  },
  {
    id: "sustentabilidade",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Sustentabilidade nos Processos",
    codigo: "TEC-040-016",
    fundamentos: "TI Verde, descarte correto de lixo eletrônico, eficiência energética e responsabilidade socioambiental na indústria.",
    participacaoUnica: "Participei dos debates em sala sobre descarte consciente de hardware, logística reversa e economia de energia em sistemas.",
    projetos: "Análise de práticas de descarte consciente de componentes eletrônicos e redução de desperdício.",
    evidenciaTitulo: "resumo_ti_verde.txt",
    evidenciaCodigo: "1. Logística Reversa -> Destinação correta de peças e baterias\n2. Eficiência        -> Códigos otimizados com menor gasto energético",
    reflexaoCritica: "Percebi que o profissional de TI também tem responsabilidade com o meio ambiente.",
    conexoes: "Dialoga com Introdução à Indústria e Ciências da Natureza no SESI.",
    aprendizadosVida: "Trouxe consciência sobre atitudes responsáveis dentro e fora do trabalho."
  },
  {
    id: "intro-industria",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Introdução à Indústria 4.0",
    codigo: "TEC-040-016",
    fundamentos: "Automação, Internet das Coisas (IoT), computação em nuvem, inteligência artificial e transformação digital na indústria.",
    participacaoUnica: "Acompanhei as discussões e pesquisas sobre sensores conectados (IoT), computação em nuvem e automação nos processos atuais.",
    projetos: "Pesquisa e apresentação sobre tecnologias conectadas aplicadas ao ambiente produtivo.",
    evidenciaTitulo: "fluxo_iot.txt",
    evidenciaCodigo: "[Sensor IoT] ---> [API na Nuvem] ---> [Painel de Monitoramento]",
    reflexaoCritica: "Abriu minha visão sobre as oportunidades de atuação na área tecnológica.",
    conexoes: "Relaciona-se com Desenvolvimento de APIs e Sustentabilidade nos Processos.",
    aprendizadosVida: "Mostrou a necessidade de estar sempre atualizado em um mundo em constante mudança."
  },
  {
    id: "projeto-integrador",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Projeto Integrador II",
    codigo: "TEC-040-016",
    fundamentos: "Integração prática de front-end, back-end, banco de dados e trabalho em equipe para resolver um problema real.",
    participacaoUnica: "Colaborei no desenvolvimento completo da aplicação, integrando a parte visual do front-end com as rotas do back-end.",
    projetos: "Desenvolvimento de aplicação completa unindo todas as competências aprendidas no curso técnico.",
    evidenciaTitulo: "arquitetura_sistema.txt",
    evidenciaCodigo: "[Front-End HTML/CSS/JS] <== JSON ==> [Back-End Node.js] <==> [Dados]",
    reflexaoCritica: "Foi o maior desafio do curso, onde precisei unir criatividade, código e trabalho em equipe.",
    conexoes: "Une absolutamente todas as matérias técnicas do curso do SENAI.",
    aprendizadosVida: "Assim como nos esportes, aprendi que o trabalho em equipe e a dedicação são essenciais para vencer desafios."
  },
  {
    id: "ui-ux",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Fundamentos de UI / UX",
    codigo: "TEC-040-016",
    fundamentos: "Design de interface (UI), experiência do usuário (UX), hierarquia visual, contraste, tipografia e prototipação.",
    participacaoUnica: "Criei esboços de telas focados em legibilidade, contraste de cores e facilidade de navegação para o usuário.",
    projetos: "Criação de protótipos de telas focados em facilitar a navegação do usuário.",
    evidenciaTitulo: "wireframe_tela.txt",
    evidenciaCodigo: "[ CABEÇALHO ] -> [ ABAS DE NAVEGAÇÃO ] -> [ ÁREA DE LEITURA LIMPA ]",
    reflexaoCritica: "Matéria que combina muito com meu perfil criativo, ajudando a deixar meus sistemas bem apresentados.",
    conexoes: "Base visual para Codificação e Projeto de Front-End.",
    aprendizadosVida: "Desenvolveu minha empatia para criar soluções pensando nas necessidades de outras pessoas."
  },
  {
    id: "logica-computacional",
    instituicao: "SENAI - Técnico em Informática",
    tipo: "unica",
    nome: "Lógica Computacional",
    codigo: "TEC-040-016",
    fundamentos: "Algoritmos, variáveis, estruturas condicionais (if/else), laços de repetição (for/while), vetores e funções.",
    participacaoUnica: "Resolvi diversas listas de algoritmos envolvendo condições, laços de repetição e manipulação de arrays.",
    projetos: "Resolução de dezenas de exercícios lógicos e criação de pequenos programas no terminal.",
    evidenciaTitulo: "calculo_media.js",
    evidenciaCodigo: "const notas = [8.5, 9.0, 7.5, 9.5];\nlet soma = 0;\nfor (let i = 0; i < notas.length; i++) {\n  soma += notas[i];\n}\nconst media = soma / notas.length;\nconsole.log(media >= 7 ? 'Aprovado' : 'Recuperação');",
    reflexaoCritica: "Foi a base de tudo; depois que peguei o jeito da lógica, aprender qualquer linguagem ficou mais fácil.",
    conexoes: "Conecta-se diretamente com Matemática (SESI) e todas as matérias de programação.",
    aprendizadosVida: "Melhorou minha capacidade de analisar problemas passo a passo antes de agir."
  }
];

const frontendDir = path.join(__dirname, '..', 'frontend');

const server = http.createServer((req, res) => {
  if (req.url === '/api/materias') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify(materias));
  }

  let arquivo = req.url === '/' ? 'index.html' : req.url;
  let caminhoArquivo = path.join(frontendDir, arquivo);
  let extensao = path.extname(caminhoArquivo);

  let tipos = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8'
  };

  fs.readFile(caminhoArquivo, (erro, conteudo) => {
    if (erro) {
      res.writeHead(404);
      return res.end('Pagina nao encontrada');
    }
    res.writeHead(200, { 'Content-Type': tipos[extensao] || 'text/plain' });
    res.end(conteudo);
  });
});

server.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
