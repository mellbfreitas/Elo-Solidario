
// CADASTRO DE USUÁRIO

const formularioCadastro = document.getElementById("form-cadastro-usuario");

if (formularioCadastro) {

    formularioCadastro.addEventListener("submit", function(event) {

        event.preventDefault();

        // Capturar os dados
        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;
        const telefone = document.getElementById("telefone").value;
        const senha = document.getElementById("senha").value;
        const confirmarSenha = document.getElementById("confirmar-senha").value;

        // Verificar se as senhas são iguais
        if (senha !== confirmarSenha) {
            alert("As senhas não coincidem!");
            return;
        }

        // Buscar usuários já cadastrados
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // Verificar se o e-mail já existe
        const usuarioExistente = usuarios.find(usuario => usuario.email === email);

        if (usuarioExistente) {
            alert("Este e-mail já está cadastrado!");
            return;
        }

        // Criar novo usuário
        const novoUsuario = {
            nome: nome,
            email: email,
            telefone: telefone,
            senha: senha
        };

        // Salvar usuário
        usuarios.push(novoUsuario);

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Cadastro realizado com sucesso!");

       // Ir para a página de login
window.location.href = "login.html";

    });

}


// LOGIN DE USUÁRIO

const formularioLogin = document.getElementById("form-login");

if (formularioLogin) {

    formularioLogin.addEventListener("submit", function(event) {

        event.preventDefault();

        // Capturar os dados digitados
        const email = document.getElementById("email").value;
        const senha = document.getElementById("senha").value;

        // Buscar usuários cadastrados
        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        // Verificar se existe um usuário com esses dados
        const usuarioEncontrado = usuarios.find(function(usuario) {
            return usuario.email === email && usuario.senha === senha;
        });

        if (usuarioEncontrado) {

            alert("Login realizado com sucesso! Bem-vindo(a), " + usuarioEncontrado.nome + "!");

            // Salvar usuário conectado
            localStorage.setItem("usuarioLogado", JSON.stringify({
                nome: usuarioEncontrado.nome,
                email: usuarioEncontrado.email
            }));

            // Verificar se existe uma página para retornar
const paginaRetorno = localStorage.getItem("paginaRetorno");

if (paginaRetorno) {
    localStorage.removeItem("paginaRetorno");
    window.location.href = paginaRetorno;
} else {
    window.location.href = "index.html";
}

        } else {

            alert("E-mail ou senha incorretos!");

        }

    });

}



// PESQUISA E FILTROS DE CAMPANHAS

const campoPesquisa = document.getElementById("pesquisa-campanha");
const botaoPesquisar = document.getElementById("botao-pesquisar");
const botoesFiltro = document.querySelectorAll(".filtro");
const cardsCampanha = document.querySelectorAll(".card-campanha");

if (campoPesquisa && botaoPesquisar && cardsCampanha.length > 0) {

    let categoriaSelecionada = "todas";

    function filtrarCampanhas() {

        const pesquisa = campoPesquisa.value.toLowerCase();

        let campanhasEncontradas = 0;
        cardsCampanha.forEach(function(card) {

            const nomeCampanha = card.querySelector("h3").textContent.toLowerCase();
            const categoria = card.dataset.categoria;

            const correspondePesquisa = nomeCampanha.includes(pesquisa);

            const correspondeCategoria = categoriaSelecionada === "todas" ||
                categoria.split(" ").includes(categoriaSelecionada);

            if (correspondePesquisa && correspondeCategoria) {
                card.style.display = "block";
                campanhasEncontradas++;
            } else {
                card.style.display = "none";
    }

        });
        const mensagemVazia = document.getElementById("mensagem-vazia");
            if (mensagemVazia) {
                mensagemVazia.style.display = campanhasEncontradas === 0 ? "block" : "none";
        }

    }

    // Pesquisar ao clicar no botão
    botaoPesquisar.addEventListener("click", filtrarCampanhas);

    // Pesquisar enquanto digita
    campoPesquisa.addEventListener("input", filtrarCampanhas);

    // Filtrar por categoria
    botoesFiltro.forEach(function(botao) {

        botao.addEventListener("click", function() {

            categoriaSelecionada = botao.dataset.filtro;

            botoesFiltro.forEach(function(item) {
                item.classList.remove("ativo");
            });

            botao.classList.add("ativo");

            filtrarCampanhas();

        });

    });

}


