# C06 · Jak działa gra w terminalu | tech

**Budujecie grę, w której jedna podróż pozostawia trwałe ślady.** Gdy gracz pokona kraba, może zabrać kryształ z półki, magazyn się zmienia, a latarnik może wydać nagrodę. Po zamknięciu i wznowieniu gry wszystkie trzy informacje muszą nadal do siebie pasować. Poniżej znajdziecie narzędzia potrzebne do zachowania tej spójności.

## 1. Od C05 do Node

W C05 TypeScript pomagał wykryć sprzeczne użycie wartości jeszcze przed uruchomieniem programu. Możecie stosować te same mechanizmy poza przeglądarką. JavaScript wykonuje silnik V8. Node dostarcza proces, dostęp do terminala i plików. Menu jest tekstem wysłanym na standardowe wyjście. Wybór użytkownika przychodzi jako wiersz tekstu na standardowe wejście.

Node 24 potrafi uruchomić plik `.ts` po usunięciu składni typów. Stosujcie konstrukcje, które można w ten sposób wymazać. Wartości zapisujcie zwykłym JavaScriptem, typy przez `type`, `interface` i adnotacje. Zamiast wymagających przekształcenia konstrukcji, takich jak `enum` lub pole klasy zadeklarowane przez parametr konstruktora, użyjcie np. unii literałów lub zwykłej właściwości klasy. Lokalny import w uruchamianym pliku podaje rzeczywiste rozszerzenie `.ts`. Moduł zapewniający tylko typy importuje się przez `import type`.

### Mały eksperyment poza grą

W katalogu ćwiczeń zapiszcie jako `etykieta.ts`:

```ts
type Rozmiar = 'mały' | 'duży';
const paczka: Rozmiar = 'mały';
console.log(paczka);
```

Uruchomcie `node etykieta.ts`. Zamieńcie jedną wartość `'mały'` w przypisaniu na `'średni'`. Uruchomcie ponownie. Node wypisze nowy napis. W projekcie objętym konfiguracją TypeScript uruchomcie `tsc --noEmit` z włączonym `strict`. Teraz kontroler typów powinien wskazać przypisanie. Cofnijcie eksperymentalną zmianę. Udane uruchomienie i poprawność typów sprawdzacie oddzielnie. Jeśli używacie lokalnego kompilatora, uruchamiajcie go skryptem npm, np. skrypt `check` o wartości `tsc --noEmit`.

