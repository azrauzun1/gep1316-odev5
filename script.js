const temaDugmesi = document.getElementById("tema-dugmesi");

// Düğmeye bastığımda arka plan koyulaşıyor, yazılar açık renge dönüyor.
// Tekrar bastığımda açık tema ve lacivert yazılar geri geliyor.
function temaDegistir() {
    const karanlikModAcik = document.body.classList.toggle("karanlik-mod");

    if (karanlikModAcik) {
        temaDugmesi.setAttribute("aria-pressed", "true");
    } else {
        temaDugmesi.setAttribute("aria-pressed", "false");
    }
}

temaDugmesi.addEventListener("click", temaDegistir);

const form = document.getElementById("iletisim-formu");
const adAlani = document.getElementById("ad");
const epostaAlani = document.getElementById("eposta");
const mesajAlani = document.getElementById("mesaj");
const formDurumu = document.getElementById("form-durumu");

function formuDogrula(olay) {
    olay.preventDefault();

    if (adAlani.value.trim() === "") {
        formDurumu.textContent = "Lütfen ad alanını doldurun.";
        adAlani.focus();
        return;
    }

    if (epostaAlani.value.trim() === "" || epostaAlani.validity.typeMismatch) {
        formDurumu.textContent = "Lütfen geçerli bir e-posta adresi yazın. Örnek: ali@example.com";
        epostaAlani.focus();
        return;
    }

    if (mesajAlani.value.trim() === "") {
        formDurumu.textContent = "Lütfen mesaj alanını doldurun.";
        mesajAlani.focus();
        return;
    }

    formDurumu.textContent = "Form doğrulandı. Eğitim amaçlı bu denemede bilgileriniz gönderilmedi.";
}

form.addEventListener("submit", formuDogrula);
