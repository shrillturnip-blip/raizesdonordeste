document.addEventListener("DOMContentLoaded", function() {

    var painelDeComandas = document.getElementById("kds-board");
    var relogioCozinha = document.getElementById("kds-clock");
    setInterval(function() {
        var agora = new Date();
        relogioCozinha.textContent = agora.toLocaleTimeString('pt-BR');
    }, 1000);
    function pegarPedidosGerais() {
        return JSON.parse(localStorage.getItem("raizes_global_orders")) || [];
    }

    function salvarPedidosGerais(pedidos) {
        localStorage.setItem("raizes_global_orders", JSON.stringify(pedidos));
    }


    function injetarDadosDeTeste() {
        var pedidos = JSON.parse(localStorage.getItem("raizes_global_orders")) || [];

        var mockOrders = [
            {
                id: "4021",
                date: new Date().toLocaleDateString('pt-BR') + " 19:42",
                status: "Em preparo",
                items: [
                    { count: 2, name: "Tapioca de Carne de Sol" },
                    { count: 1, name: "Suco de Caju" }
                ]
            },
            {
                id: "4022",
                date: new Date().toLocaleDateString('pt-BR') + " 19:55",
                status: "Em preparo",
                items: [
                    { count: 1, name: "Cuscuz Raízes" },
                    { count: 1, name: "Refrigerante Lata" }
                ]
            },
            {
                id: "4018",
                date: new Date().toLocaleDateString('pt-BR') + " 19:30",
                status: "Pronto",
                items: [
                    { count: 3, name: "Tapioca de Queijo Coalho" }
                ]
            }
        ];

        var mudouAlgumaCoisa = false;
        
        for (var i = 0; i < mockOrders.length; i++) {
            var mock = mockOrders[i];
            
            var jaExiste = false;
            for (var j = 0; j < pedidos.length; j++) {
                if (pedidos[j].id === mock.id) {
                    jaExiste = true;
                    break;
                }
            }
            
            // Se o pedido fictício ainda não estiver na lista, a gente empurra ele pra dentro
            if (!jaExiste) {
                pedidos.push(mock);
                mudouAlgumaCoisa = true;
            }
        }

        if (mudouAlgumaCoisa) {
            pedidos.sort(function(a, b) { return parseInt(a.id) - parseInt(b.id); });
            salvarPedidosGerais(pedidos);
        }
    }


    function desenharPainel() {
        var pedidos = pegarPedidosGerais();

        var pedidosAtivos = [];
        for (var p = 0; p < pedidos.length; p++) {
            if (pedidos[p].status !== "Finalizado") {
                pedidosAtivos.push(pedidos[p]);
            }
        }

        if (pedidosAtivos.length === 0) {
            painelDeComandas.innerHTML = "<div class='empty-state'>🎉 Fila limpa! Nenhum pedido pendente.</div>";
            return;
        }

        var htmlFinal = "";

        for (var a = 0; a < pedidosAtivos.length; a++) {
            var pedido = pedidosAtivos[a];
            
            var finalizado = pedido.status === "Pronto" || pedido.status === "Saiu para entrega";
            var recemchegado = pedido.status === "Recebido";
            var taFazendo = pedido.status === "Em preparo";
            var erro = pedido.status === "Cancelado";

            var htmlBotoes = "";

            if (recemchegado) {
                htmlBotoes = "<button class='btn-action' style='background:var(--accent); color:#fff;' onclick=\"mudarStatusDoPedido('" + pedido.id + "', 'Em preparo')\">Iniciar Preparo</button>";
                htmlBotoes += "<button class='btn-action' style='background:transparent; border:1px solid var(--danger); color:var(--danger);' onclick=\"mudarStatusDoPedido('" + pedido.id + "', 'Cancelado')\">Cancelar</button>";
            } else if (taFazendo) {
                htmlBotoes = "<button class='btn-action btn-pronto' onclick=\"mudarStatusDoPedido('" + pedido.id + "', 'Pronto')\">Marcar como Pronto</button>";
                htmlBotoes += "<button class='btn-action' style='background:transparent; border:1px solid var(--danger); color:var(--danger);' onclick=\"mudarStatusDoPedido('" + pedido.id + "', 'Cancelado')\">Cancelar</button>";
            } else {
                htmlBotoes = "<button class='btn-action btn-arquivar' onclick=\"mudarStatusDoPedido('" + pedido.id + "', 'Finalizado')\">Arquivar</button>";
            }

            // Pinta a bordade cima do cartão
            var classeBorda = "";
            if (finalizado) classeBorda = "pronto";
            if (erro) classeBorda = "cancelado";
            
            htmlFinal += "<div class='ticket " + classeBorda + "' id='ticket-" + pedido.id + "'>";
            htmlFinal += "<div class='ticket-header'>";
            htmlFinal += "<span class='ticket-id'>#" + pedido.id + " <span style='font-size:0.8rem;opacity:0.7;'>(" + pedido.status + ")</span></span>";
            htmlFinal += "<span class='ticket-time'>" + pedido.date + "</span>";
            htmlFinal += "</div>";
            
            htmlFinal += "<ul class='ticket-items'>";
            for (var i = 0; i < pedido.items.length; i++) {
                var item = pedido.items[i];
                htmlFinal += "<li><span class='item-count'>" + item.count + "x</span> <span>" + item.name + "</span></li>";
            }
            htmlFinal += "</ul>";
            
            htmlFinal += "<div class='ticket-actions'>" + htmlBotoes + "</div>";
            htmlFinal += "</div>";
        }
        
        painelDeComandas.innerHTML = htmlFinal;
    }


    window.mudarStatusDoPedido = function (id, novoStatus) {
        var pedidos = pegarPedidosGerais();
        
        var pedidoEncontrado = null;
        for (var x = 0; x < pedidos.length; x++) {
            if (pedidos[x].id === id) {
                pedidoEncontrado = pedidos[x];
                break;
            }
        }
        
        if (pedidoEncontrado) {
            pedidoEncontrado.status = novoStatus;
            salvarPedidosGerais(pedidos);
            desenharPainel(); // refaz a tela pra mostrar a mudança
        }
    };


    setInterval(desenharPainel, 30000);

    injetarDadosDeTeste();
    desenharPainel();

});
