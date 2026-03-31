// 1. Fragment 1 używa operatora rest oraz Fragment 3 używa operatora rest
// 2. Poniewaz operator rest zawsze musi byc ostatni parametrem w definici funkcji
// 3. Zostanie wyswietlone [10, 20, 30]



function oblicz(...liczby, mnoznik) {
    return liczby.map(l => l * mnoznik);
}



function przetwarzaj(...grupa1, ...grupa2) {
    return grupa1.concat(grupa2);
}



function formatuj(...tekst) {
    console.log(tekst);
}

formatuj('a', 'b', 'c');



// 4. Poniewaz zbiera cala reszte
// 5. Rest tworzy prawdziwą tablicę z reszty argumentów a arguments to stary obiekt bez metod tablicowych.
// 6.Operator rest tworzy prawdziwą tablicę, dzięki czemu możesz od razu używać na niej wszystkich metod.

