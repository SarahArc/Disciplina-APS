class Animal {
    #nome;
    #porte;

    constructor(nome, porte) {
        if (!["PEQUENO", "MEDIO", "GRANDE"].includes(porte)) {
            throw new Error("Porte inválido.");
        }
        this.#nome = nome;
        this.#porte = porte;
    }

    obterNome() {
        return this.#nome;
    }

    obterPorte() {
        return this.#porte;
    }
}