export type Requirement = 
    | {rodzaj: "flaga", id: string}
    | {rodzaj: "maPrzedmiot", id: string}
    | {rodzaj: "zalozony", id: string}

export type Dialogue = {
    warunki: Requirement[],
    say: string,
    set: string[],
    give: string | null,
    take: string | null
}

export type Item = 
    | {id: string, name: string, type: "weapon", attackBonus: number}
    | {id: string, name: string, type: "heal", heal: number}
    | {id: string, name: string, type: "junk" | "quest"}

export type Enemy = {
    id: string,
    name: string,
    health: number,
    attack: number,
    xp: number,
    intro: string | null,
    standoff: { warunek: Requirement, text: string, set: string[], xp: number } | null
}

export type Location = {
    id: string, 
    name: string,
    description: string,
    requires: string | null,
    exits: string[],
    npcs: string[],
    items: string[],
    encounter: { enemy: string, from: string | null, flag: string, endsGame: boolean } | null
    guard: { enemy: string, count: number, skippedBy: "stealth", flag: string} | null
}

export type Level = {
    level: number,
    xp: number,
    maxHealth: number,
    attack: number,
}

export type World = {
    start: string, 
    intro: string, 
    ending: string,
    rules: { death: string, levelUpText: string, levels: Level[] },
    player: { xp: number, health: number, money: number, stealthFrom: string },
    locations: Map<string, Item>,
    npc: Map<string, { id: string, name: string, dialogues: Dialogue[] }>,
    items: Map<string, Item>,
    enemies: Map<string, Enemy>,
    quests: { id: string, title: string, startFlag: string, doneFlag: string,
             reward: { xp: number, money: number} }[],
}

export type Battle = {
    enemy: string, 
    enemyHp: number,
    remaining: number,
    escape: string,
    flag: string,
    endsGame: boolean
}

export type GameState = {
    location: string,
    previous: string | null,
    flags: string[],
    inventory: string[],
    taken: string[],
    equipped: string | null,
    hp: number,
    xp: number,
    money: number,
    rewardsTaken: string[],
    battle: Battle | null,
    status: "game" | "death" | "win"
}

export type Action = 
    | { type: "go", whereTo: string }
    | { type: "talk", npc: string }
    | { type: "pickUp", item: string }
    | { type: "equip", item: string }
    | { type: "use", item: string}
    | { type: "collect", quest: string}
    | { type: "attack" }
    | { type: "run" }
    | { type: "newGame" }

export type Result = {
    state: GameState,
    alert: string[]
}