console.log("Teste de carregamento!")

class Atendente {
    #nome;
    #login;
    #senha;

    constructor(nome, login, senha) {
        this.#nome = nome;
        this.#login = login;
        this.#senha = senha;
    }

    fazerLogin(login, senha) {
        return login === this.#login && senha === this.#senha;
        }


    cadastrarTutor(nome, telefone) {
            return new Tutor(nome, telefone);
        }
}

const atendente = new Atendente("Fulano", "Fulano", "12345");