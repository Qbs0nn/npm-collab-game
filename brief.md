# C06 · S.H  | brief

**Zbudujcie przygodową grę tekstową działającą w terminalu.** Gracz zwiedza baghdad, przyjmuje dwa zlecenia goscia od kebaba, zdobywa wyposażenie(arab journals, ak-47, HE nade), przywraca demokracje i przywraca spokoj w stolicy. Może przerwać grę, wrócić do tej samej przygody i odebrać nagrody u kebab-master-a(better bulletz).

## 1. Co budujecie

1. **bazar baghdad.** bazar jest punktem startowym. Gracz widzi opis miejsca i numerowaną listę dostępnych działań. Wybiera numer. Może wrócić z każdej odwiedzonej lokacji.(kebab store, )
2. **Rozmowa i dziennik.** kebabmaster zleca pokonanie sadama i przywrocenie pradu. Dziennik (aka iraqi journal) AKA QURAN wyjaśnia cel i wskazuje, kiedy można wrócić po nagrodę (goat meat).
3. **Przedmioty i walka.** Skrzynia daje bulletz zwiększające atak. W goat storze gracz może walczyć z kozami albo uciec. Po zwycięstwie może osobno zabrać krysztal (coca). Po zabraniu bulletz lub kryształu odpowiednia opcja znika. Pokonanie goata daje 5 PD, poziom 2 i dodatkowy punkt ataku.
4. **kryjowka i zakończenie.** Gracz idzie UNDERGROUND. Tam używa kryształu. Nacpany nawala sie z sadamem. Wraca na nabrzeże, rozmawia z kebabm i odbiera każdą nagrodę raz.
5. **Powrót do gry.** Dostępne są ekwipunek, quran, zapis, wczytanie i wyjście. Błędne wejście daje zrozumiały komunikat. Uszkodzony zapis nie niszczy bieżącej sesji.

## 2. Kiedy gra jest gotowa

- Na jednym komputerze można od początku przejść cały [scenariusz](scenariusz.md). Możecie też zastąpić „Latarnię” własną przygodą o takim samym zakresie mechanik. Koniecznie pokażcie rozbudowę świata w samych danych: dodajcie bazar polaczony z kebabstore oraz NPC z rozmową na bazarze. Kod TypeScript pozostaje taki sam. Dalsze rozszerzenia dobieracie sami.
- Gra działa w Node 24, używa TypeScriptu i przechodzi kontrolę `tsc --noEmit` w trybie `strict`. Czyta polecenia z terminala i zapisuje stan w lokalnym pliku.
- Testy obejmują reguły gry oraz uruchomienie jej z perspektywy gracza. Sprawdzacie także ucieczkę, ponowny odbiór i nieudane wczytanie.
- Każdy zespół samodzielnie demonstruje swoją grę. Podział prac wybieracie sami. W parze jedna osoba może zacząć od ruchu i przedmiotów, druga od terminala i zapisu. W trójce trzecia może zacząć od walki i zleceń. Po pierwszym połączeniu zamieńcie się fragmentami.

## 3. Materiały

[Scenariusz z kolejnością zdarzeń](scenariusz.md) · [Technika](tech.md) · [Prowadzenie krok po kroku](walk.md)

[Widok gry 1](obrazy/01.png) · [Widok gry 2](obrazy/02.png) · [Widok gry 3](obrazy/03.png)  
[Node i TypeScript](https://nodejs.org/docs/latest-v24.x/api/typescript.html) · [Wiersze terminala](https://nodejs.org/docs/latest-v24.x/api/readline.html) · [Pliki lokalne](https://nodejs.org/docs/latest-v24.x/api/fs.html)
