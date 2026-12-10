import { readFileSync } from "node:fs";
import type { Dialogue, Encounter, Enemy, Guard, Level, Item, Location, Npc, Quest, Requirement, World } from "./types.ts";
import { isArgumentsObject } from "node:util/types";
import type { EventEmitterEventMap } from "node:events";
type Raw = Record<string, unknown>

class Reader {
    errors: string[] = []

    obj(v: unknown, at: string): Raw {
        if(typeof v === "object" && v !== null && !Array.isArray(v))
            return v as Raw
        this.errors.push(`${at}: expected object`)
        return {}
    }

    str(v: unknown, at: string): string {
        if(typeof v === "string")
            return v
        this.errors.push(`${at}: expected string`)
        return ""
    }

    num(v: unknown, at: string): number {
        if(typeof v === "number" && Number.isFinite(v))
            return v
        this.errors.push(`${at}: expected number`)
        return 0
    }

    arr(v: unknown, at: string): unknown[] {
        if(Array.isArray(v))
            return v
        this.errors.push(`${at}: expected array`)
        return []
    }

    strs(v: unknown, at: string): string[] {
        return this.arr(v, at).map((x, i) => this.str(x, `${at}[${i}]`));
    }

    optStr(v: unknown, at: string): string | null {
        if (v === undefined || v === null) return null;
        return this.str(v, at);
    }

    optStrs(v: unknown, at: string): string[] {
        if (v === undefined) return [];
        return this.strs(v, at);
    }
}

// napis z JSON do obiektu
export function parseRequirements(s: string): Requirement {
     if(s.startsWith("hasItem:"))
        return { type: "hasItem", id: s.slice("hasItem".length) }
    if(s.startsWith("isEquipped"))
        return { type: "equipped", id: s.slice("isEquipped".length) }
    return { type: "flag", id: s }
}

// punkty wejscia
export function loadWorld(path: string): World {
    const text = readFileSync(path, "utf8")
    return parseWorld(JSON.parse(text))
}

