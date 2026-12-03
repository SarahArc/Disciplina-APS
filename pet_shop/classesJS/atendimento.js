class Atendimento {
    static #registrados = [];
    #data = new Date();
    #valorTotal = 0;
    #tutor;
    #itens = [];

    novoAtendimento(telefone) {
        this.#tutor = Tutor.buscarPorTelefone(telefone);
        return this.#tutor;
    }

    adicionarServico(animal, servico) {
        const item = new ItemAtendimento(animal, servico);
        this.#itens.push(item);
        return item;
    }

    calcularValorTotal() {
        let subtotal = 0;

        for (const item of this.#itens) {
            subtotal += item.calcularPreco();
        }

        this.#valorTotal = subtotal - this.calcularDesconto(subtotal);
        return this.#valorTotal;
    }

    calcularDesconto(subtotal) {
        return this.#itens.length >= 3 ? subtotal * 0.10 : 0;
    }

    registrar() {
        const total = this.calcularValorTotal();
        Atendimento.#registrados.push(this);

        return `Atendimento registrado em ${this.#data.toLocaleDateString("pt-BR")} ` +
            `para ${this.#tutor.obterNome()}. Total: R$ ${total.toFixed(2)}`;
    }
}