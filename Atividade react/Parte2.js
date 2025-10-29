class Pessoa {
    constructor(nome, idade) {
      this.nome = nome;
      this.idade = idade;
    }
  
    cumprimentar() {
      console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
    }
  }
  
  class Aluno extends Pessoa {
    constructor(nome, idade, curso) {
      super(nome, idade); 
      this.curso = curso;
    }
  
    cumprimentar() {
      console.log(`Olá, meu nome é ${this.nome}, tenho ${this.idade} anos e estudo ${this.curso}.`);
    }
  }
  
  const pessoa1 = new Pessoa("Carlos", 40);
  const aluno1 = new Aluno("Ana", 22, "Engenharia");
  
  pessoa1.cumprimentar();
  aluno1.cumprimentar();

class Animal {
    emitirSom() {
      console.log("O animal faz um som...");
    }
  }
  
    class Cachorro extends Animal {
    emitirSom() {
      console.log("O cachorro late: Au Au!");
    }
  }
  
    class Gato extends Animal {
    emitirSom() {
      console.log("O gato mia: Miau!");
    }
  }
  
  
  const animais = [
    new Cachorro(),
    new Gato(),
    new Cachorro(),
    new Gato()
  ];
  
  animais.forEach(animal => animal.emitirSom());
   
  