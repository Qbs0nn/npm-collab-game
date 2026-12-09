import { readFileSync } from "node:fs";
import type { Dialogue, Encounter, Enemy, Guard, Level, Item, Location, Npc, Quest, Requirement, World } from "./types.ts";
import { isArgumentsObject } from "node:util/types";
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

// export function parseRequirements(s: string): Requirement {
//     if(s.startsWith("hasItem:"))
// }