// ============================
// Classe Aluno
// ============================
class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = parseInt(idade);
    this.curso = curso;
    this.notaFinal = parseFloat(notaFinal);
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    return `${this.nome} (${this.curso}) - Nota: ${this.notaFinal}`;
  }
}

// ============================
// Variáveis principais
// ============================
let alunos = [];
let editIndex = -1;

// ============================
// Funções de CRUD
// ============================

// Cadastrar ou atualizar aluno
document.getElementById("formAluno").addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const idade = document.getElementById("idade").value;
  const curso = document.getElementById("curso").value;
  const notaFinal = document.getElementById("notaFinal").value;

  if (editIndex === -1) {
    alunos.push(new Aluno(nome, idade, curso, notaFinal));
    alert("Aluno cadastrado com sucesso!");
  } else {
    alunos[editIndex] = new Aluno(nome, idade, curso, notaFinal);
    alert("Aluno atualizado com sucesso!");
    editIndex = -1;
  }

  document.getElementById("formAluno").reset();
  renderTabela();
});

// Renderiza tabela
const renderTabela = () => {
  const corpo = document.getElementById("tabelaAlunos");
  corpo.innerHTML = "";

  alunos.forEach((aluno, i) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>${aluno.nome}</td>
      <td>${aluno.idade}</td>
      <td>${aluno.curso}</td>
      <td>${aluno.notaFinal}</td>
      <td>${aluno.isAprovado() ? "Sim" : "Não"}</td>
      <td>
        <button onclick="editarAluno(${i})">Editar</button>
        <button onclick="excluirAluno(${i})">Excluir</button>
      </td>
    `;
    corpo.appendChild(linha);
  });
};

// Editar aluno
const editarAluno = (index) => {
  const aluno = alunos[index];
  document.getElementById("nome").value = aluno.nome;
  document.getElementById("idade").value = aluno.idade;
  document.getElementById("curso").value = aluno.curso;
  document.getElementById("notaFinal").value = aluno.notaFinal;
  editIndex = index;
};

// Excluir aluno
const excluirAluno = (index) => {
  if (confirm("Deseja realmente excluir este aluno?")) {
    alunos.splice(index, 1);
    renderTabela();
    alert("Aluno excluído!");
  }
};

// ============================
// Relatórios com métodos de array
// ============================

document.getElementById("btnAprovados").addEventListener("click", () => {
  const aprovados = alunos.filter(a => a.isAprovado());
  exibirRelatorio("Alunos Aprovados:\n" + aprovados.map(a => a.toString()).join("\n"));
});

document.getElementById("btnMediaNotas").addEventListener("click", () => {
  const media = alunos.reduce((acc, a) => acc + a.notaFinal, 0) / alunos.length || 0;
  exibirRelatorio(`Média das Notas: ${media.toFixed(2)}`);
});

document.getElementById("btnMediaIdades").addEventListener("click", () => {
  const media = alunos.reduce((acc, a) => acc + a.idade, 0) / alunos.length || 0;
  exibirRelatorio(`Média das Idades: ${media.toFixed(1)}`);
});

document.getElementById("btnOrdenarNomes").addEventListener("click", () => {
  const nomes = alunos.map(a => a.nome).sort();
  exibirRelatorio("Nomes em Ordem Alfabética:\n" + nomes.join("\n"));
});

document.getElementById("btnQtdCurso").addEventListener("click", () => {
  const qtd = {};
  alunos.forEach(a => qtd[a.curso] = (qtd[a.curso] || 0) + 1);
  const texto = Object.entries(qtd).map(([curso, qt]) => `${curso}: ${qt}`).join("\n");
  exibirRelatorio("Quantidade de alunos por curso:\n" + texto);
});

const exibirRelatorio = (texto) => {
  document.getElementById("relatorios").textContent = texto;
};
