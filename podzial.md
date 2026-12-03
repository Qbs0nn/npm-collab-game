Najpierw uwaga do planu. Przy takim składzie największe ryzyko to brak wspólnych typów na starcie, a nie słabsza osoba. Jeśli trzy osoby zaczną równolegle bez typów, każda wymyśli własny StanGry. Na scaleniu wyjdzie wtedy piekło. Dlatego osoba A przez pierwsze 1–2 h pisze szkielet i wspólne typy, a reszta zaczyna od tego.

Struktura repo (ustala A w commicie startowym)
src/types.ts      // StanGry, Akcja (unia rozróżniana), definicje świata
src/world.ts      // wczytanie i walidacja JSON świata (ID drogi → istniejąca lokacja)
src/engine.ts     // dostepneAkcje(stan, swiat), wykonaj(stan, akcja) → {stan, komunikat}
src/combat.ts     // czyste funkcje walki
src/save.ts       // zapis/odczyt + walidacja unknown → StanGry
src/cli.ts        // readline, menu, pętla
data/latarnia.json, data/latarnia-pomost.json
test/*.test.ts
Obowiązki

JA: kontrakty, silnik, integracja

Branch feat/core. Pisze types.ts, engine.ts (ruch, rozmowa, zadania, przedmioty, rozliczanie nagród) i world.ts z walidacją referencji.
Pilnuje zasad, od których zależy poprawność: atak jest liczony z bazy, poziomu i ekwipunku, a nie przechowywany; „wykonane” i „odebrane” to osobne stany; numery menu powstają z tej samej listy co akcje.
Ustawia tsconfig z "erasableSyntaxOnly": true. Dzięki temu nikt nie wrzuci enum, który nie uruchomi się w Node 24.
Robi review i scala wszystkie PR-y. Ma ostatnie słowo przy konfliktach.

Dziennik: terminal i zapis

Branch feat/cli-save. Pisze cli.ts: jeden interfejs readline na całą sesję, parsowanie wejścia ("", 0, 99, 2x → odmowa) i skróty i z s w q.
Pisze save.ts: zapis do pliku tymczasowego, potem przeniesienie na miejsce docelowe, oraz walidacja unknown. Brak pliku, urwany JSON albo złe ID lokacji kończą się odmową, a sesja zostaje nietknięta.
Pisze testy procesu: uruchomienie gry, wysłanie wierszy na stdin, sprawdzenie stdout, zapis w katalogu tymczasowym.
To dobrze ograniczony obszar. Kontaktuje się z resztą tylko przez dostepneAkcje i wykonaj od A.

Artur: dane, walka i testy reguł

Branch feat/data-combat. Pisze data/latarnia.json (wszystkie teksty ze scenariusza) i kopię z Pomostem i rybakiem.
Pisze combat.ts jako czyste funkcje. Liczby są w specyfikacji (8/1/+2 kontra 8/3, gracz bije pierwszy, pokonany krab nie kontratakuje), więc LLM ma tu małe pole do zmyślania.
Przenosi tabelę prób ze scenariusza na testy reguł node:test: ucieczka, podwójna rozmowa, ponowny odbiór nagrody, 4, 5 i 6 PD.
Warunek: C musi umieć wyjaśnić każdą linię swojego PR-a przy review. Inaczej na prezentacji nie obroni swojej części.
Zasady gita
main jest chroniony. Każdy pracuje na swoim branchu i wnosi zmiany przez PR, a CI (npm run check && npm test) musi przejść.
PR-y A recenzuje B, a resztę A.
Kolejność scaleń: feat/core (szkielet) → feat/data-combat → feat/cli-save → wspólna gra całości → zapis.
PR-y mają być małe, najlepiej codzienne. Przed PR robicie git rebase main, a nie scalanie main do brancha.
Na koniec zamieniacie się częściami: każdy przechodzi w grze fragment kogoś innego, tak jak wymaga brief.