export function parseWorld(raw: unknown): World {
    const r = new Reader()

    // root i zasady giereczki
    const g = r.obj(r.obj(raw, "root").game, "game")
    const rules = r.obj(g.rules, "rules")
    const leveling = r.obj(rules.leveling, "rules.leveling")
    const player = r.obj(g.player, "player")

    // poziomy postaci
    const levels: Level[] = r.arr(leveling.levels, "levels").map((v, i) => {
        const o = r.obj(v, `levels[${i}]`)
        return  {
            level: r.num(o.level, `levels[${i}].level`),
            xp: r.num(o.xp, `levels[${i}].xp`),
            maxHealth: r.num(o.maxHealth, `levels[${i}].maxHealth`),
            attack: r.num(o.attack, `levels[${i}].attack`)
        }
    })

    // flagi
    const flags = new Set(
        r.arr(g.flags, "flags").map((v, i) => {
            r.str(r.obj(v, `flags[${i}]`).id, `flags[${i}].id`)
        })
    )

    // lokacje 
    const locations = new Map<string, Location>()
    r.arr(g.locations, "locations").forEach((v, i) => {
        const o = r.obj(v, `locations[${i}]`)
        const id = r.str(o.id, `locations[${i}].id`)
        const at = `location ${i}`

        let encounter: Encounter | null = null
        if(o.encounter !== undefined) {
            const e = r.obj(o.encounter, `${at}.encounter`)
            encounter = {
                enemy: r.str(e.enemy, `${at}.encounter.enemy`),
                from: r.optStr(e.from, `${at}.encounter.from`),
                flag: r.str(e.flag, `${at}.encounter.flag`),
                endsGame: e.endsGame === true
            }
        }

        let guard: Guard | null = null
        if(o.guard !== undefined) {
            const gd = r.obj(o.guard, `${at}.guard`)
            if(gd.skippedBy !== "stealth")
                r.errors.push(`${at}.guard.skippedBy: only "stealth" supported`)
            guard = {
                enemy: r.str(gd.enemy, `${at}.guard.enemy`),
                count: r.num(gd.count, `${at}.guard.count`),
                skippedBy: "stealth",
                flag: r.str(gd.flag, `${at}.guard.flag`)
            }
        }

        if(locations.has(id))   r.errors.push(`${at}: duplicate id`)

        locations.set(id, {
            id, 
            name: r.str(o.name, `${at}.name`),
            description: r.str(o.description, `${at}.description`),
            requires: r.optStr(o.requires, `${at}.requires`),
            exits: r.strs(o.exits, `${at}.exits`),
            npcs: r.strs(o.npcs, `${at}.npcs`),
            items: r.strs(o.items, `${at}.items`),
            encounter,
            guard
        })
    })

    // npc-ty i dialogi. If-y z JSON sa tutaj w Requirements type
    const npcs = new Map<string, Npc>()
    r.arr(g.npcs, "npcs").forEach((v, i) => {
        const o = r.obj(v, `npcs[${i}]`)
        const id = r.str(o.id, `npcs[${i}].id`)

        const dialogues: Dialogue[] = r.arr(o.dialogues, `npc ${id}.dialogues`).map((dv, j) => {
            const at = `npc ${id}.dialogues[${j}]`
            const d = r.obj(dv, at)
            return {
                requirements: r.optStrs(d.if, `${at}.if`).map(parseRequirements),
                say: r.str(d.say, `${at}.say`),
                set: r.optStrs(d.set, `${at}.set`),
                give: r.optStr(d.give, `${at}.give`),
                take: r.optStr(d.take, `${at}.take`)
            }
        })

        if(npcs.has(id)) r.errors.push(`npc ${id}: duplicate id`)

        npcs.set(id, { id, name: r.str(o.name, `npc ${id}.name`), dialogues })
    })

    // przedmioty -> zaleznie od typu przedmiotu beda inne pola
    const items = new Map<string, Item>()
    r.arr(g.items, "items").forEach((v, i) => {
        const o = r.obj(v, `items[${i}]`)
        const id = r.str(o.id, `items[${i}].id`)
        const name = r.str(o.name, `item ${i}.name`)

        if(items.has(id)) r.errors.push(`item ${id}: duplicate id`)
        
        switch(o.type) {
            case "weapon":
                items.set(id, {
                    id,
                    name, 
                    type: "weapon",
                    attackBonus: r.num(o.attackBonus, `item ${id}.attackBonus`)
                })
                break
            case "heal":
                items.set(id, {
                    id, 
                    name, 
                    type: "heal",
                    heal: r.num(o.heal, `item ${id}.heal`)
                })
                break
            case "junk":
            case "quest":
                items.set(id, { id, name, type: o.type })
                break
            default:
                r.errors.push(`item ${id}.type: unknown "${String(o.type)}"`)
        }
    })

    // wrogowie
    const enemies = new Map<string, Enemy>()
    r.arr(g.enemies, "enemies").forEach((v, i) => {
        const o = r.obj(v, `enemies[${i}]`)
        const id = r.str(o.id, `enemies[${i}].id`)
        const at = `enemy ${id}`
        const stats = r.obj(o.stats, `${at}.stats`)

        let standoff: Enemy["standoff"] = null
        if(o.standoff !== undefined) {
            const so = r.obj(o.standoff, `${at}.standoff`)
            standoff = {
                requirement: parseRequirements(r.str(so.if, `${at}.standoff.if`)),
                text: r.str(so.text, `${at}.standoff.text`),
                set: r.optStrs(so.set, `${at}.standoff.set`),
                xp: r.num(so.xp, `${at}.standoff.xp`)
            }
        }

        if(enemies.has(id)) r.errors.push(`${at}: duplicate id`)
        enemies.set(id, {
            id, 
            name: r.str(o.name, `${at}.name`),
            health: r.num(stats.health, `${at}.health`),
            attack: r.num(stats.attack, `${at}.attack`),
            xp: r.num(o.xp, `${at}.xp`),
            intro: r.optStr(o.intro, `${at}.intro`),
            standoff
        })
    })

    // questy 
}