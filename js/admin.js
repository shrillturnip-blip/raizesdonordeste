document.addEventListener("DOMContentLoaded", function () {


    var pratosIlustrativos = [
        { id: "101", name: "Tapioca de Carne de Sol", category: "Tapiocas", price: 18.90 },
        { id: "102", name: "Tapioca de Queijo Coalho", category: "Tapiocas", price: 14.90 },
        { id: "201", name: "Cuscuz Raízes", category: "Cuscuz", price: 22.90 },
        { id: "301", name: "Suco de Caju", category: "Bebidas", price: 8.50 },
        { id: "302", name: "Refrigerante Lata", category: "Bebidas", price: 6.00 }
    ];

    var tabelaCorpo = document.getElementById("lista-pratos-admin");


    function desenharTabela() {
        var htmlFinal = "";

        if (pratosIlustrativos.length === 0) {
            htmlFinal = "<tr><td colspan='4' style='text-align:center;'>Nenhum prato cadastrado.</td></tr>";
        } else {
            for (var i = 0; i < pratosIlustrativos.length; i++) {
                var prato = pratosIlustrativos[i];

                htmlFinal += "<tr>";
                htmlFinal += "<td data-label='Nome'>" + prato.name + "</td>";
                htmlFinal += "<td data-label='Categoria'>" + prato.category + "</td>";
                htmlFinal += "<td data-label='Preço (R$)'>R$ <span id='preco-display-" + prato.id + "'>" + prato.price.toFixed(2) + "</span></td>";

                htmlFinal += "<td style='text-align: center;' data-label='Ações'>";
                htmlFinal += "<button class='acao-admin' style='margin-right: 0.5rem;' onclick=\"editarPrecoSimulado('" + prato.id + "', '" + prato.name + "')\">Editar</button>";
                htmlFinal += "<button class='acao-admin acao-remover' onclick=\"removerPratoSimulado('" + prato.id + "')\">Excluir</button>";
                htmlFinal += "</td>";
                htmlFinal += "</tr>";
            }
        }

        tabelaCorpo.innerHTML = htmlFinal;
    }


    var formAdd = document.getElementById("form-add-prato");
    formAdd.addEventListener("submit", function (e) {
        e.preventDefault();

        var nome = document.getElementById("add-nome").value;
        var categoria = document.getElementById("add-categoria").value;
        var preco = parseFloat(document.getElementById("add-preco").value);

        var novoId = Math.floor(Math.random() * 1000).toString();

        pratosIlustrativos.push({
            id: novoId,
            name: nome,
            category: categoria,
            price: preco
        });


        formAdd.reset();

        desenharTabela();
        mostrarAlerta("Prato '" + nome + "' adicionado com sucesso!", "success");
    });


    var seletorFilial = document.getElementById("seletor-filial");
    if (seletorFilial) {
        seletorFilial.addEventListener("change", function () {
            mostrarAlerta("Carregando cardápio da filial selecionada...", "info");
        });
    }

    var modalEdit = document.getElementById("modal-editar-preco");
    var inputEditPreco = document.getElementById("input-novo-preco");
    var btnSalvarEdit = document.getElementById("btn-salvar-edit");
    var btnCancelarEdit = document.getElementById("btn-cancelar-edit");
    var textoEditPrato = document.getElementById("texto-edit-prato");

    var idPratoEmEdicao = null;

    btnCancelarEdit.addEventListener("click", function () {
        modalEdit.style.display = "none";
        idPratoEmEdicao = null;
    });

    btnSalvarEdit.addEventListener("click", function () {
        if (!idPratoEmEdicao) return;

        var novoPreco = inputEditPreco.value;
        if (novoPreco !== "") {
            var precoNum = parseFloat(novoPreco);
            if (!isNaN(precoNum)) {
                for (var j = 0; j < pratosIlustrativos.length; j++) {
                    if (pratosIlustrativos[j].id === idPratoEmEdicao) {
                        pratosIlustrativos[j].price = precoNum;
                        break;
                    }
                }
                desenharTabela();
                mostrarAlerta("Preço atualizado com sucesso!", "success");
                modalEdit.style.display = "none";
                idPratoEmEdicao = null;
            } else {
                mostrarAlerta("Valor numérico inválido.", "error");
            }
        } else {
            mostrarAlerta("Por favor, preencha o novo preço.", "error");
        }
    });


    window.editarPrecoSimulado = function (idStr, nomePrato) {
        idPratoEmEdicao = idStr;
        textoEditPrato.textContent = "Novo preço para: " + nomePrato;


        for (var j = 0; j < pratosIlustrativos.length; j++) {
            if (pratosIlustrativos[j].id === idStr) {
                inputEditPreco.value = pratosIlustrativos[j].price.toFixed(2);
                break;
            }
        }

        modalEdit.style.display = "flex";
    };


    window.removerPratoSimulado = function (idStr) {
        mostrarConfirmacao("Tem certeza que deseja excluir este prato?", function () {
            var novaLista = [];
            for (var k = 0; k < pratosIlustrativos.length; k++) {
                if (pratosIlustrativos[k].id !== idStr) {
                    novaLista.push(pratosIlustrativos[k]);
                }
            }
            pratosIlustrativos = novaLista;
            desenharTabela();
            mostrarAlerta("Prato removido.", "success");
        });
    };


    desenharTabela();
});
