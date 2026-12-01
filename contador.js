
document.addEventListener("DOMContentLoaded", () => {
    const dataInicio = new Date(2026, 3, 13, 20, 30, 0);

    const diasElemento = document.getElementById("dias");
    const horasElemento = document.getElementById("horas");
    const minutosElemento = document.getElementById("minutos");
    const segundosElemento = document.getElementById("segundos");

    function atualizarContador() {
        const agora = new Date();

        let diferenca = Math.max(0, agora.getTime() - dataInicio.getTime());

        const dias = Math.floor(diferenca / 86400000);
        diferenca %= 86400000;

        const horas = Math.floor(diferenca / 3600000);
        diferenca %= 3600000;

        const minutos = Math.floor(diferenca / 60000);
        diferenca %= 60000;

        const segundos = Math.floor(diferenca / 1000);

        diasElemento.textContent = dias;
        horasElemento.textContent = String(horas).padStart(2, "0");
        minutosElemento.textContent = String(minutos).padStart(2, "0");
        segundosElemento.textContent = String(segundos).padStart(2, "0");
    }

    atualizarContador();
    setInterval(atualizarContador, 1000);
});
