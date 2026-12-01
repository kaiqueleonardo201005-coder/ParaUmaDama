
document.addEventListener("DOMContentLoaded", () => {
    const visualizador = document.getElementById("visualizador-foto");
    const fotoAmpliada = document.getElementById("foto-ampliada");
    const fecharFoto = document.getElementById("fechar-foto");

    document.querySelectorAll(".foto-item").forEach(botao => {
        botao.addEventListener("click", () => {
            const caminho = botao.dataset.foto;

            fotoAmpliada.src = caminho;
            visualizador.classList.add("aberto");
            document.body.style.overflow = "hidden";
        });
    });

    function fecharVisualizador() {
        visualizador.classList.remove("aberto");
        fotoAmpliada.src = "";

        if (!document.getElementById("modal-cartinha").classList.contains("aberto")) {
            document.body.style.overflow = "auto";
        }
    }

    fecharFoto.addEventListener("click", fecharVisualizador);

    visualizador.addEventListener("click", evento => {
        if (evento.target === visualizador) {
            fecharVisualizador();
        }
    });

    document.addEventListener("keydown", evento => {
        if (evento.key === "Escape") {
            fecharVisualizador();
        }
    });
});
