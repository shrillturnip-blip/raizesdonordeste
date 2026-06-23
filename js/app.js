document.addEventListener("DOMContentLoaded", function () {

    var lgpdBanner = document.getElementById("banner-lgpd");
    var btnAceitar = document.getElementById("btn-aceitar-lgpd");

    // Check de aceite no modal
    // Limpa as respostas antigas
    sessionStorage.removeItem("raizes_lgpd_accepted");
    localStorage.removeItem("raizes_lgpd_accepted");

    // Logica da LGPD: se não achar o aceite em nenhum lugar mostra o banner
    if (!sessionStorage.getItem("raizes_lgpd_accepted") && !localStorage.getItem("raizes_lgpd_accepted")) {
        // Um pequeno delay 
        setTimeout(function () {
            lgpdBanner.style.display = "flex"; // flex para centralizar o modal na tela
        }, 500);
    }

    btnAceitar.addEventListener("click", function () {
        lgpdBanner.style.display = "none";
        // Anota no navegador que ja aceitou,
        sessionStorage.setItem("raizes_lgpd_accepted", "true");
        localStorage.setItem("raizes_lgpd_accepted", "true");
    });
    // form de login
    var loginForm = document.getElementById("form-login");
    var entradaUsuarioID = document.getElementById("id-usuario");
    var checkboxLembrarme = document.getElementById("lembrar-mim");

    // Se a opcao "Lembrar-me" foi usada antes faz autocomplete
    var usuarioSalvoID = localStorage.getItem("raizes_saved_user");
    if (usuarioSalvoID) {
        entradaUsuarioID.value = usuarioSalvoID;
        checkboxLembrarme.checked = true;
    }

    /* for i in range(9, 11):
            valor = sum(int(cpf_str[num]) * ((i + 1) - num) for num in range(i))
            digito = (valor * 10) % 11
            if digito == 10 or digito == 11:
                digito = 0
            if digito != int(cpf_str[i]):
                return False
        return True*/


    function validarCPF(cpf_str) {
        if (cpf_str.length !== 11) return false;
        if (/^(\d)\1{10}$/.test(cpf_str)) return false;

        for (var i = 9; i < 11; i++) {
            var valor = 0;
            for (var num = 0; num < i; num++) {
                valor += parseInt(cpf_str[num]) * ((i + 1) - num);
            }
            var digito = (valor * 10) % 11;
            if (digito === 10 || digito === 11) {
                digito = 0;
            }
            if (digito !== parseInt(cpf_str[i])) {
                return false;
            }
        }
        return true;
    }

    entradaUsuarioID.addEventListener("input", function (e) {
        var raw = e.target.value.replace(/\D/g, "");
        if (raw.length > 11) {
            raw = raw.substring(0, 11);
        }

        var formatado = raw;
        if (raw.length === 11) {
            if (validarCPF(raw)) {
                formatado = raw.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
            } else {
                formatado = raw.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
            }
        }
        e.target.value = formatado;
    });

    // Acao do formulario de login
    var formCadastro = document.getElementById("form-cadastro");
    var linkCadastro = document.getElementById("link-cadastro");
    var btnVoltarLogin = document.getElementById("btn-voltar-login");
    var nomeCadastroInput = document.getElementById("nome-cadastro");
    var divisor = document.querySelector(".divisor");
    var socialLogin = document.querySelector(".social-login");

    var usuarioAtualID = "";

    function toggleForms(showCadastro) {
        if (showCadastro) {
            loginForm.style.display = "none";
            divisor.style.display = "none";
            socialLogin.style.display = "none";
            formCadastro.style.display = "block";
        } else {
            loginForm.style.display = "block";
            divisor.style.display = "flex";
            socialLogin.style.display = "block";
            formCadastro.style.display = "none";
        }
    }

    linkCadastro.addEventListener("click", function (e) {
        e.preventDefault();
        toggleForms(true);
    });

    btnVoltarLogin.addEventListener("click", function () {
        toggleForms(false);
    });

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        usuarioAtualID = entradaUsuarioID.value.trim();

        if (!usuarioAtualID) {
            mostrarAlerta("Por favor, preencha o CPF ou Telefone.", "error");
            return;
        }

        var apenasNumeros = usuarioAtualID.replace(/\D/g, "");
        if (apenasNumeros.length < 11) {
            mostrarAlerta("Insira um CPF ou Telefone válido (11 dígitos).", "error");
            return;
        }

        // Puxa db de usuários salvo no navegador
        var usuariosCadastrados = JSON.parse(localStorage.getItem("raizes_db_users")) || {};

        if (usuariosCadastrados[usuarioAtualID]) {

            if (checkboxLembrarme.checked) {
                localStorage.setItem("raizes_saved_user", usuarioAtualID);
            } else {
                localStorage.removeItem("raizes_saved_user");
            }

            // Grava quem é o usuário
            localStorage.setItem("raizes_current_user", JSON.stringify(usuariosCadastrados[usuarioAtualID]));
            mostrarAlerta("Bem-vindo de volta, " + usuariosCadastrados[usuarioAtualID].name + "!");

            // Joga ele pro app principal depois de um tempinho
            setTimeout(function () {
                window.location.href = "dashboard.html";
            }, 1500);
        } else {
            mostrarAlerta("Número não encontrado. Por favor, identifique-se.", "info");
            toggleForms(true);
        }
    });

    // Submissao do cadastro
    formCadastro.addEventListener("submit", function (e) {
        e.preventDefault();

        var nome = nomeCadastroInput.value.trim();
        if (!nome) {
            mostrarAlerta("Por favor, insira seu nome.", "error");
            return;
        }

        if (!usuarioAtualID) {
            usuarioAtualID = entradaUsuarioID.value.trim();
            if (!usuarioAtualID) {
                mostrarAlerta("Por favor, volte e informe seu CPF ou Telefone antes de cadastrar.", "error");
                return;
            }
        }

        var apenasNumerosCad = usuarioAtualID.replace(/\D/g, "");
        if (apenasNumerosCad.length < 11) {
            mostrarAlerta("Insira um CPF ou Telefone válido (11 dígitos).", "error");
            return;
        }

        var dbUsers = JSON.parse(localStorage.getItem("raizes_db_users")) || {};
        dbUsers[usuarioAtualID] = { name: nome };
        localStorage.setItem("raizes_db_users", JSON.stringify(dbUsers));

        if (checkboxLembrarme.checked) {
            localStorage.setItem("raizes_saved_user", usuarioAtualID);
        } else {
            localStorage.removeItem("raizes_saved_user");
        }

        localStorage.setItem("raizes_current_user", JSON.stringify(dbUsers[usuarioAtualID]));
        mostrarAlerta("Cadastro realizado com sucesso! Entrando...");
        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 1500);
    });

    // lógica do botão secreto do KDS
    var btnSecretoKds = document.getElementById("btn-secreto-kds");
    if (btnSecretoKds) {
        var clicks = 0;
        var lastClickTime = 0;

        btnSecretoKds.addEventListener("click", function () {
            var currentTime = new Date().getTime();
            if (currentTime - lastClickTime < 1000) {
                clicks++;
            } else {
                clicks = 1;
            }
            lastClickTime = currentTime;

            // Exige 3 cliques pra abrir o painel oculto de gestão
            if (clicks === 3) {
                clicks = 0;
                var senha = prompt("Acesso Restrito - Gerência\nInsira a senha do administrador:");
                if (senha === "admin123") {
                    window.location.href = "admin.html";
                } else if (senha !== null) {
                    mostrarAlerta("Senha incorreta!", "error");
                }
            }
        });
    }

});
