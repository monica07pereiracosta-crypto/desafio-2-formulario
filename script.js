
const formulario = document.getElementById("formularioInscricao");

const nome = document.getElementById("nome");
const nascimento = document.getElementById("nascimento");
const cpf = document.getElementById("cpf");
const sexo = document.getElementById("sexo");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");
const termos = document.getElementById("termos");

const mensagemSucesso = document.getElementById("mensagemSucesso");

function mostrarErro(campo, mensagem) {
    const erro = campo.parentElement.querySelector(".erro");
    erro.textContent = mensagem;
}

function limparErro(campo) {
    const erro = campo.parentElement.querySelector(".erro");
    erro.textContent = "";
}

function validarCPF(valor) {
    const numero = valor.replace(/\D/g, "");

    if (numero.length !== 11 || /^(\d)\1{10}$/.test(numero)) {
        return false;
    }

    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(numero[i]) * (10 - i);
    }

    let digito = (soma * 10) % 11;
    if (digito === 10) digito = 0;

    if (digito !== Number(numero[9])) return false;

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numero[i]) * (11 - i);
    }

    digito = (soma * 10) % 11;
    if (digito === 10) digito = 0;

    return digito === Number(numero[10]);
}

function validarEmail(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
}

function validarTelefone(valor) {
    const numero = valor.replace(/\D/g, "");
    return numero.length === 10 || numero.length === 11;
}

// Formatação automática do CPF
cpf.addEventListener("input", function () {
    let valor = cpf.value.replace(/\D/g, "").slice(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    cpf.value = valor;
});

// Formatação automática do telefone
telefone.addEventListener("input", function () {
    let valor = telefone.value.replace(/\D/g, "").slice(0, 11);

    if (valor.length > 10) {
        valor = valor.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
    } else if (valor.length > 6) {
        valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
    } else if (valor.length > 2) {
        valor = valor.replace(/^(\d{2})(\d+)/, "($1) $2");
    }

    telefone.value = valor;
});

// Limpar mensagens de erro ao digitar
[nome, nascimento, cpf, sexo, email, telefone].forEach(campo => {
    campo.addEventListener("input", () => limparErro(campo));
    campo.addEventListener("change", () => limparErro(campo));
});

// Validação do formulário
formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    mensagemSucesso.textContent = "";

    let valido = true;

    [nome, nascimento, cpf, sexo, email, telefone].forEach(limparErro);

    document.getElementById("erroTermos").textContent = "";

    if (nome.value.trim().split(/\s+/).length < 2) {
        mostrarErro(nome, "Digite seu nome completo.");
        valido = false;
    }

    if (!nascimento.value) {
        mostrarErro(nascimento, "Informe sua data de nascimento.");
        valido = false;
    } else {
        const data = new Date(nascimento.value + "T00:00:00");
        const hoje = new Date();

        if (data >= hoje) {
            mostrarErro(nascimento, "Informe uma data válida.");
            valido = false;
        }
    }

    if (!validarCPF(cpf.value)) {
        mostrarErro(cpf, "Digite um CPF válido.");
        valido = false;
    }

    if (!sexo.value) {
        mostrarErro(sexo, "Selecione uma opção.");
        valido = false;
    }

    if (!validarEmail(email.value.trim())) {
        mostrarErro(email, "Digite um e-mail válido.");
        valido = false;
    }

    if (!validarTelefone(telefone.value)) {
        mostrarErro(telefone, "Digite um telefone válido.");
        valido = false;
    }

    if (!termos.checked) {
        document.getElementById("erroTermos").textContent =
            "É necessário aceitar a declaração.";
        valido = false;
    }

    if (valido) {
        mensagemSucesso.textContent =
            "Inscrição preenchida com sucesso!";

        formulario.reset();
    }
});
