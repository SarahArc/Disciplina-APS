class Tutor {
    static #tutores = [];
    #nome;
    #telefone;
    #animais = [];

    constructor(nome, telefone) {
        this.#nome = nome;
        this.#telefone = telefone;
        Tutor.#tutores.push(this);
    }

    obterNome() {
        return this.#nome;
    }

    adicionarAnimal(nome, porte) {
        let animal = this.#animais.find(a => a.obterNome() === nome);

        if (!animal) {
            animal = new Animal(nome, porte);
            this.#animais.push(animal);
        }
        return animal;
    }

    static buscarPorTelefone(telefone) {
        return Tutor.#tutores.find(t => t.#telefone === telefone);
    }
}