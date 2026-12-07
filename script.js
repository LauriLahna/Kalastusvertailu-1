let valitut = new Array();

function paivita() {
    const haku = document.getElementById("haku").value.toLowerCase();
    const kat = document.getElementById("kategoria").value;
    const kokoValinta = document.getElementById("kelakoko").value;
    const hinta = document.getElementById("hintaluokka").value;
    const jarj = document.getElementById("jarjestys").value;

    let lista = tuotteet.filter(function(t) {
        const katOsuu = (kat === "kaikki" || t.kategoria === kat);
        const hakuOsuu = t.nimi.toLowerCase().includes(haku) || 
                         t.tiedot.toLowerCase().includes(haku) ||
                         (t.luokka && t.luokka.toLowerCase().includes(haku)) ||
                         (t.pituusCm && t.pituusCm.toString().includes(haku));
        
        let kokoOsuu = true;
        if (kokoValinta !== "kaikki") {
            kokoOsuu = (t.kategoria === "kela" && t.koko.toString() === kokoValinta);
        }

        let hintaOsuu = true;
        if (hinta === "alle100") hintaOsuu = t.hinta < 100;
        if (hinta === "100-200") hintaOsuu = t.hinta >= 100 && t.hinta <= 200;
        if (hinta === "yli200") hintaOsuu = t.hinta > 200;

        return katOsuu && hakuOsuu && kokoOsuu && hintaOsuu;
    });

    if (jarj === "hinta-nouseva") lista.sort(function(a, b) { return a.hinta - b.hinta; });
    if (jarj === "hinta-laskeva") lista.sort(function(a, b) { return b.hinta - a.hinta; });
    if (jarj === "paino-nouseva") lista.sort(function(a, b) { return a.paino - b.paino; });

    const runko = document.getElementById("taulukon-sisalto");
    runko.innerHTML = "";

    lista.forEach(function(t) {
        const rivi = document.createElement("tr");
        const koko = t.kategoria === "vapa" 
            ? t.pituusCm + " cm" 
            : t.koko + " (" + t.luokka + ")";

        const ruutu = document.createElement("input");
        ruutu.type = "checkbox";
        ruutu.checked = valitut.includes(t.id);
        ruutu.addEventListener("change", function() { valitse(t.id, ruutu); });

        const solu1 = document.createElement("td");
        solu1.appendChild(ruutu);
        rivi.appendChild(solu1);

        const solu2 = document.createElement("td");
        const vahva = document.createElement("strong");
        vahva.textContent = t.nimi;
        solu2.appendChild(vahva);
        rivi.appendChild(solu2);

        const solu3 = document.createElement("td");
        solu3.textContent = t.kategoria;
        rivi.appendChild(solu3);

        const solu4 = document.createElement("td");
        solu4.textContent = t.hinta + " €";
        rivi.appendChild(solu4);

        const solu5 = document.createElement("td");
        solu5.textContent = t.paino + " g";
        rivi.appendChild(solu5);

        const solu6 = document.createElement("td");
        solu6.textContent = koko;
        rivi.appendChild(solu6);

        const solu7 = document.createElement("td");
        solu7.textContent = t.tiedot;
        rivi.appendChild(solu7);

        const solu8 = document.createElement("td");
        const linkki = document.createElement("a");
        linkki.href = t.linkki;
        linkki.target = "_blank";
        linkki.className = "osta-nappi";
        linkki.textContent = t.kauppa;
        solu8.appendChild(linkki);
        rivi.appendChild(solu8);

        runko.appendChild(rivi);
    });
}

function valitse(id, ruutu) {
    if (ruutu.checked) {
        if (valitut.length >= 3) {
            alert("Enintään 3 tuotetta vertailuun.");
            ruutu.checked = false;
            return;
        }
        valitut.push(id);
    } else {
        valitut = valitut.filter(function(x) { return x !== id; });
    }
    piirraVertailu();
}

