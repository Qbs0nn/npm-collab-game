import type { LargeNumberLike } from "node:crypto";
import * as readline from "node:readline"
import type {World, GameState, Action} from "./types.ts";


type Widok = {
    lokacja: string;
    pz: number;
    pzMax: number;
    opis: string[];
    walka?: {przeciwnik: string; pz: number};
    akcje: string[];
}

const skroty: string[] = ['i','z','s','w','q'];
const linia_skrotow = "[i] Postać i plecak   [z] Zadania   [s] Zapisz   [w] Wczytaj   [q] Wyjdź";


function render(w: Widok): string { 
    const linie: string[] = [];
    linie.push(`${w.lokacja} | PŻ ${w.pz}/${w.pzMax}`);
    linie.push(...w.opis);
    if(w.walka) {linie.push(`WALKA" ${W.walka.przeciwnik} - ${w.walka.pz} PŻ`)};
    w.akcje.forEach((a,i) => linie.push(`${i + 1} ${a}`));
    linie.push(linia_skrotow);
    return linie.join("\n");
}

let widok: Widok = { 
    lokacja: "lokacjaTestowa",
    pz: 10,
    pzMax: 10,
    opis: ["opisTestowyNr1","opisTestowyNr2"],
    akcje: ["akcjaTestowaNr1", "akcjaTestowaNr2", "akcjaTestowaNr3"];

}