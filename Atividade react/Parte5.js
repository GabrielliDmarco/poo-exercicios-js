import React, { useEffect } from "react";

export default function App() {
  useEffect(() => {
    class Pessoa {
      constructor(nome, idade) {
        this.nome = nome;
        this.idade = idade;
      }

      apresentar() {
        return `Olá! Meu nome é ${this.nome} e tenho ${this.idade} anos.`;
      }
    }

    class Aluno extends Pessoa {
      #notas = [];

      constructor(nome, idade, matricula, curso) {
        super(nome, idade);
        this.matricula = matricula;
        this.curso = curso;
      }

      adicionarNota(nota) {
        if (nota >= 0 && nota <= 10) {
          this.#notas.push(nota);
        } else {
          console.log(`Nota inválida (${nota}). Deve estar entre 0 e 10.`);
        }
      }

      calcularMedia() {
        if (this.#notas.length === 0) return 0;
        const soma = this.#notas.reduce((a, b) => a + b, 0);
        return soma / this.#notas.length;
      }

      apresentar() {
        return `Sou o aluno ${this.nome}, do curso de ${this.curso}. Minha média é ${this.calcularMedia().toFixed(2)}.`;
      }
    }

    class Professor extends Pessoa {
      constructor(nome, idade, disciplina) {
        super(nome, idade);
        this.disciplina = disciplina;
      }

      apresentar() {
        return `Sou o professor ${this.nome}, leciono ${this.disciplina}.`;
      }
    }

    class Turma {
      constructor(codigo, professor) {
        this.codigo = codigo;
        this.professor = professor;
        this.alunos = [];
      }

      adicionarAluno(aluno) {
        this.alunos.push(aluno);
      }

      listarTurma() {
        console.log(`\nTurma: ${this.codigo}`);
        console.log(`Professor: ${this.professor.nome}`);
        console.log("Alunos:");
        this.alunos.forEach(a =>
          console.log(` - ${a.nome} (Média: ${a.calcularMedia().toFixed(2)})`)
        );
      }
    }

    const prof1 = new Professor("Mariana", 35, "Programação Orientada a Objetos");

    const aluno1 = new Aluno("João", 20, "A001", "Engenharia de Software");
    aluno1.adicionarNota(8);
    aluno1.adicionarNota(9);

    const aluno2 = new Aluno("Ana", 22, "A002", "Engenharia de Software");
    aluno2.adicionarNota(10);
    aluno2.adicionarNota(7);

    const turma = new Turma("POO2025", prof1);
    turma.adicionarAluno(aluno1);
    turma.adicionarAluno(aluno2);

    console.log(prof1.apresentar());
    console.log(aluno1.apresentar());
    console.log(aluno2.apresentar());
    turma.listarTurma();
  }, []);

  return (
    <div>
      <h1>🏫 Sistema de Gestão de Alunos (POO em JavaScript)</h1>
      <p>Abra o console do navegador para ver os resultados.</p>
    </div>
  );
}