[TypeScript w Node 24](https://nodejs.org/docs/latest-v24.x/api/typescript.html) · [Opcja noEmit](https://www.typescriptlang.org/tsconfig/noEmit.html)

## 2. Stan świata, decyzja i widok

**Stan** odpowiada na pytanie „co teraz jest prawdą?”. **Akcja** opisuje jedną intencję gracza. **Widok** dobiera tekst i dostępne opcje na podstawie stanu. Przy takim podziale można sprawdzić użycie przedmiotu bez naciskania klawiszy w terminalu.

| Co opisujecie | Pytanie do projektu | Wskazówka |
|---|---|---|
| Miejsce i drogi | Gdzie wolno przejść z obecnego miejsca? | Dajcie lokacjom stałe identyfikatory. Można zmienić opis bez zmiany zapisu. |
| Dostępne opcje | Jak zamienić numer na akcję? | Twórzcie numer i działanie z tej samej listy. Po zmianie ekranu wyznaczcie listę ponownie. |
| Stan przedmiotu | Co musi przetrwać podróż? | Oddzielcie definicję przedmiotu od informacji, czy gracz go zdobył. |
| Zadanie | Czy cel został wykonany i czy nastąpił odbiór? | Odbieranie nagrody i osiągnięcie celu to dwa różne zdarzenia. |
| Siła ataku | Czy trzeba przechowywać wartość końcową? | Jeśli obliczacie ją z bazowej siły i wyposażenia, jedna rzecz w plecaku daje jedną premię. |
| Komunikat | Co gracz powinien właśnie zobaczyć? | Informujcie zarówno o powodzeniu, jak i warunku odmowy. |

Częsty błąd polega na osobnym numerowaniu menu i oddzielnym przełączniku z numerami. Po warunkowym ukryciu jednej opcji pozostałe numery zmieniają znaczenie. Wydrukujcie w próbie menu przed i po otwarciu skrzyni. Sprawdźcie, co pod tym samym numerem widzi gracz i co wykonuje program.

### Jak użyć typów z poprzedniego collabu

Unia literałów opisuje skończony zbiór możliwości. Unia rozróżniana pozwala przypisać dodatkowe dane tylko do tych wariantów, które ich potrzebują. Przykład z obsługi biblioteki: zdarzenie „zwrot” musi wskazać książkę. Zdarzenie „zamknięcie dnia” nie potrzebuje książki. Gdy oba warianty mają pole opisujące rodzaj zdarzenia, warunek sprawdzający to pole zawęża typ. TypeScript może wtedy sprawdzić prawidłowy dostęp do pozostałych pól. Zastosujcie tę ideę, gdy różne decyzje gracza wymagają innych danych.

Ograniczenia typów nie zastępują reguł świata. Poprawnie zapisane ID przedmiotu nie dowodzi, że gracz już go zdobył. Reguła użycia musi zweryfikować stan gry **w chwili działania**. [Zawężanie typów i unie](https://www.typescriptlang.org/docs/handbook/2/narrowing.html).

## 3. Od scenariusza do reguł

Zacznijcie od rozpisania jednego przejścia w postaci: stan przed → decyzja → stan po → komunikat. Ustalcie przy tym, co zostaje takie samo. Jeśli gracz ucieka z magazynu, nie pokonał kraba i nie zdobył kryształu. Jeśli spróbuje użyć brakującego przedmiotu, zachowuje dotychczasowe miejsce i pozostałe przedmioty.

**Niezmiennik** to warunek prawdziwy po każdym prawidłowym ruchu. Przykład: suma przyznanych nagród nie rośnie przy ponownej rozmowie o rozliczonym zadaniu. Wykryjecie błąd, gdy wykonacie tę samą akcję dwa razy. Gdy kusi Was dodanie kolejnej flagi, zapytajcie, czy ta sama informacja nie wynika już ze stanu ekwipunku, przeciwnika lub zadania.

Walka jest osobnym fragmentem reguł. W Latarni pokonanie kraba daje 5 PD. Przy 5 PD postać osiąga poziom 2 i otrzymuje +1 do ataku. Obejrzenie karty postaci dwa razy nie zwiększa premii. Sprawdźcie stany z 4, 5 i 6 PD. Premia rękawic oraz premia poziomu mogą działać jednocześnie. Określcie stan obu stron, możliwe wybory, kolejność rozliczania ciosów i zakończenie starcia. Rozpiszcie jedną pełną turę na liczbach. Uwzględnijcie cios kończący walkę. Jeśli przeciwnik jest już pokonany, kolejna akcja nie powinna wykonać jego kontrataku. Jeśli projekt zawiera losowanie, oddzielcie wybór wyniku losowego od obliczania skutków; test powinien móc wymusić konkretny rezultat.

### Świat jako dane JSON

Silnik zna rodzaje czynności: przejście, rozmowa, zabranie, użycie, walka i rozliczenie zadania. Nazwy mieszkańców, treść wypowiedzi, miejsca, drogi, nagrody i adresat zadania należą do świata zapisanego w JSON. Rozdzielcie definicję obiektu od stanu egzemplarza: półka z kryształem istnieje w danych również po opróżnieniu. To stan sesji decyduje, czy menu nadal proponuje zabranie.

Każde odwołanie między rekordami prowadzi do stabilnego ID. Przykład pomyłki: droga wskazuje Pomost, który nie istnieje w zbiorze lokacji. Wykryjcie ją przy wczytywaniu świata i podajcie błędne ID. Nie należy czekać, aż ktoś wybierze tę drogę.

**Próba architektury:** skopiujcie plik świata, dodajcie Pomost i rybaka, przypiszcie jego wypowiedź, dodajcie drogę w obie strony. Uruchomcie rozszerzenie w tym samym programie. Jeśli silnik wymaga dopisania instrukcji „gdy pokój to Pomost”, wróćcie do sposobu wyliczania opcji na podstawie danych. Możecie przygotować własną fabułę, zachowując mechaniki i tę próbę rozszerzenia.

## 4. Wejście, wyjście i pętla gry

1. **Uruchomienie.** Powłoka uruchamia proces Node. Argumenty początkowe są w `process.argv`. Wybory wpisywane po uruchomieniu przychodzą przez `process.stdin`.
2. **Odczyt wiersza.** Moduł `node:readline` lub `node:readline/promises` zbiera tekst do końca wiersza. Jeśli wybieracie interfejs do wierszy, utwórzcie jeden dla całej sesji.
3. **Interpretacja.** Przytnijcie odstępy. Rozpoznajcie skrót albo liczbę całkowitą w zakresie wyświetlonej listy. Sprawdźcie pusty wiersz, zero, liczbę za dużą i wpis w rodzaju `2x`. Samo `parseInt` odczytuje z takiego wpisu początkową cyfrę.
4. **Ruch.** Przekażcie decyzję do reguł. Dopiero po przetworzeniu pokażcie nowy widok. Nie wywołujcie kolejnej nieskończonej pętli przy każdym przejściu między lokacjami.
5. **Zakończenie.** Wyjście powinno zamknąć interfejs i oddać sterowanie powłoce. W testach wejście może się zakończyć bez komendy wyjścia. Uwzględnijcie też ten przypadek.

W pokazie gracz używa liczb oraz skrótów: `i` — ekwipunek, `z` — zadania, `s` — zapis, `w` — wczytanie, `q` — wyjście. Utrzymujcie legendę widoczną, gdy akcje są dostępne. Wydrukowanie „wczytano” przed zakończeniem odczytu utrudnia diagnozę.

[Obsługa wierszy](https://nodejs.org/docs/latest-v24.x/api/readline.html) · [Proces i strumienie](https://nodejs.org/docs/latest-v24.x/api/process.html)

## 5. Zapis, który da się wczytać

Plik JSON przechowuje obiekty, tablice, napisy, liczby, wartości logiczne i null. Metody obiektu i prototyp klasy nie odtworzą się po odczycie. Zapisujcie dane potrzebne do kontynuacji. Przykładowo opis ścieżki pod latarnię może należeć do definicji świata, zaś aktualne miejsce gracza do zapisu.

| Etap | Co może się nie udać | Co robi program |
|---|---|---|
| Lokalizacja pliku | Proces ruszył z innego katalogu | Informuje, gdzie próbuje czytać lub pisać. Ustalcie jedną regułę budowania ścieżki. |
| Odczyt UTF-8 | Brak zapisu albo uprawnień | Obsługuje błąd i zachowuje działającą sesję. |
| Parsowanie JSON | Urwany plik | Wyjaśnia, że zapis jest nieczytelny. |
| Walidacja | Błędne ID, typ albo wzajemnie sprzeczne pola | Odrzuca cały proponowany stan. |
| Przyjęcie | Wszystkie kontrole zakończyły się powodzeniem | Jednorazowo zastępuje stan i odświeża widok. |

Wczytane JSON traktujcie jako `unknown`. Samo `as StanGry` omija sprawdzenie. Rozpoznajcie typ obiektu, wymagane pola, typy elementów tablic i wartości domenowe. Sprawdźcie nowe dane przed modyfikacją bieżącego obiektu.

`readFile` i `writeFile` z `node:fs/promises` reprezentują operacje na dysku przez obietnice. `await` wstrzymuje dalsze działania danej funkcji do czasu zakończenia operacji. `try/catch` pozwala zamienić błąd w zrozumiały komunikat. Do ochrony poprzedniego zapisu możecie zapisywać najpierw do oddzielnego pliku tymczasowego, a po udanym zapisie przenieść go na miejsce docelowe. Rozważcie, co stanie się przy próbie zapisu do katalogu bez prawa zapisu. [Praca z plikami w Node](https://nodejs.org/docs/latest-v24.x/api/fs.html).

## 6. Próby, kod i podział pracy

**Próba reguły** podaje wejściowy stan i decyzję. Odczytuje stan końcowy i skutek. **Próba procesu** uruchamia aplikację, wysyła wiersze poleceń, zamyka wejście i sprawdza widoczną odpowiedź. Użyjcie tymczasowego katalogu na save testowy. Zachowacie w ten sposób prywatną rozgrywkę osoby uruchamiającej testy.

1. Przetestujcie zniknięcie opcji po opróżnieniu skrzyni, ucieczkę, zdobycie kryształu, odmowę zapalenia lampy bez kryształu oraz ponowną rozmowę po odebraniu nagrody.
2. Zapiszcie sesję po zwycięstwie. Uruchomcie drugi proces. Po wczytaniu porównajcie ekwipunek, zadania i stan magazynu.
3. Odtwórzcie usterkę na małych danych i zachowajcie próbę przed naprawą. Po naprawie uprośćcie jeden fragment i ponownie uruchomcie sprawdzenie typów oraz testy.

Zespół sam ustala podział. W parze jedna osoba może napisać i przetestować przejście lokacji, druga terminal i dysk. W trójce trzecia może zacząć walkę i zadania na danych w pamięci. Przy pierwszej integracji każdy sprawdza fragment partnera. [Testy Node](https://nodejs.org/docs/latest-v24.x/api/test.html) · [Widok 1](obrazy/01.png) · [Widok 2](obrazy/02.png) · [Widok 3](obrazy/03.png).


src/types.ts      // StanGry, Akcja (unia rozróżniana), definicje świata
src/world.ts      // wczytanie i walidacja JSON świata (ID drogi → istniejąca lokacja)
src/engine.ts     // dostepneAkcje(stan, swiat), wykonaj(stan, akcja) → {stan, komunikat}
src/combat.ts     // czyste funkcje walki
src/save.ts       // zapis/odczyt + walidacja unknown → StanGry
src/cli.ts        // readline, menu, pętla
data/latarnia.json, data/latarnia-pomost.json
test/*.test.ts