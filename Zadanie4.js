

function dodajDoKoszyka(koszyk, ...produkty) {
    koszyk.push(...produkty);
    return koszyk;
}

function obliczKoszyk(kodRabatowy, minimalnaWartoscDarmowejDostawy, ...produkty) {

    const wartoscProdukty = produkty.reduce((suma, prod) => {
        return suma + (prod.cena * prod.ilosc);
    }, 0);


    let rabat = 0;
    if (kodRabatowy === 'BLACK15') {
        rabat = wartoscProdukty * 0.15;
    }

    const wartoscPoRabacie = wartoscProdukty - rabat;


    const kosztDostawy = wartoscPoRabacie >= minimalnaWartoscDarmowejDostawy ? 0 : 15;
    const darmowaDostawa = kosztDostawy === 0;

    const wartoscCalkowita = wartoscPoRabacie + kosztDostawy;

    return {
        produkty: produkty,
        wartoscProdukty: Number(wartoscProdukty.toFixed(2)),
        rabat: Number(rabat.toFixed(2)),
        wartoscPoRabacie: Number(wartoscPoRabacie.toFixed(2)),
        kosztDostawy: kosztDostawy,
        wartoscCalkowita: Number(wartoscCalkowita.toFixed(2)),
        darmowaDostawa: darmowaDostawa,
        kodRabatowy: kodRabatowy
    };
}

function znajdzNajdrozsze(...produkty) {
    return produkty
        .map(prod => ({
            ...prod,
            wartosc: prod.cena * prod.ilosc
        }))
        .sort((a, b) => b.wartosc - a.wartosc)
        .slice(0, 3);
}



function obliczPodatki(kraj, typ, ...ceny) {
    const stawki = {
        'PL': { standard: 23, zywnosc: 5, ksiazki: 5 },
        'DE': { standard: 19, zywnosc: 7, ksiazki: 7 },
        'US': { standard: 8,  zywnosc: 0, ksiazki: 0 }
    };

    const stawka = stawki[kraj]?.[typ] ?? 0;

    const wartoscNetto = ceny.reduce((suma, cena) => suma + cena, 0);
    const kwotaPodatku = wartoscNetto * (stawka / 100);
    const wartoscBrutto = wartoscNetto + kwotaPodatku;

    return {
        kraj: kraj,
        typ: typ,
        wartoscNetto: Number(wartoscNetto.toFixed(2)),
        stawkaPodatku: stawka,
        kwotaPodatku: Number(kwotaPodatku.toFixed(2)),
        wartoscBrutto: Number(wartoscBrutto.toFixed(2))
    };
}



const koszyk = [];

dodajDoKoszyka(
    koszyk,
    { nazwa: 'Laptop', cena: 2500, ilosc: 1 },
    { nazwa: 'Mysz', cena: 50, ilosc: 2 },
    { nazwa: 'Klawiatura', cena: 150, ilosc: 1 }
);

console.log("Koszyk:", koszyk);

const podsumowanie = obliczKoszyk(
    'BLACK15',
    200,
    { nazwa: 'Laptop', cena: 2500, ilosc: 1 },
    { nazwa: 'Mysz', cena: 50, ilosc: 2 },
    { nazwa: 'Klawiatura', cena: 150, ilosc: 1 }
);

console.log(podsumowanie);

const najdroższe = znajdzNajdrozsze(
    { nazwa: 'Laptop', cena: 2500, ilosc: 1 },
    { nazwa: 'Mysz', cena: 50, ilosc: 2 },
    { nazwa: 'Klawiatura', cena: 150, ilosc: 1 },
    { nazwa: 'Monitor', cena: 800, ilosc: 1 }
);
console.log("3 najdroższe produkty:", najdroższe);

const wynikPL = obliczPodatki('PL', 'standard', 100, 200, 150);
console.log(wynikPL);