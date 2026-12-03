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

// Gönder’e bastığımda form, boş alan bırakıp bırakmadığımı ve e-postayı doğru biçimde yazıp yazmadığımı kontrol ediyor.
// Bir hata varsa uyarı veriyor. Bilgiler uygunsa onları göndermeden onay mesajı gösteriyor.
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

const kavramAdi = document.getElementById("kavram-adi");
const kavramAciklamasi = document.getElementById("kavram-aciklamasi");
const sonrakiDugmesi = document.getElementById("sonraki-kavram");

const kavramlar = [
    {
        ad: kavramAdi.textContent,
        aciklama: kavramAciklamasi.textContent
    },
    {
        ad: "Empati",
        aciklama: "Bir kişinin yaşadıklarını onun bakış açısından anlamaya çalışmaktır."
    },
    {
        ad: "Seçici dikkat",
        aciklama: "Birden fazla uyaran arasından belirli birine odaklanmaktır. Örneğin kalabalıkta arkadaşımızın sesini takip ederken seçici dikkatimizi kullanırız."
    }
];

let kavramSirasi = 0;
// Önce duygu düzenleme geliyor. Düğmeye bastıkça empati ve seçici dikkat geliyor,
// sonra kart başa dönüyor.
function sonrakiKavramiGoster() {
    kavramSirasi += 1;

    if (kavramSirasi === kavramlar.length) {
        kavramSirasi = 0;
    }

    const kavram = kavramlar[kavramSirasi];
    kavramAdi.textContent = kavram.ad;
    kavramAciklamasi.textContent = kavram.aciklama;
}

sonrakiDugmesi.addEventListener("click", sonrakiKavramiGoster);
