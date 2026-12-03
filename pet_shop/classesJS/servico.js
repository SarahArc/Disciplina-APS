class Servico {
    #tipo;
    #precoPequeno;
    #precoMedio;
    #precoGrande;

    constructor(tipo, precoPequeno, precoMedio, precoGrande) {
        if (!["BANHO", "TOSA", "HIDRATACAO", "PACOTE_COMPLETO"].includes(tipo)) {
            throw new Error("Serviço inválido.");
        }
        this.#tipo = tipo;
        this.#precoPequeno = precoPequeno;
        this.#precoMedio = precoMedio;
        this.#precoGrande = precoGrande;
    }

    obterPreco(porte) {
        const precos = {
            PEQUENO: this.#precoPequeno,
            MEDIO: this.#precoMedio,
            GRANDE: this.#precoGrande
        };
        return precos[porte];
    }
}