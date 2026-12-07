const tuotteet = [];

// 1. Pohjamallit keloille (20 sarjaa x 5 eri kokoa = 100 kelaa)
const kelaSarjat = [
    { merkki: "Shimano", malli: "Stradic FM", perusHinta: 210, perusPaino: 185, tiedot: "Välitys 5.3:1 • HAGANE-koneisto", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Daiwa", malli: "Tatula LT", perusHinta: 190, perusPaino: 165, tiedot: "Välitys 5.3:1 • Zaion V -runko", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Abu Garcia", malli: "Revo X", perusHinta: 110, perusPaino: 195, tiedot: "Välitys 6.2:1 • Carbon Matrix -jarru", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Shimano", malli: "Vanford FA", perusHinta: 250, perusPaino: 155, tiedot: "Ultrakevyt CI4+ • MGL-roottori", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Daiwa", malli: "Fuego LT", perusHinta: 110, perusPaino: 180, tiedot: "Magsealed-suojaus • ATD-jarru", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Shimano", malli: "Ultegra FC", perusHinta: 160, perusPaino: 190, tiedot: "MicroModule II • X-Ship", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Okuma", malli: "Ceymar HD", perusHinta: 75, perusPaino: 205, tiedot: "Tarkka etujarru • Kevyt runko", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Abu Garcia", malli: "Revo SX", perusHinta: 150, perusPaino: 190, tiedot: "Alumiinirunko • Välitys 6.2:1", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Daiwa", malli: "Ballistic MQ LT", perusHinta: 240, perusPaino: 160, tiedot: "Monocoque-runko • Välitys 5.2:1", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Penn", malli: "Battle III", perusHinta: 130, perusPaino: 245, tiedot: "Täysmetallirunko • HT-100 jarru", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Shimano", malli: "Nasci FC", perusHinta: 95, perusPaino: 195, tiedot: "Coreprotect-suojaus • HAGANE", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Daiwa", malli: "Legalis LT", perusHinta: 80, perusPaino: 175, tiedot: "Kevyt yleiskela • Air Rotor", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Shimano", malli: "Miravel", perusHinta: 130, perusPaino: 180, tiedot: "Kevyt CI4+-runko • Välitys 5.0:1", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Shimano", malli: "Twin Power FE", perusHinta: 420, perusPaino: 190, tiedot: "Huippukela • InfinityLoop", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Daiwa", malli: "Caldia MQ LT", perusHinta: 220, perusPaino: 180, tiedot: "Zaion V MQ • Magsealed", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Shimano", malli: "Stella FK", perusHinta: 680, perusPaino: 185, tiedot: "Lippulaivamalli • InfinityXross", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Daiwa", malli: "BG", perusHinta: 140, perusPaino: 265, tiedot: "Kestävä alumiinikela • Raskas käyttö", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Abu Garcia", malli: "Max Pro", perusHinta: 60, perusPaino: 195, tiedot: "Edullinen peruskela • 7 laakeria", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Shimano", malli: "Sahara FJ", perusHinta: 85, perusPaino: 210, tiedot: "Luotettava yleiskela • SilentDrive", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Daiwa", malli: "Exceler LT", perusHinta: 100, perusPaino: 175, tiedot: "Kevyt ja herkkä • Tough Digigear", kauppa: "Happy Angler", linkki: "https://happyangler.fi" }
];

const kelaKoot = [
    { koko: 1000, luokka: "UL", hintaLisa: 0, painoLisa: 0 },
    { koko: 2000, luokka: "Kevyt", hintaLisa: 5, painoLisa: 10 },
    { koko: 2500, luokka: "Perus", hintaLisa: 10, painoLisa: 25 },
    { koko: 3000, luokka: "Yleis / Kuha", hintaLisa: 20, painoLisa: 35 },
    { koko: 4000, luokka: "Raskas / Hauki", hintaLisa: 30, painoLisa: 65 }
];

let juoksevaId = 1;

// Generoidaan 100 kelaa luokituksineen
kelaSarjat.forEach(sarja => {
    kelaKoot.forEach(k => {
        tuotteet.push({
            id: juoksevaId++,
            nimi: `${sarja.merkki} ${sarja.malli} ${k.koko}`,
            kategoria: "kela",
            hinta: sarja.perusHinta + k.hintaLisa,
            paino: sarja.perusPaino + k.painoLisa,
            koko: k.koko,
            luokka: k.luokka,
            tiedot: sarja.tiedot,
            kauppa: sarja.kauppa,
            linkki: sarja.linkki
        });
    });
});

// 2. Pohjamallit vavoille (20 sarjaa x 5 eri pituutta = 100 vapaa)
const vapaSarjat = [
    { merkki: "Westin", malli: "W3 Spin 2nd", perusHinta: 115, perusPaino: 120, viehe: "7–30 g", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Shimano", malli: "Zodias", perusHinta: 185, perusPaino: 95, viehe: "7–21 g", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Daiwa", malli: "Ninja X Spin", perusHinta: 60, perusPaino: 115, viehe: "10–30 g", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Westin", malli: "W4 Powershad 2nd", perusHinta: 169, perusPaino: 115, viehe: "15–40 g", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Shimano", malli: "Yasei BB", perusHinta: 105, perusPaino: 105, viehe: "7–21 g", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Abu Garcia", malli: "Tormentor2", perusHinta: 55, perusPaino: 125, viehe: "10–30 g", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Daiwa", malli: "Prorex XR Spin", perusHinta: 159, perusPaino: 110, viehe: "14–42 g", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Savage Gear", malli: "SG4 Medium Game", perusHinta: 115, perusPaino: 118, viehe: "12–35 g", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Berkley", malli: "Lightning HT II", perusHinta: 69, perusPaino: 130, viehe: "15–40 g", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Patriot", malli: "XXX", perusHinta: 85, perusPaino: 110, viehe: "7–28 g", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Shimano", malli: "Expride", perusHinta: 265, perusPaino: 88, viehe: "3–14 g", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Westin", malli: "W3 Streetstick 2nd", perusHinta: 115, perusPaino: 94, viehe: "2–10 g", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Daiwa", malli: "Silver Creek", perusHinta: 85, perusPaino: 92, viehe: "3–14 g", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Abu Garcia", malli: "Veritas", perusHinta: 119, perusPaino: 102, viehe: "5–18 g", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Shimano", malli: "Sustain AX", perusHinta: 205, perusPaino: 125, viehe: "14–42 g", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Westin", malli: "W6 Spin 2nd", perusHinta: 310, perusPaino: 135, viehe: "10–40 g", kauppa: "Ruoto", linkki: "https://ruoto.fi" },
    { merkki: "Daiwa", malli: "Ballistic X Spin", perusHinta: 139, perusPaino: 115, viehe: "10–40 g", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Savage Gear", malli: "SG2 Shore Game", perusHinta: 79, perusPaino: 135, viehe: "12–36 g", kauppa: "Happy Angler", linkki: "https://happyangler.fi" },
    { merkki: "Shimano", malli: "FX XT", perusHinta: 32, perusPaino: 120, viehe: "10–30 g", kauppa: "Motonet", linkki: "https://motonet.fi" },
    { merkki: "Patriot", malli: "Ambidex", perusHinta: 45, perusPaino: 128, viehe: "10–30 g", kauppa: "Motonet", linkki: "https://motonet.fi" }
];

const vapaPituudet = [
    { jalkaa: "6'6\"", cm: 198, hintaLisa: 0, painoLisa: 0 },
    { jalkaa: "7'3\"", cm: 221, hintaLisa: 5, painoLisa: 12 },
    { jalkaa: "8'0\"", cm: 240, hintaLisa: 10, painoLisa: 25 },
    { jalkaa: "9'0\"", cm: 270, hintaLisa: 15, painoLisa: 42 },
    { jalkaa: "10'0\"", cm: 300, hintaLisa: 25, painoLisa: 60 }
];

// Generoidaan 100 vapaa
vapaSarjat.forEach(sarja => {
    vapaPituudet.forEach(p => {
        tuotteet.push({
            id: juoksevaId++,
            nimi: `${sarja.merkki} ${sarja.malli} ${p.jalkaa}`,
            kategoria: "vapa",
            hinta: sarja.perusHinta + p.hintaLisa,
            paino: sarja.perusPaino + p.painoLisa,
            pituusCm: p.cm,
            tiedot: `Viehesuositus ${sarja.viehe} • 2-osainen`,
            kauppa: sarja.kauppa,
            linkki: sarja.linkki
        });
    });
});
