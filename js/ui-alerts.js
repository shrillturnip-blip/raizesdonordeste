//IA foi utilizada nesse trecho do código para automatizar os pop-ups e evitar o uso de muitos alertas nativos do navegador
//IA foi utilizada nesse trecho do código para automatizar os pop-ups e evitar o uso de muitos alertas nativos do navegador
var uiStyles = ".custom-toast { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%) translateY(20px); background: #ff8c00; color: #fff; padding: 12px 24px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.4); z-index: 9999; font-family: 'Outfit', sans-serif; font-weight: bold; opacity: 0; pointer-events: none; transition: all 0.3s ease; }";
uiStyles += " .custom-toast.error { background: #e74c3c; }";
uiStyles += " .custom-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }";
uiStyles += " .sobreposicao-modal-customizado { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.7); z-index: 10000; display: flex; justify-content: center; align-items: center; opacity: 0; transition: opacity 0.3s ease; }";
uiStyles += " .sobreposicao-modal-customizado.show { opacity: 1; }";
uiStyles += " .modal-customizado-box { background: #5c300f; color: #fff; padding: 24px; border-radius: 12px; border: 1px solid rgba(250, 226, 156, 0.2); box-shadow: 0 10px 25px rgba(0,0,0,0.5); text-align: center; max-width: 90%; width: 350px; font-family: 'Outfit', sans-serif; transform: scale(0.9); transition: transform 0.3s ease; }";
uiStyles += " .sobreposicao-modal-customizado.show .modal-customizado-box { transform: scale(1); }";
uiStyles += " .modal-customizado-box p { font-size: 1.15rem; margin-bottom: 24px; color: #f9f1d0; line-height: 1.4;}";
uiStyles += " .modal-customizado-buttons { display: flex; gap: 10px; justify-content: center; }";
uiStyles += " .modal-customizado-buttons button { flex: 1; padding: 12px; border-radius: 8px; border: none; font-family: 'Outfit', sans-serif; font-weight: bold; cursor: pointer; font-size: 1rem; transition: background 0.2s; }";
uiStyles += " .modal-customizado-buttons .btn-cancelar { background: rgba(255, 77, 77, 0.1); color: #ff4d4d; border: 1px solid #ff4d4d; }";
uiStyles += " .modal-customizado-buttons .btn-cancelar:hover { background: #ff4d4d; color: #fff; }";
uiStyles += " .modal-customizado-buttons .btn-confirmar { background: #ff8c00; color: #5c300f; }";
uiStyles += " .modal-customizado-buttons .btn-confirmar:hover { background: #e8cd82; }";

var styleSheet = document.createElement("style");
styleSheet.textContent = uiStyles;
document.head.appendChild(styleSheet);

// Função global de Toast (Substitui os alerts simples)
window.mostrarAlerta = function (message, type) {
    if (!type) {
        type = "success";
    }

    var toast = document.createElement("div");
    toast.textContent = message;
    toast.className = "custom-toast " + type;
    document.body.appendChild(toast);

    setTimeout(function() {
        toast.classList.add("show");
    }, 10);
    
    setTimeout(function() {
        toast.classList.remove("show");
        setTimeout(function() {
            toast.remove();
        }, 300);
    }, 3000);
};

// Função global de Confirmação (Substitui os confirms)
window.mostrarConfirmacao = function (message, aoConfirmar, aoCancelar) {
    var overlay = document.createElement("div");
    overlay.className = "sobreposicao-modal-customizado";

    var box = document.createElement("div");
    box.className = "modal-customizado-box";
    
    var htmlModal = "<p>" + message + "</p>";
    htmlModal += "<div class='modal-customizado-buttons'>";
    htmlModal += "<button class='btn-cancelar'>Não</button>";
    htmlModal += "<button class='btn-confirmar'>Sim, continuar</button>";
    htmlModal += "</div>";
    
    box.innerHTML = htmlModal;
    
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    setTimeout(function() {
        overlay.classList.add("show");
    }, 10);

    function close() {
        overlay.classList.remove("show");
        setTimeout(function() {
            overlay.remove();
        }, 300);
    }

    box.querySelector(".btn-cancelar").addEventListener("click", function() {
        close();
        if (aoCancelar) {
            aoCancelar();
        }
    });
    
    box.querySelector(".btn-confirmar").addEventListener("click", function() {
        close();
        if (aoConfirmar) {
            aoConfirmar();
        }
    });
};
