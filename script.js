/* =========================
   CONFETES
========================= */

function comemorar() {

    for (let i = 0; i < 120; i++) {

        const confete = document.createElement("div");

        confete.className = "confete";

        confete.style.left =
            Math.random() * 100 + "vw";

        confete.style.background =
            escolherCor();

        confete.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        confete.style.width =
            (Math.random() * 8 + 5) + "px";

        confete.style.height =
            (Math.random() * 12 + 5) + "px";

        document.body.appendChild(confete);

        setTimeout(() => {
            confete.remove();
        }, 5000);
    }

}


/* =========================
   CORES DOS CONFETES
========================= */

function escolherCor() {

    const cores = [
        "#00aaff",
        "#ffffff",
        "#0077ff",
        "#00d9ff",
        "#ffd700"
    ];

    return cores[
        Math.floor(Math.random() * cores.length)
    ];
}


/* =========================
   BOTÃO VER CONQUISTA
========================= */

function mostrarConquista() {

    document
        .getElementById("conquista")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =========================
   MODAL
========================= */

function mensagemEspecial() {

    document
        .getElementById("modal")
        .classList.add("aberto");

}

function fecharModal() {

    document
        .getElementById("modal")
        .classList.remove("aberto");

}


/* =========================
   VOLTAR AO INÍCIO
========================= */

function voltarInicio() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================
   EFEITOS
========================= */

let efeitosAtivos = true;

function alternarEfeitos() {

    efeitosAtivos = !efeitosAtivos;

    const particulas =
        document.getElementById("particulas");

    if (efeitosAtivos) {

        criarParticulas();

    } else {

        particulas.innerHTML = "";

    }

}


/* =========================
   CRIAR PARTÍCULAS
========================= */

function criarParticulas() {

    const area =
        document.getElementById("particulas");

    area.innerHTML = "";

    for (let i = 0; i < 60; i++) {

        const particula =
            document.createElement("div");

        particula.className = "particula";

        particula.style.left =
            Math.random() * 100 + "vw";

        particula.style.top =
            Math.random() * 100 + "vh";

        particula.style.animationDelay =
            Math.random() * 8 + "s";

        area.appendChild(particula);
    }

}


/* =========================
   FECHAR MODAL CLICANDO FORA
========================= */

document
    .getElementById("modal")
    .addEventListener("click", function(event) {

        if (event.target === this) {
            fecharModal();
        }

    });


/* =========================
   INICIAR
========================= */

criarParticulas();