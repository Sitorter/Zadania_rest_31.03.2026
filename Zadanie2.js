
function obliczStatystyki(przedmiot, ...oceny) {
    const liczbaOcen = oceny.length;
    const suma = oceny.reduce((acc, ocena) => acc + ocena, 0);
    const srednia = Number((suma / liczbaOcen).toFixed(2));
    const najwyzsza = Math.max(...oceny);
    const najnizsza = Math.min(...oceny);

    return {
        przedmiot: przedmiot,
        liczbaOcen: liczbaOcen,
        srednia: srednia,
        najwyzsza: najwyzsza,
        najnizsza: najnizsza
    };
}


function wyslijPowiadomienie(typ, priorytet, ...odbiorcy) {
    const liczbaOdbiorcow = odbiorcy.length;

    console.log(`Wysyłanie powiadomienia ${typ.toUpperCase()} z priorytetem ${priorytet.toUpperCase()} do ${liczbaOdbiorcow} odbiorców`);

    return {
        typ: typ,
        priorytet: priorytet,
        liczbaOdbiorcow: liczbaOdbiorcow,
        sukces: true
    };
}

const statystyki = obliczStatystyki('Matematyka', 4, 5, 3, 5, 4, 4);
console.log(statystyki);

const wynik = wyslijPowiadomienie('email', 'wysoki', 'jan@example.com', 'anna@example.com', 'piotr@example.com');
console.log(wynik);