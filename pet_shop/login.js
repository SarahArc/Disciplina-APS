
const formLogin = document.getElementById("formLogin");
const inputLogin = document.getElementById("login");
const inputSenha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");

formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    const login = inputLogin.value.trim();
    const senha = inputSenha.value;

    if (login === "" || senha === "") {
        mensagem.textContent = "Preencha o login e a senha.";
    } else if (senha.length < 3) {
        mensagem.textContent = "A senha deve ter pelo menos 3 caracteres.";
    } else if (!atendente.fazerLogin(login, senha)) {
        mensagem.textContent = "Login ou senha incorretos.";
    } else {
        mensagem.textContent = "Redirecionando...";
        window.location.href = "pagina_inicial/index.html";
    }
});