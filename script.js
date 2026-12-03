const temaDugmesi = document.getElementById("tema-dugmesi");

function temaDegistir() {
    const karanlikModAcik = document.body.classList.toggle("karanlik-mod");

    if (karanlikModAcik) {
        temaDugmesi.setAttribute("aria-pressed", "true");
    } else {
        temaDugmesi.setAttribute("aria-pressed", "false");
    }
}

temaDugmesi.addEventListener("click", temaDegistir);