function piirraVertailu() {
    const alue = document.getElementById("vertailu-alue");
    const kortit = document.getElementById("vertailu-kortit");
    document.getElementById("valitut-maara").textContent = valitut.length;

    if (valitut.length === 0) {
        alue.style.display = "none";
        return;
    }

    alue.style.display = "block";
    kortit.innerHTML = "";

    valitut.forEach(function(id) {
        const t = tuotteet.find(function(x) { return x.id === id; });
        const koko = t.kategoria === "vapa" 
            ? "Pituus: " + t.pituusCm + " cm" 
            : "Koko: " + t.koko + " (" + t.luokka + ")";
        
        const kortti = document.createElement("div");
        kortti.className = "vertailu-kortti";

        const h3 = document.createElement("h3");
        h3.textContent = t.nimi;
        kortti.appendChild(h3);

        const p1 = document.createElement("p");
        p1.textContent = "Hinta: " + t.hinta + " €";
        kortti.appendChild(p1);

        const p2 = document.createElement("p");
        p2.textContent = "Paino: " + t.paino + " g • " + koko;
        kortti.appendChild(p2);

        const p3 = document.createElement("p");
        p3.textContent = t.tiedot;
        kortti.appendChild(p3);

        kortit.appendChild(kortti);
    });

    const viimeisin = tuotteet.find(function(x) { return x.id === valitut[valitut.length - 1]; });
    naytaPariehdotukset(viimeisin);
}

function naytaPariehdotukset(valittuTuote) {
    const ehdotusAlue = document.getElementById("ehdotus-alue");
    const ehdotusKortit = document.getElementById("ehdotus-kortit");
    const ehdotusOtsikko = document.getElementById("ehdotus-otsikko");

    ehdotusAlue.style.display = "block";
    ehdotusKortit.innerHTML = "";
    let ehdokkaat = new Array();

    if (valittuTuote.kategoria === "kela") {
        ehdotusOtsikko.textContent = "Tasapainoiset vavat kelalle " + valittuTuote.nimi + " (" + valittuTuote.luokka + "):";
        const ihannePaino = valittuTuote.paino * 0.68;
        const ihannePituus = valittuTuote.koko <= 2000 ? 210 : (valittuTuote.koko <= 2500 ? 235 : 265);
        ehdokkaat = tuotteet.filter(function(t) { return t.kategoria === "vapa"; });
        ehdokkaat.sort(function(a, b) {
            return (Math.abs(a.paino - ihannePaino) + Math.abs(a.pituusCm - ihannePituus) * 0.5) -
                   (Math.abs(b.paino - ihannePaino) + Math.abs(b.pituusCm - ihannePituus) * 0.5);
        });
    } else {
        ehdotusOtsikko.textContent = "Tasapainoiset kelat vavalle " + valittuTuote.nimi + ":";
        const ihannePaino = (valittuTuote.paino * 1.35) + (valittuTuote.pituusCm - 230) * 0.4;
        ehdokkaat = tuotteet.filter(function(t) { return t.kategoria === "kela"; });
        ehdokkaat.sort(function(a, b) { return Math.abs(a.paino - ihannePaino) - Math.abs(b.paino - ihannePaino); });
    }

    ehdokkaat.slice(0, 3).forEach(function(pari) {
        const yhteispaino = valittuTuote.paino + pari.paino;
        const info = pari.kategoria === "vapa" 
            ? "Pituus: " + pari.pituusCm + " cm" 
            : "Koko: " + pari.koko + " (" + pari.luokka + ")";
        
        const kortti = document.createElement("div");
        kortti.className = "vertailu-kortti";
        kortti.style.borderLeft = "4px solid #16a34a";

        const badge = document.createElement("div");
        badge.style.color = "#16a34a";
        badge.style.fontWeight = "bold";
        badge.style.fontSize = "12px";
        badge.textContent = "✓ SOPII PARIKSI (Setti " + yhteispaino + " g)";
        kortti.appendChild(badge);

        const h3 = document.createElement("h3");
        h3.textContent = pari.nimi;
        kortti.appendChild(h3);

        const p1 = document.createElement("p");
        p1.textContent = info + " • Paino: " + pari.paino + " g";
        kortti.appendChild(p1);

        const p2 = document.createElement("p");
        p2.textContent = pari.tiedot;
        kortti.appendChild(p2);

        const p3 = document.createElement("p");
        p3.textContent = "Hinta: " + pari.hinta + " € (" + pari.kauppa + ")";
        kortti.appendChild(p3);

        ehdotusKortit.appendChild(kortti);
    });
}

document.getElementById("tyhjenna-btn").addEventListener("click", function() {
    valitut = new Array();
    piirraVertailu();
    paivita();
});

document.getElementById("haku").addEventListener("input", paivita);
document.getElementById("kategoria").addEventListener("change", paivita);
document.getElementById("kelakoko").addEventListener("change", paivita);
document.getElementById("hintaluokka").addEventListener("change", paivita);
document.getElementById("jarjestys").addEventListener("change", paivita);

paivita();
