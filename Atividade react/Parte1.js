class Carro {
    constructor(marca, modelo, ano) {
      this.marca = marca;
      this.modelo = modelo;
      this.ano = ano;
    }
  
    descrever() {
      console.log(`Este carro é um ${this.marca} ${this.modelo} de ${this.ano}.`);
    }
  }
  
  const carro1 = new Carro("Toyota", "Corolla", 2022);
  const carro2 = new Carro("Honda", "Civic", 2023);
  
  carro1.descrever();
  carro2.descrever();
  
class Produto {
    constructor(nome, preco, estoque) {
      this.nome = nome;
      this.preco = preco;
      this.estoque = estoque;
    }
  
    vender(quantidade) {
      if (quantidade <= this.estoque) {
        this.estoque -= quantidade;
        console.log(`Venda realizada: ${quantidade} unidade(s) de ${this.nome}.`);
      } else {
        console.log(`Estoque insuficiente para vender ${quantidade} unidade(s) de ${this.nome}.`);
      }
    }
  
    repor(quantidade) {
      this.estoque += quantidade;
      console.log(`Foram repostas ${quantidade} unidade(s) de ${this.nome}. Estoque atual: ${this.estoque}`);
    }
  }
  
 
  const produto1 = new Produto("Notebook", 3500.00, 10);
  
  produto1.vender(3);
  produto1.vender(8);
  produto1.repor(5);
   
