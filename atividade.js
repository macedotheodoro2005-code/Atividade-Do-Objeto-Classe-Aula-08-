console.log("--- 1. Produto ---");
class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

const p1 = new Produto("Teclado", 150);
const p2 = new Produto("Mouse", 80);
const p3 = new Produto("Monitor", 900);
console.log(p1.nome, p2.nome, p3.nome);

console.log("\n--- 2. ContaBancaria ---");
class ContaBancaria {
  constructor(titular, saldoInicial = 0) {
    this.titular = titular;
    this.saldo = saldoInicial;
  }

  depositar(valor) {
    this.saldo += valor;
  }

  sacar(valor) {
    if (valor <= this.saldo) {
      this.saldo -= valor;
    } else {
      console.log("Saldo insuficiente");
    }
  }
}

const conta = new ContaBancaria("Rafa", 100);
conta.depositar(50);
conta.sacar(300);
conta.sacar(30);
console.log(conta.saldo);

console.log("\n--- 3. Aluno ---");
class Aluno {
  constructor(nome, notas) {
    this.nome = nome;
    this.notas = notas;
  }

  media() {
    let soma = 0;
    for (const nota of this.notas) {
      soma += nota;
    }
    return soma / this.notas.length;
  }
}

const aluno = new Aluno("Bia", [8, 7, 9]);
console.log(aluno.nome + ": " + aluno.media());

console.log("\n--- 4. Retangulo ---");
class Retangulo {
  constructor(largura, altura) {
    this.largura = largura;
    this.altura = altura;
  }

  get area() {
    return this.largura * this.altura;
  }
}

const retangulo = new Retangulo(4, 3);
console.log(retangulo.area);

console.log("\n--- 5. Ingresso ---");
class Ingresso {
  static totalDeIngressos = 0;

  constructor(evento) {
    Ingresso.totalDeIngressos++;
    this.evento = evento;
    this.numero = Ingresso.totalDeIngressos;
  }
}

const i1 = new Ingresso("Show");
const i2 = new Ingresso("Show");
console.log(i2.numero, Ingresso.totalDeIngressos);

console.log("\n--- 6. Usuario ---");
class Usuario {
  #senha;

  constructor(login, senha) {
    this.login = login;
    this.#senha = senha;
  }

  confereSenha(tentativa) {
    return this.#senha === tentativa;
  }

  trocarSenha(senhaAtual, novaSenha) {
    if (this.confereSenha(senhaAtual)) {
      this.#senha = novaSenha;
      return true;
    }
    return false;
  }
}

const usuario = new Usuario("joao", "abc123");
usuario.senha = "hackeado"; 
console.log(usuario.confereSenha("abc123")); 
usuario.trocarSenha("abc123", "novaSenha2026");
console.log(usuario.confereSenha("novaSenha2026")); 

console.log("\n--- 7. Funcionario e Gerente ---");
class Funcionario {
  constructor(nome, salario) {
    this.nome = nome;
    this.salario = salario;
  }

  apresentar() {
    return "Sou " + this.nome;
  }
}

class Gerente extends Funcionario {
  constructor(nome, salario, equipe = []) {
    super(nome, salario);
    this.equipe = equipe;
  }

  tamanhoDaEquipe() {
    return this.equipe.length;
  }
}

const funcionario = new Funcionario("Lucas", 3000);
const gerente = new Gerente("Marta", 6000, ["Lucas", "Rafa"]);
console.log(funcionario.apresentar());
console.log(gerente.apresentar(), gerente.tamanhoDaEquipe());

console.log("\n--- 8. TarefaService ---");
class TarefaService {
  #tarefas = [];
  #proximoId = 1;

  criarTarefa(titulo) {
    const tarefa = { id: this.#proximoId++, titulo, feita: false };
    this.#tarefas.push(tarefa);
    return tarefa;
  }

  concluirTarefa(id) {
    const tarefa = this.#tarefas.find((t) => t.id === id);
    if (tarefa) tarefa.feita = true;
  }

  listarPendentes() {
    return this.#tarefas.filter((t) => !t.feita);
  }
}

const servicoTarefas = new TarefaService();
servicoTarefas.criarTarefa("Estudar classes");
servicoTarefas.criarTarefa("Fazer a atividade");
servicoTarefas.concluirTarefa(1);
console.log(servicoTarefas.listarPendentes());

console.log("\n--- Desafio Extra: Carrinho ---");
class Carrinho {
  #itens = [];

  adicionar(produto, quantidade = 1) {
    this.#itens.push({ produto, quantidade });
  }

  get total() {
    return this.#itens.reduce(
      (soma, item) => soma + item.produto.preco * item.quantidade,
      0
    );
  }
}

const carrinho = new Carrinho();
carrinho.adicionar(p1, 2); 
carrinho.adicionar(p3, 1); 
console.log("Total do carrinho:", carrinho.total); 