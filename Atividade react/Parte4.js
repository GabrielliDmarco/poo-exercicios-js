import React, { useEffect } from "react";

class Funcionario {
  constructor(nome) {
    this.nome = nome;
  }

  calcularSalario() {
    return 0;
  }
}

class FuncionarioHorista extends Funcionario {
  constructor(nome, horasTrabalhadas, valorHora) {
    super(nome);
    this.horasTrabalhadas = horasTrabalhadas;
    this.valorHora = valorHora;
  }

  calcularSalario() {
    return this.horasTrabalhadas * this.valorHora;
  }
}

class FuncionarioAssalariado extends Funcionario {
  constructor(nome, salarioMensal) {
    super(nome);
    this.salarioMensal = salarioMensal;
  }

  calcularSalario() {
    return this.salarioMensal;
  }
}

class Forma {
  calcularArea() {
    return 0;
  }
}

class Quadrado extends Forma {
  constructor(lado) {
    super();
    this.lado = lado;
  }

  calcularArea() {
    return this.lado * this.lado;
  }
}

class Retangulo extends Forma {
  constructor(base, altura) {
    super();
    this.base = base;
    this.altura = altura;
  }

  calcularArea() {
    return this.base * this.altura;
  }
}

class Circulo extends Forma {
  constructor(raio) {
    super();
    this.raio = raio;
  }

  calcularArea() {
    return Math.PI * (this.raio ** 2);
  }
}

export default function App() {
  useEffect(() => {
    console.log("=== Funcionários ===");
    const funcionarios = [
      new FuncionarioHorista("João", 160, 25),
      new FuncionarioAssalariado("Maria", 4000),
      new FuncionarioHorista("Carlos", 120, 30)
    ];
    funcionarios.forEach(f =>
      console.log(`${f.nome} - Salário: R$${f.calcularSalario()}`)
    );

    console.log("\n=== Formas ===");
    const formas = [
      new Quadrado(4),
      new Retangulo(5, 3),
      new Circulo(2)
    ];
    formas.forEach(forma =>
      console.log(`Área da ${forma.constructor.name}: ${forma.calcularArea().toFixed(2)}`)
    );
  }, []);

  return (
    <div>
      <h1>Polimorfismo em JavaScript</h1>
      <p>Abra o console do navegador para ver os resultados.</p>
    </div>
  );
}
