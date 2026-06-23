document.addEventListener("DOMContentLoaded", () => {

    let carrinho = [];
    let pontosFidelidade = 0;
    const VALOR_DESCONTO = 5.00; // desconto fixo por 100 pontos, (fazer calculo?)


    const menuContainer = document.getElementById("container-cardapio");
    const carrinhoItemsContainer = document.getElementById("itens-carrinho");
    const carrinhoBadge = document.getElementById("badge-carrinho");
    const carrinhoSubtotalEl = document.getElementById("subtotal-carrinho");
    const carrinhoTotalEl = document.getElementById("total-carrinho");
    const btnPay = document.getElementById("btn-pagar");
    const usePointsCheckbox = document.getElementById("use-points");


    const navBtns = document.querySelectorAll(".btn-nav");
    const views = document.querySelectorAll(".secao-visao");
    const bottomNav = document.getElementById("nav-inferior");

    // Alternar tela
    function mudarTela(viewId) {
        views.forEach(v => v.classList.remove("active"));
        document.getElementById(viewId).classList.add("active");

        navBtns.forEach(btn => {
            if (btn.dataset.target === viewId) btn.classList.add("active");
            else btn.classList.remove("active");
        });
    }

    navBtns.forEach(btn => {
        btn.addEventListener("click", () => mudarTela(btn.dataset.target));
    });

    //  Carrega usuario logado ou usa placeholder
    const usuarioLogado = JSON.parse(localStorage.getItem("raizes_current_user")) || {};
    const dadosUsuario = {
        "name": usuarioLogado.name || "Visitante",
        "pontos_fidelidade": 200,
        "cupons_ativos": [
            { "id": "BEMVINDO10", "description": "10% de desconto na primeira compra", "validity": "30/06/2026" },
            { "id": "RAIZES5", "description": "R$ 5,00 off em pedidos acima de R$ 30", "validity": "15/07/2026" }
        ],
        "pedidos_antigos": JSON.parse(sessionStorage.getItem("raizes_session_orders")) || []
    };

    const cardapioPorUnidade = {
        centro: [
            {
                "name": "Tapiocas Clássicas",
                "items": [
                    { "id": "t1", "name": "Tapioca de Carne de Sol", "description": "Com queijo coalho derretido e manteiga da terra.", "price": 22.50, "image": "assets/img/tapioca_carne_sol.avif" },
                    { "id": "t2", "name": "Tapioca de Frango", "description": "Com requeijão cremoso e milho verde.", "price": 18.00, "image": "assets/img/tapioca_frango.jpg" },
                    { "id": "t3", "name": "Tapioca Mista", "description": "Queijo muçarela e presunto tradicional.", "price": 16.00, "image": "assets/img/tapioca_mista.webp" },
                    { "id": "t4", "name": "Tapioca de Queijo Coalho", "description": "Muito queijo coalho assado na chapa.", "price": 17.50, "image": "assets/img/tapioca_queijo_coalho.webp" }
                ]
            },
            {
                "name": "Cuscuz Recheado",
                "items": [
                    { "id": "c1", "name": "Cuscuz Raízes", "description": "Ovo, queijo coalho e calabresa frita.", "price": 15.00, "image": "assets/img/cuscuz_raizes.webp" },
                    { "id": "c2", "name": "Cuscuz de Carne de Sol", "description": "Carne de sol desfiada e cebola na manteiga.", "price": 19.90, "image": "assets/img/Cuscuz_carne.png" },
                    { "id": "c3", "name": "Cuscuz com Leite e Coco", "description": "Clássico nordestino molhadinho.", "price": 12.00, "image": "assets/img/cuscuz_leite_coco.png" }
                ]
            },
            {
                "name": "Bebidas",
                "items": [
                    { "id": "b1", "name": "Suco de Caju", "description": "Copo 500ml natural da fruta.", "price": 9.00, "image": "assets/img/placeholder.svg" },
                    { "id": "b2", "name": "Suco de Graviola", "description": "Copo 500ml com leite.", "price": 11.00, "image": "assets/img/placeholder.svg" },
                    { "id": "b3", "name": "Refrigerante Lata", "description": "Coca-Cola ou Guaraná Antarctica 350ml.", "price": 7.50, "image": "assets/img/placeholder.svg" }
                ]
            }
        ],
        shopping: [
            {
                "name": "Linha Premium (Shopping)",
                "items": [
                    { "id": "s1", "name": "Tapioca Camarão Premium", "description": "Camarões salteados ao creme de leite.", "price": 32.90, "image": "assets/img/tapioca_camarao.jpg" },
                    { "id": "s2", "name": "Tapioca Carne de Sol c/ Natas", "description": "Carne de sol desfiada ao molho de natas.", "price": 26.50, "image": "assets/img/tapioca_carne_sol.avif" },
                    { "id": "s3", "name": "Tapioca de Salmão", "description": "Salmão grelhado com cream cheese e cebolinha.", "price": 35.00, "image": "assets/img/tapioca_salmao.avif" },
                    { "id": "s4", "name": "Tapioca Filé com Gorgonzola", "description": "Iscas de filé mignon e molho gorgonzola.", "price": 38.00, "image": "assets/img/tapioca_file_gorgonzola.jpg" }
                ]
            },
            {
                "name": "Sobremesas",
                "items": [
                    { "id": "sd1", "name": "Tapioca de Nutella", "description": "Com morangos frescos picados.", "price": 24.00, "image": "assets/img/placeholder.svg" },
                    { "id": "sd2", "name": "Cartola Gourmet", "description": "Banana maçaricada, queijo manteiga e canela.", "price": 22.50, "image": "assets/img/placeholder.svg" }
                ]
            },
            {
                "name": "Bebidas",
                "items": [
                    { "id": "sb1", "name": "Café Expresso", "description": "Café selecionado em grãos especiais.", "price": 9.00, "image": "assets/img/cafe.webp" },
                    { "id": "sb2", "name": "Soda Italiana", "description": "Maçã verde refrescante com água com gás.", "price": 14.50, "image": "assets/img/placeholder.svg" },
                    { "id": "sb3", "name": "Suco Verde Detox", "description": "Abacaxi, couve, hortelã e gengibre.", "price": 16.00, "image": "assets/img/placeholder.svg" }
                ]
            }
        ],
        litoral: [
            {
                "name": "Frutos do Mar (Litoral)",
                "items": [
                    { "id": "l1", "name": "Tapioca de Camarão Alho e Óleo", "description": "Camarão puxado no alho com queijo coalho.", "price": 29.50, "image": "assets/img/tapioca_camarao.jpg" },
                    { "id": "l2", "name": "Tapioca de Polvo", "description": "Polvo ao vinagrete marinado no azeite.", "price": 36.00, "image": "assets/img/placeholder.svg" },
                    { "id": "l3", "name": "Cuscuz de Camarão", "description": "Cuscuz tradicional recheado com molho de camarão.", "price": 25.50, "image": "assets/img/cuscuz_camarao.webp" }
                ]
            },
            {
                "name": "Petiscos de Praia",
                "items": [
                    { "id": "p1", "name": "Queijo Coalho no Palito", "description": "Assado na brasa com melaço de cana.", "price": 12.00, "image": "assets/img/queijo_palito.jpg" }
                ]
            },
            {
                "name": "Sobremesas",
                "items": [
                    { "id": "d1", "name": "Tapioca de Cocada Fresca", "description": "Cocada mole com leite condensado.", "price": 16.00, "image": "assets/img/placeholder.svg" },
                    { "id": "d2", "name": "Sorvete de Tapioca", "description": "Duas bolas de sorvete artesanal.", "price": 14.00, "image": "assets/img/sorvete_de_tapioca.avif" }
                ]
            },
            {
                "name": "Bebidas Verão",
                "items": [
                    { "id": "lb1", "name": "Água de Coco", "description": "Natural no coco gelado.", "price": 8.50, "image": "assets/img/agua_coco.avif" },
                    { "id": "lb2", "name": "Caipirinha de Siriguela", "description": "Cachaça artesanal e siriguelas frescas.", "price": 22.00, "image": "assets/img/placeholder.svg" },
                    { "id": "lb3", "name": "Cerveja Long Neck", "description": "Heineken ou Stella Artois.", "price": 12.00, "image": "assets/img/placeholder.svg" }
                ]
            }
        ]
    };

    function loadUser(user) {
        document.getElementById("nome-usuario").textContent = user.name;
        document.getElementById("pontos-usuario").textContent = user.pontos_fidelidade;
        pontosFidelidade = user.pontos_fidelidade;
    }

    function loadMenu(categories) {
        menuContainer.innerHTML = ''; // Limpa o cardápio existente

        for (var i = 0; i < categories.length; i++) {
            var cat = categories[i];

            var catTitle = document.createElement("h3");
            catTitle.className = "titulo-categoria";
            catTitle.textContent = cat.name;
            menuContainer.appendChild(catTitle);

            for (var j = 0; j < cat.items.length; j++) {
                var item = cat.items[j];

                var itemEl = document.createElement("div");
                itemEl.className = "item-cardapio";

                // Concatenação de string mais orgânica invés de template literal gigantesco
                var htmlContent = "<img src='" + item.image + "' alt='" + item.name + "'>";
                htmlContent += "<div class='info-item'>";
                htmlContent += "<h4>" + item.name + "</h4>";
                htmlContent += "<p>" + item.description + "</p>";
                htmlContent += "<div class='preco-item'>R$ " + item.price.toFixed(2) + "</div>";
                htmlContent += "</div>";
                htmlContent += "<div class='acoes-item' data-id='" + item.id + "' data-name='" + item.name + "' data-price='" + item.price + "'>";
                htmlContent += "</div>";

                itemEl.innerHTML = htmlContent;
                menuContainer.appendChild(itemEl);
            }
        }

        updateMenuUI(); // Inicializa os botões
    }

    // Inicializa a pagina com os dados do usuário
    loadUser(dadosUsuario);

    // Lagica do Seletor de Unidades
    const unitSelector = document.getElementById("seletor-unidade");
    if (unitSelector) {
        unitSelector.addEventListener("change", (e) => {
            if (carrinho.length > 0) {
                const confirmChange = confirm("Alterar a unidade limpará seu carrinho atual. Deseja continuar?");
                if (confirmChange) {
                    carrinho = [];
                    atualizarCarrinho();
                    loadMenu(cardapioPorUnidade[e.target.value]);
                } else {
                }
            } else {
                loadMenu(cardapioPorUnidade[e.target.value]);
            }
        });

        // carrega o cardapio inicial
        loadMenu(cardapioPorUnidade[unitSelector.value]);
    } else {
        loadMenu(cardapioPorUnidade['centro']);
    }

    // eventos dos botoes 
    menuContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("btn-adicionar") || e.target.classList.contains("btn-mais")) {
            const container = e.target.closest(".acoes-item");
            const item = {
                id: container.dataset.id,
                name: container.dataset.name,
                price: parseFloat(container.dataset.price)
            };
            carrinho.push(item);
            atualizarCarrinho();
        } else if (e.target.classList.contains("btn-menos")) {
            const itemId = e.target.dataset.id;
            // remover o item pelo id
            let itemIndex = -1;
            for (let i = carrinho.length - 1; i >= 0; i--) {
                if (carrinho[i].id === itemId) {
                    itemIndex = i;
                    break;
                }
            }
            if (itemIndex > -1) {
                carrinho.splice(itemIndex, 1);
                atualizarCarrinho();
            }
        }
    });

    // carrinho precisa somar 
    function atualizarCarrinho() {
        carrinhoBadge.textContent = carrinho.length;

        if (carrinho.length === 0) {
            btnPay.disabled = true;
        } else {
            btnPay.disabled = false;
        }

        carrinhoItemsContainer.innerHTML = '';
        var valor_subtotal = 0;

        // agrupar itens
        var carrinhoAgrupado = {};
        for (var i = 0; i < carrinho.length; i++) {
            var itemAtual = carrinho[i];
            valor_subtotal = valor_subtotal + itemAtual.price;

            if (carrinhoAgrupado[itemAtual.id]) {
                carrinhoAgrupado[itemAtual.id].count = carrinhoAgrupado[itemAtual.id].count + 1;
                carrinhoAgrupado[itemAtual.id].totalPrice = carrinhoAgrupado[itemAtual.id].totalPrice + itemAtual.price;
            } else {
                carrinhoAgrupado[itemAtual.id] = {
                    name: itemAtual.name,
                    price: itemAtual.price,
                    count: 1,
                    totalPrice: itemAtual.price
                };
            }
        }

        var chaves = Object.keys(carrinhoAgrupado);
        for (var j = 0; j < chaves.length; j++) {
            var id = chaves[j];
            var itemAgrupado = carrinhoAgrupado[id];

            var blocoItem = "<div class='item-carrinho'>";
            blocoItem += "<div class='carrinho-info-item'>";
            blocoItem += "<span>" + itemAgrupado.count + "x " + itemAgrupado.name + "</span>";
            blocoItem += "<span class='item-carrinho-price'>R$ " + itemAgrupado.totalPrice.toFixed(2) + "</span>";
            blocoItem += "</div>";
            blocoItem += "<button class='btn-remover' data-id='" + id + "'>✖</button>";
            blocoItem += "</div>";

            carrinhoItemsContainer.innerHTML += blocoItem;
        }

        var botoesRemover = document.querySelectorAll(".btn-remover");
        for (var b = 0; b < botoesRemover.length; b++) {
            botoesRemover[b].addEventListener("click", function (e) {
                var itemId = e.target.getAttribute("data-id");

                var novoCarrinho = [];
                for (var k = 0; k < carrinho.length; k++) {
                    if (carrinho[k].id !== itemId) {
                        novoCarrinho.push(carrinho[k]);
                    }
                }
                carrinho = novoCarrinho;
                atualizarCarrinho();
            });
        }

        if (carrinho.length === 0) {
            carrinhoItemsContainer.innerHTML = '<p style="color:var(--texto-suave);">Seu carrinho está vazio.</p>';
        }

        var total = valor_subtotal;

        if (usePointsCheckbox.checked) {
            if (valor_subtotal >= VALOR_DESCONTO) {
                total = valor_subtotal - VALOR_DESCONTO;
            } else {
                usePointsCheckbox.checked = false;
                alert("Subtotal menor que o valor do desconto!");
            }
        }

        carrinhoSubtotalEl.textContent = valor_subtotal.toFixed(2);
        carrinhoTotalEl.textContent = total.toFixed(2);

        updateMenuUI();
    }

    // visual do botao 
    function updateMenuUI() {
        var conteineresAcao = document.querySelectorAll(".acoes-item");

        for (var z = 0; z < conteineresAcao.length; z++) {
            var container = conteineresAcao[z];
            var itemId = container.getAttribute("data-id");

            var count = 0;
            for (var c = 0; c < carrinho.length; c++) {
                if (carrinho[c].id === itemId) {
                    count++;
                }
            }

            if (count > 0) {
                var htmlBotoes = "<div class='controle-qtd'>";
                htmlBotoes += "<button class='btn-menos' data-id='" + itemId + "'>-</button>";
                htmlBotoes += "<span class='contagem-qtd'>" + count + "</span>";
                htmlBotoes += "<button class='btn-mais' data-id='" + itemId + "'>+</button>";
                htmlBotoes += "</div>";
                container.innerHTML = htmlBotoes;
            } else {
                container.innerHTML = "<button class='btn-adicionar' data-id='" + itemId + "'>+ ADD</button>";
            }
        }
    }

    usePointsCheckbox.addEventListener("change", atualizarCarrinho);

    // Função de Processamento de Pagamento (Mock)
    function processarPagamento() {
        const overlay = document.getElementById("sobreposicao-pagamento");
        overlay.style.display = "flex";

        setTimeout(() => {
            overlay.style.display = "none";
            bottomNav.style.display = "none";
            mudarTela("visao-status");

            if (usePointsCheckbox.checked) {
                pontosFidelidade -= 100;
                document.getElementById("pontos-usuario").textContent = pontosFidelidade;
            }

            // Registra o novo pedido no histórico da sessão
            var valor_subtotal = 0;
            for (var m = 0; m < carrinho.length; m++) {
                valor_subtotal = valor_subtotal + carrinho[m].price;
            }

            var discount = 0;
            if (usePointsCheckbox.checked && valor_subtotal >= VALOR_DESCONTO) {
                discount = VALOR_DESCONTO;
            }

            var total = valor_subtotal - discount;

            var contagem_itens = {};
            for (var n = 0; n < carrinho.length; n++) {
                var itemCarrinho = carrinho[n];
                if (!contagem_itens[itemCarrinho.id]) {
                    contagem_itens[itemCarrinho.id] = {
                        id: itemCarrinho.id,
                        name: itemCarrinho.name,
                        price: itemCarrinho.price,
                        count: 0
                    };
                }
                contagem_itens[itemCarrinho.id].count++;
            }

            var chavesItens = Object.keys(contagem_itens);
            var itensAgrupados = [];
            for (var p = 0; p < chavesItens.length; p++) {
                itensAgrupados.push(contagem_itens[chavesItens[p]]);
            }

            var novoPedido = {
                id: Math.floor(Math.random() * 9000 + 1000).toString(),
                date: new Date().toLocaleDateString('pt-BR'),
                total: total,
                status: "Recebido",
                items: itensAgrupados
            };

            dadosUsuario.pedidos_antigos.unshift(novoPedido);
            sessionStorage.setItem("raizes_session_orders", JSON.stringify(dadosUsuario.pedidos_antigos));

            // Adiciona também na lista global para o KDS ver
            var pedidos_globais = JSON.parse(localStorage.getItem("raizes_global_orders")) || [];
            pedidos_globais.push(novoPedido);
            localStorage.setItem("raizes_global_orders", JSON.stringify(pedidos_globais));

            // --- SIMULAÇÃO AUTOMÁTICA PARA PROTÓTIPO ---
            // 8 Segundos: Muda para "Em preparo"
            setTimeout(function() {
                var glob = JSON.parse(localStorage.getItem("raizes_global_orders")) || [];
                for(var g = 0; g < glob.length; g++) { 
                    if(glob[g].id === novoPedido.id) { 
                        glob[g].status = "Em preparo"; 
                        break; 
                    } 
                }
                localStorage.setItem("raizes_global_orders", JSON.stringify(glob));
            }, 8000); 

            // Configura o texto e ícone da linha do tempo baseando-se no tipo de entrega
            var metodoentrega = document.getElementById("metodo-retirada").value;
            var passo3texto = document.getElementById("texto-final-status");
            var passo3icone = document.getElementById("icon-passo-3");
            var passo2 = document.getElementById("passo-2");
            var passo3 = document.getElementById("passo-3");

            // 15 Segundos: Muda para "Pronto" ou "Saiu para entrega"
            setTimeout(function() {
                var glob = JSON.parse(localStorage.getItem("raizes_global_orders")) || [];
                for(var g = 0; g < glob.length; g++) { 
                    if(glob[g].id === novoPedido.id) { 
                        if(metodoentrega === "entrega") {
                            glob[g].status = "Saiu para entrega";
                        } else {
                            glob[g].status = "Pronto";
                        }
                        break; 
                    } 
                }
                localStorage.setItem("raizes_global_orders", JSON.stringify(glob));
            }, 15000);
            // -------------------------------------------

            montarPerfil();

            // Estado Inicial da Timeline ao abrir
            passo2.classList.remove("active", "current");
            passo3.classList.remove("active", "current");
            document.getElementById("passo-1").classList.add("active", "current");

            if (metodoentrega === "entrega") {
                passo3texto.textContent = "Avisaremos quando sair p/ entrega";
                passo3icone.textContent = "🛵";
            } else {
                passo3texto.textContent = "Pronto. Aguarde o chamado!";
                passo3icone.textContent = "🛍️";
            }

            // Polling para checar se a cozinha alterou o status
            var intervalo_checagem = setInterval(function() {
                var currentGlobals = JSON.parse(localStorage.getItem("raizes_global_orders")) || [];
                
                var pedidoUpdate = null;
                for (var v = 0; v < currentGlobals.length; v++) {
                    if (currentGlobals[v].id === novoPedido.id) {
                        pedidoUpdate = currentGlobals[v];
                        break;
                    }
                }

                if (pedidoUpdate) {
                    var status = pedidoUpdate.status;

                    if (status === "Em preparo" && !passo2.classList.contains("active")) {
                        document.getElementById("passo-1").classList.remove("current");
                        passo2.classList.add("active", "current");
                        dadosUsuario.pedidos_antigos[0].status = "Em preparo";
                        sessionStorage.setItem("raizes_session_orders", JSON.stringify(dadosUsuario.pedidos_antigos));
                        montarPerfil();
                    }

                    if (status === "Pronto" || status === "Saiu para entrega") {
                        clearInterval(intervalo_checagem);
                        document.getElementById("passo-1").classList.remove("current");
                        passo2.classList.remove("current");
                        passo2.classList.add("active");
                        passo3.classList.add("active", "current");

                        if (metodoentrega === "entrega") {
                            mostrarAlerta("Seu pedido acabou de sair para entrega!", "success");
                            passo3texto.textContent = "Saiu para entrega!";
                            dadosUsuario.pedidos_antigos[0].status = "Saiu para entrega";
                        } else {
                            mostrarAlerta("Seu pedido está pronto para retirada!", "success");
                            passo3texto.textContent = "Pronto para retirada!";
                            dadosUsuario.pedidos_antigos[0].status = "Pronto";
                        }

                        sessionStorage.setItem("raizes_session_orders", JSON.stringify(dadosUsuario.pedidos_antigos));
                        montarPerfil();
                        document.getElementById("btn-voltar-inicio").style.display = "block";
                    }

                    if (status === "Cancelado") {
                        clearInterval(intervalo_checagem);
                        mostrarAlerta("O seu pedido foi cancelado pela cozinha.", "error");
                        passo3texto.textContent = "Pedido Cancelado!";
                        passo3texto.style.color = "var(--danger)";
                        dadosUsuario.pedidos_antigos[0].status = "Cancelado";
                        sessionStorage.setItem("raizes_session_orders", JSON.stringify(dadosUsuario.pedidos_antigos));
                        montarPerfil();
                        document.getElementById("btn-voltar-inicio").style.display = "block";
                    }
                }
            }, 5000);
        }, 2500);
    }

    // Botão Voltar ao Início
    document.getElementById("btn-voltar-inicio").addEventListener("click", () => {
        // Limpa o carrinho
        carrinho = [];
        atualizarCarrinho();

        // Esconde o botão novamente e retorna a barra de nav
        document.getElementById("btn-voltar-inicio").style.display = "none";
        bottomNav.style.display = "flex";

        // Volta para o cardápio
        mudarTela("visao-cardapio");
    });

    // Fluxo de Checkout
    btnPay.addEventListener("click", () => {
        const metodoentrega = document.getElementById("metodo-retirada").value;
        if (metodoentrega === "entrega") {
            mudarTela("visao-endereco");
        } else {
            mudarTela("visao-pagamento");
        }
    });

    // Formulario de endereço pra quando cliente solicitar entrega
    const addressForm = document.getElementById("form-endereco");
    if (addressForm) {
        addressForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Impede o reload da página
            mudarTela("visao-pagamento");
        });

        document.getElementById("btn-voltar-carrinho").addEventListener("click", () => {
            mudarTela("visao-carrinho");
        });

        // Botão de voltar da tela de pagamento / colocar no topo?
        const btnBackCheckout = document.getElementById("btn-voltar-checkout");
        if (btnBackCheckout) {
            btnBackCheckout.addEventListener("click", () => {
                const metodoentrega = document.getElementById("metodo-retirada").value;
                if (metodoentrega === "entrega") {
                    mudarTela("visao-endereco");
                } else {
                    mudarTela("visao-carrinho");
                }
            });
        }
    }

    // Exportar processarPagamento para ser chamado via onclick nos botões
    window.processarPagamento = processarPagamento;

    // 4. RENDERIZAÇÃO DO PERFIL E HISTÓRICO
    function montarPerfil() {
        const profileContainer = document.getElementById("container-perfil");
        if (!profileContainer) return;

        var html = "<div class='cartao-perfil destaque-pontos'>";
        html += "<h3>Seus Pontos</h3>";
        html += "<div class='valor-pontos'>" + dadosUsuario.pontos_fidelidade + " 🪙</div>";
        html += "<p>Faltam " + (Math.max(0, 300 - dadosUsuario.pontos_fidelidade)) + " pontos para o nível Ouro!</p>";
        html += "</div>";

        html += "<div class='cartao-perfil'>";
        html += "<h3>Cupons Disponíveis</h3>";
        html += "<ul class='lista-cupons'>";

        for (var c = 0; c < dadosUsuario.cupons_ativos.length; c++) {
            var cupom = dadosUsuario.cupons_ativos[c];
            html += "<li>";
            html += "<strong>" + cupom.id + "</strong>: " + cupom.description + " <br>";
            html += "<small style='color:var(--texto-suave)'>Válido até " + cupom.validity + "</small>";
            html += "</li>";
        }

        html += "</ul>";
        html += "</div>";

        html += "<div class='cartao-perfil'>";
        html += "<h3>Histórico de Pedidos</h3>";
        html += "<div class='order-history'>";

        for (var h = 0; h < dadosUsuario.pedidos_antigos.length; h++) {
            var pedidoVelho = dadosUsuario.pedidos_antigos[h];
            html += "<div class='item-historico-pedido'>";
            html += "<div class='cabecalho-pedido' style='display:flex; justify-content:space-between; margin-bottom:10px;'>";
            html += "<strong>Pedido #" + pedidoVelho.id + "</strong>";
            html += "<span style='color:var(--texto-suave); font-size:0.9rem;'>" + pedidoVelho.date + "</span>";
            html += "</div>";

            html += "<div class='order-details'>";
            html += "<ul style='list-style:none; padding:0; margin-bottom:10px; font-size:0.95rem;'>";
            for (var u = 0; u < pedidoVelho.items.length; u++) {
                var it = pedidoVelho.items[u];
                html += "<li>- " + it.count + "x " + it.name + "</li>";
            }
            html += "</ul>";
            html += "</div>";

            html += "<div class='order-footer' style='display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;'>";
            html += "<strong>Total: R$ " + pedidoVelho.total.toFixed(2) + "</strong>";
            html += "<span class='status-pedido' style='background:rgba(255, 255, 255, 0.1); padding:4px 8px; border-radius:4px; font-size:0.8rem;'>" + pedidoVelho.status + "</span>";
            html += "</div>";

            html += "<button class='btn-brilho btn-repetir' data-id_pedido='" + pedidoVelho.id + "' style='padding:0.8rem; font-size:1rem;'>Repetir Pedido</button>";
            html += "</div>";
        }

        html += "</div>";
        html += "</div>";

        profileContainer.innerHTML = html;

        // funcionalidade de repetir pedido 
        document.querySelectorAll(".btn-repetir").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const id_pedido = e.target.dataset.id_pedido;
                const order = dadosUsuario.pedidos_antigos.find(o => o.id === id_pedido);
                if (order) {
                    order.items.forEach(item => {
                        for (let i = 0; i < item.count; i++) {
                            carrinho.push({ id: item.id, name: item.name, price: item.price });
                        }
                    });
                    atualizarCarrinho();
                    mostrarAlerta("Itens do pedido #" + id_pedido + " adicionados ao carrinho!", "success"); //tentar gerar número do novo pedido a partir daqui se der tempo
                    mudarTela("visao-carrinho");
                }
            });
        });
    }

    montarPerfil();
});
