let listaMaterias = [];
let materiaAtual = null;

async function carregarMaterias() {
  const res = await fetch('/api/materias');
  listaMaterias = await res.json();

  const menu = document.getElementById('menu-abas');

  listaMaterias.forEach(mat => {
    const btn = document.createElement('button');
    btn.className = 'aba-btn';
    btn.textContent = mat.nome;
    btn.onclick = () => abrirMateria(mat.id, btn);
    menu.appendChild(btn);
  });
}

function ativarAba(btn) {
  document.querySelectorAll('.aba-btn').forEach(b => b.classList.remove('ativa'));
  btn.classList.add('ativa');
}

function abrirQuemSouEu(btn) {
  ativarAba(btn);
  document.getElementById('secao-quem-sou-eu').classList.remove('oculto');
  document.getElementById('secao-materia').classList.add('oculto');
}

function abrirMateria(id, btn) {
  ativarAba(btn);
  materiaAtual = listaMaterias.find(m => m.id === id);

  document.getElementById('secao-quem-sou-eu').classList.add('oculto');
  document.getElementById('secao-materia').classList.remove('oculto');

  document.getElementById('mat-instituicao').textContent = materiaAtual.instituicao;
  document.getElementById('mat-codigo').textContent = materiaAtual.codigo;
  document.getElementById('mat-nome').textContent = materiaAtual.nome;
  document.getElementById('mat-fundamentos').textContent = materiaAtual.fundamentos;
  document.getElementById('mat-projetos').textContent = materiaAtual.projetos;
  document.getElementById('mat-evidencia-titulo').textContent = materiaAtual.evidenciaTitulo;
  document.getElementById('mat-evidencia-codigo').textContent = materiaAtual.evidenciaCodigo;
  document.getElementById('mat-reflexao').textContent = materiaAtual.reflexaoCritica;
  document.getElementById('mat-conexoes').textContent = materiaAtual.conexoes;
  document.getElementById('mat-vida').textContent = materiaAtual.aprendizadosVida;

  const boxBimestres = document.getElementById('box-bimestres');

  if (materiaAtual.tipo === 'bimestral') {
    boxBimestres.classList.remove('oculto');
    mudarBimestre(1, document.querySelector('.bim-btn'));
  } else {
    boxBimestres.classList.add('oculto');
    document.getElementById('mat-participacao').textContent = materiaAtual.participacaoUnica;
  }
}

function mudarBimestre(num, btn) {
  document.querySelectorAll('.bim-btn').forEach(b => b.classList.remove('ativo'));
  btn.classList.add('ativo');
  document.getElementById('mat-participacao').textContent = materiaAtual.participacaoBimestres[num];
}

carregarMaterias();
