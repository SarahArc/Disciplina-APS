const servicos = {
    BANHO: new Servico("BANHO", 30, 40, 50),
    TOSA: new Servico("TOSA", 35, 45, 60),
    HIDRATACAO: new Servico("HIDRATACAO", 25, 35, 45),
    PACOTE_COMPLETO: new Servico("PACOTE_COMPLETO", 80, 100, 130)
};

const form = document.getElementById("formAtendimento");
const inputTutor = document.getElementById("tutor");
const inputPhone = document.getElementById("phone");
const tabela = document.getElementById("animais");
const total = document.getElementById("total");
const mensagem = document.getElementById("mensagem");

const linha = `
    <tr>
        <td><input type="text" class="nome" aria-label="Nome"></td>
        <td>
            <select class="porte" aria-label="Porte">
                <option value="">Selecione</option>
                <option value="PEQUENO">Pequeno</option>
                <option value="MEDIO">Médio</option>
                <option value="GRANDE">Grande</option>
            </select>
        </td>
        <td>
            <select class="servico" aria-label="Serviço">
                <option value="">Selecione</option>
                <option value="BANHO">Banho</option>
                <option value="TOSA">Tosa</option>
                <option value="HIDRATACAO">Hidratação</option>
                <option value="PACOTE_COMPLETO">Pacote completo</option>
            </select>
        </td>
        <td class="preco"></td>
    </tr>`;

tabela.innerHTML = linha.repeat(5);

function lerLinhas() {
    return [...tabela.rows].map(tr => ({
        nome: tr.querySelector(".nome").value.trim(),
        porte: tr.querySelector(".porte").value,
        servico: tr.querySelector(".servico").value,
        preco: tr.querySelector(".preco")
    }));
}

function lerTelefone() {
    return inputPhone.value.replace(/\D/g, "");
}

// Atualiza os preços e o total na tela
tabela.addEventListener("change", function () {
    const previa = new Atendimento();

    for (const l of lerLinhas()) {
        l.preco.textContent = "";

        if (l.porte && l.servico) {
            const animal = new Animal(l.nome, l.porte);
            const item = previa.adicionarServico(animal, servicos[l.servico]);
            l.preco.textContent = `R$ ${item.calcularPreco().toFixed(2)}`;
        }
    }
    total.textContent = `R$ ${previa.calcularValorTotal().toFixed(2)}`;
});

// Preenche o nome quando o telefone já está cadastrado
inputPhone.addEventListener("change", function () {
    const tutor = Tutor.buscarPorTelefone(lerTelefone());

    if (tutor) {
        inputTutor.value = tutor.obterNome();
    }
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const nome = inputTutor.value.trim();
    const telefone = lerTelefone();
    const preenchidas = lerLinhas().filter(l => l.nome || l.porte || l.servico);

    if (nome === "" || telefone === "") {
        mensagem.textContent = "Preencha o tutor e o telefone.";
        return;
    }
    if (preenchidas.length === 0 || preenchidas.some(l => !l.nome || !l.porte || !l.servico)) {
        mensagem.textContent = "Preencha nome, porte e serviço de cada animal.";
        return;
    }
    // O mesmo animal não pode ter dois portes
    const portes = {};
    for (const l of preenchidas) {
        if (portes[l.nome] && portes[l.nome] !== l.porte) {
            mensagem.textContent = `${l.nome} está com portes diferentes.`;
            return;
        }
        portes[l.nome] = l.porte;
    }

    const atendimento = new Atendimento();
    let tutor = atendimento.novoAtendimento(telefone);

    if (tutor && tutor.obterNome() !== nome) {
        mensagem.textContent = `Este telefone é de ${tutor.obterNome()}.`;
        return;
    }
    if (!tutor) {
        atendente.cadastrarTutor(nome, telefone);
        tutor = atendimento.novoAtendimento(telefone);
    }

    for (const l of preenchidas) {
        const animal = tutor.adicionarAnimal(l.nome, l.porte);

        if (animal.obterPorte() !== l.porte) {
            mensagem.textContent = `${l.nome} já está cadastrado com outro porte.`;
            return;
        }
        atendimento.adicionarServico(animal, servicos[l.servico]);
    }

    mensagem.textContent = atendimento.registrar();
    form.reset();
    lerLinhas().forEach(l => l.preco.textContent = "");
    total.textContent = "R$ 0.00";
});