
document.addEventListener("DOMContentLoaded", () => {
    const cartinhas = [
        {
            titulo: "Uma mensagem para você",
            texto: "Você é uma pessoa muito especial para mim. Quero que saiba que cada momento ao seu lado tem um significado enorme. ❤️"
        },
        {
            titulo: "Quando sentir saudade",
            texto: "Mesmo quando não estivermos pertinho, espero que você se lembre de que existe alguém pensando em você e torcendo pelo seu sorriso. 💗"
        },
        {
            titulo: "Um lembrete especial",
            texto: "Nunca se esqueça do quanto você é importante. Você merece carinho, felicidade e todas as coisas bonitas deste mundo. 🌷"
        }
    ];

    const modal = document.getElementById("modal-cartinha");
    const titulo = document.getElementById("titulo-cartinha");
    const texto = document.getElementById("texto-cartinha");
    const fechar = document.getElementById("fechar-cartinha");

    document.querySelectorAll("[data-carta]").forEach(botao => {
        botao.addEventListener("click", () => {
            const indice = Number(botao.dataset.carta);
            const cartinha = cartinhas[indice];

            if (!cartinha) return;

            titulo.textContent = cartinha.titulo;
            texto.textContent = cartinha.texto;

            modal.classList.add("aberto");
            document.body.style.overflow = "hidden";
        });
    });

    function fecharModal() {
        modal.classList.remove("aberto");

        if (!document.getElementById("visualizador-foto").classList.contains("aberto")) {
            document.body.style.overflow = "auto";
        }
    }

    fechar.addEventListener("click", fecharModal);

    modal.addEventListener("click", evento => {
        if (evento.target === modal) {
            fecharModal();
        }
    });

    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape") {
            fecharModal();
        }
    });

    const botaoSurpresa = document.getElementById("abrir-surpresa");
    const mensagemSurpresa = document.getElementById("mensagem-surpresa");

    botaoSurpresa.addEventListener("click", () => {
        mensagemSurpresa.classList.toggle("aberta");

        botaoSurpresa.textContent = mensagemSurpresa.classList.contains("aberta")
            ? "Fechar surpresa ♡"
            : "Descobrir surpresa ♡";
    });
});
