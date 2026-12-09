export type Requirement = 
    | {type: "flag", id: string}
    | {type: "hasItem", id: string}
    | {type: "equipped", id: string}

export type Dialogue = {
    requirements: Requirement[],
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
    standoff: { requirement: Requirement, text: string, set: string[], xp: number } | null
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

export type Quest = {
    id: string;
    title: string;
    description: string;
    startFlag: string;
    doneFlag: string;
    reward: { readonly xp: number; readonly money: number };
};

export type World = {
    start: string, 
    intro: string, 
    ending: string,
    rules: { death: string, levelUpText: string, levels: Level[] },
    player: { xp: number, health: number, money: number, stealthFrom: string },
    locations: Map<string, Location>
    npcs: Map<string, { id: string, name: string, dialogues: Dialogue[] }>,
    items: Map<string, Item>,
    flags: Set<string>,
    enemies: Map<string, Enemy>,
    quests: { id: string, title: string, startFlag: string, doneFlag: string,
             reward: { xp: number, money: number} }[],
}

export type Battle = {
    enemy: string, 
    enemyHp: number,
    remaining: number,
    fleeTo: string,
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
    rewardsClaimed: string[],
    battle: Battle | null,
    status: "playing" | "dead" | "won"
}

export type Action = 
    | { type: "go", to: string }
    | { type: "talk", npc: string }
    | { type: "pickUp", item: string }
    | { type: "equip", item: string }
    | { type: "use", item: string}
    | { type: "claim", quest: string}
    | { type: "attack" }
    | { type: "flee" }
    | { type: "newGame" }

export type Result = {
    state: GameState,
    messages: string[]
}