// SESSÃO DO USUÁRIO

const menusBotoes = document.querySelectorAll(".menu-botoes");

menusBotoes.forEach(function(menuBotoes) {

    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

    if (usuarioLogado) {

       menuBotoes.innerHTML = `
        <span id="nome-usuario" class="nome-usuario"></span>
        <a href="perfil.html" class="link-perfil">Meu Perfil</a>
        <a href="#" class="link-sair botao-sair">Sair</a>
    `;

        menuBotoes.querySelector("#nome-usuario").textContent =
            "Olá, " + usuarioLogado.nome;

        menuBotoes.querySelector(".botao-sair").addEventListener("click", function(event) {

            event.preventDefault();

            localStorage.removeItem("usuarioLogado");

            alert("Você saiu da sua conta!");

            window.location.href = "index.html";

        });

    }

});


// MENSAGEM PERSONALIZADA DE CONFIRMAÇÃO

const mensagemConfirmacao = document.getElementById("mensagem-confirmacao");

if (mensagemConfirmacao) {

    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

    if (usuarioLogado) {

        mensagemConfirmacao.textContent =
            "Obrigado, " + usuarioLogado.nome + ", por fazer parte dessa corrente!";

    }

}


// PROTEÇÃO DA PÁGINA DE DOAÇÃO

if (window.location.pathname.endsWith("doacao.html")) {

    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));

    if (!usuarioLogado) {

        alert("Para fazer uma doação, você precisa entrar na sua conta ou se cadastrar!");
        localStorage.setItem("paginaRetorno", "doacao.html");
        window.location.href = "login.html";

    }

}

// PREENCHER DADOS DO USUÁRIO NA DOAÇÃO

const campoNomeDoacao = document.getElementById("nome");
const campoEmailDoacao = document.getElementById("email");
const campoTelefoneDoacao = document.getElementById("telefone");

if (campoNomeDoacao && campoEmailDoacao && campoTelefoneDoacao) {

    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    if (usuarioLogado) {

        const usuario = usuarios.find(function(item) {
            return item.email === usuarioLogado.email;
        });

        if (usuario) {
            campoNomeDoacao.value = usuario.nome;
            campoEmailDoacao.value = usuario.email;
            campoTelefoneDoacao.value = usuario.telefone;
        }

    }

}

// DADOS DO PERFIL DO USUÁRIO

const perfilNome = document.getElementById("perfil-nome");
const perfilEmail = document.getElementById("perfil-email");
const perfilTelefone = document.getElementById("perfil-telefone");

if (perfilNome && perfilEmail && perfilTelefone) {

    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
    const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

if (!usuarioLogado) {

    alert("Para fazer uma doação, você precisa entrar na sua conta ou se cadastrar!");

    localStorage.setItem("paginaRetorno", "doacao.html");

    window.location.href = "login.html";

} else {

        const usuario = usuarios.find(function(item) {
            return item.email === usuarioLogado.email;
        });

        if (usuario) {

            perfilNome.textContent = usuario.nome;
            perfilEmail.textContent = usuario.email;
            perfilTelefone.textContent = usuario.telefone;

        }

    }

}

// SAIR DA CONTA PELO PERFIL

const botaoSairPerfil = document.getElementById("botao-sair-perfil");

if (botaoSairPerfil) {

    botaoSairPerfil.addEventListener("click", function() {

        localStorage.removeItem("usuarioLogado");

        alert("Você saiu da sua conta!");

        window.location.href = "index.html";

    });

}


// ==========================================
// MENU MOBILE
// ==========================================

const menu = document.querySelector(".menu");
const menuLista = document.querySelector(".menu ul");

if (menu && menuLista) {

    // Cria o botão do menu
    const menuToggle = document.createElement("button");

    menuToggle.classList.add("menu-toggle");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = "☰";

    // Coloca o botão dentro do menu
    menu.insertBefore(menuToggle, menuLista);

    // Abrir e fechar menu
    menuToggle.addEventListener("click", function () {

        menuLista.classList.toggle("ativo");

        const aberto = menuLista.classList.contains("ativo");

        menuToggle.setAttribute("aria-expanded", aberto);

        menuToggle.innerHTML = aberto ? "✕" : "☰";
    });


    // Fecha o menu quando clicar em algum link
    const linksMenu = menuLista.querySelectorAll("a");

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function () {
            menuLista.classList.remove("ativo");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = "☰";
        });

    });

}