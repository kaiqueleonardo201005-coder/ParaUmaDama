
document.addEventListener("DOMContentLoaded", () => {
    const telaPresente = document.getElementById("tela-presente");
    const sitePrincipal = document.getElementById("site-principal");
    const botaoPresente = document.getElementById("abrir-presente");

    const menuMobile = document.getElementById("menu-mobile");
    const navegacao = document.querySelector(".navegacao");

    let presenteAberto = false;

    botaoPresente.addEventListener("click", () => {
        if (presenteAberto) return;

        presenteAberto = true;
        botaoPresente.disabled = true;
        botaoPresente.innerHTML = "♡ Preparando sua surpresa...";

        setTimeout(() => {
            telaPresente.classList.add("saindo");
            sitePrincipal.style.display = "block";

            requestAnimationFrame(() => {
                sitePrincipal.classList.add("visivel");
                document.body.style.overflow = "auto";
            });
        }, 700);

        setTimeout(() => {
            telaPresente.style.display = "none";
        }, 1800);
    });

    menuMobile.addEventListener("click", () => {
        const menuAberto = navegacao.classList.toggle("aberta");

        menuMobile.textContent = menuAberto ? "×" : "☰";
        menuMobile.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );
    });

    navegacao.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navegacao.classList.remove("aberta");
            menuMobile.textContent = "☰";
            menuMobile.setAttribute("aria-label", "Abrir menu");
        });
    });

    document.body.style.overflow = "hidden";
});
