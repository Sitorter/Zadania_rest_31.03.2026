
function kalkulator(operacja, ...liczby) {
    if (liczby.length === 0) {
        return "Błąd: Podaj przynajmniej jedną liczbę";
    }

    switch (operacja) {
        case 'min':
            return Math.min(...liczby);

        case 'max':
            return Math.max(...liczby);

        case 'suma':
            return liczby.reduce((a, b) => a + b, 0);

        case 'srednia':
            const suma = liczby.reduce((a, b) => a + b, 0);
            return Number((suma / liczby.length).toFixed(2));

        case 'mediana':
            const posortowane = [...liczby].sort((a, b) => a - b);
            const n = posortowane.length;
            if (n % 2 === 1) {
                return posortowane[Math.floor(n / 2)];
            } else {
                const mid1 = posortowane[n / 2 - 1];
                const mid2 = posortowane[n / 2];
                return Number(((mid1 + mid2) / 2).toFixed(2));
            }

        default:
            return `Błąd: Nieznana operacja "${operacja}"`;
    }
}


function logger(poziom, minimalnyPoziom, ...wiadomosci) {
    const hierarchia = {
        'debug': 1,
        'info': 2,
        'warning': 3,
        'error': 4
    };

    const poziomNum = hierarchia[poziom];
    const minimalnyNum = hierarchia[minimalnyPoziom];


    if (poziomNum < minimalnyNum) {
        return;
    }

    const teraz = new Date();
    const czas = teraz.toLocaleTimeString('pl-PL', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    const tekstWiadomosci = wiadomosci
        .map(msg => typeof msg === 'object' ? JSON.stringify(msg) : msg)
        .join(' ');

    console.log(`[${poziom.toUpperCase()}] [${czas}] ${tekstWiadomosci}`);
}


console.log(kalkulator('suma', 5, 10, 15, 20));
console.log(kalkulator('srednia', 10, 20, 30));
console.log(kalkulator('min', 7, 3, 9, 2, 5));
console.log(kalkulator('max', 7, 3, 9, 2, 5));
console.log(kalkulator('mediana', 3, 1, 4, 1, 5));
console.log(kalkulator('mediana', 6, 2, 8, 4));

console.log("--- Test logger ---");
logger('debug', 'info', 'Szczegóły debugowania', { x: 10 });
logger('error', 'info', 'Krytyczny błąd!', 'Kod:', 500);
logger('info', 'debug', 'Aplikacja uruchomiona', 'Port:', 3000);