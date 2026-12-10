import type { Requirement, Dialogue, Item, Enemy, Location, Level, Quest, World, 
    Battle, GameState, Action, Result, Encounter, Npc, Guard} from "./types.ts";

function currentLocation(world: World, state: GameState): Location {
    return world.locations.get(state.location)!;
}

function maxHp(world: World, state: GameState): number {
    const levels = world.rules.levels;
    let result = levels[0]!.maxHealth;
    for (const i of levels) {
        if(state.xp > i.xp) result = i.maxHealth;
    }
    return result;
}


// TU VVV NP (hasFlag("bicieDziadkaPoRyju czy jakos tak") i zwroci true jak znajdzie.)
function hasFlag(id: string, state: GameState): boolean { 
    return state.flags.includes(id);
}

    