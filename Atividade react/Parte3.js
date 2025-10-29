import React, { useEffect } from "react";

class ContaBancaria {
  #saldo;
  constructor() {
    this.#saldo = 0;
  }

  depositar(valor) {
    if (valor > 0) {
      this.#saldo += valor;
      console.log(`Depósito de R$${valor} realizado com sucesso.`);
    } else {
      console.log("Valor de depósito inválido!");
    }
  }

  sacar(valor) {
    if (valor <= 0) {
      console.log("Valor de saque inválido!");
    } else if (valor > this.#saldo) {
      console.log("Saldo insuficiente!");
    } else {
      this.#saldo -= valor;
      console.log(`Saque de R$${valor} realizado com sucesso.`);
    }
  }

  verSaldo() {
    console.log(`Saldo atual: R$${this.#saldo}`);
  }
}

class Usuario {
  #senha;
  #email;

  constructor(email, senha) {
    this.#email = email;
    this.setSenha(senha);
  }

  setSenha(novaSenha) {
    if (novaSenha.length >= 6) {
      this.#senha = novaSenha;
      console.log("Senha definida com sucesso!");
    } else {
      console.log("A senha deve ter pelo menos 6 caracteres!");
    }
  }

  autenticar(senhaInformada) {
    if (senhaInformada === this.#senha) {
      console.log("Autenticação bem-sucedida!");
      return true;
    } else {
      console.log("Senha incorreta!");
      return false;
    }
  }
}

export default function App() {
  useEffect(() => {
    const conta = new ContaBancaria();
    conta.verSaldo();
    conta.depositar(100);
    conta.sacar(30);
    conta.sacar(100);
    conta.depositar(-20);
    conta.verSaldo();

    const usuario = new Usuario("joao@email.com", "12345");
    usuario.setSenha("abc123");
    usuario.autenticar("teste");
    usuario.autenticar("abc123");
  }, []);

  return (
    <div>
      <h1>Encapsulamento em JavaScript</h1>
      <p>Abra o console do navegador para ver os resultados.</p>
    </div>
  );
}
