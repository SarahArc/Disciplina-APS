class ItemAtendimento {
    #animal;
    #servico;
    #preco;

    constructor(animal, servico) {
        this.#animal = animal;
        this.#servico = servico;
        this.#preco = this.calcularPreco();
    }

    calcularPreco() {
        return this.#servico.obterPreco(this.#animal.obterPorte());
    }
}