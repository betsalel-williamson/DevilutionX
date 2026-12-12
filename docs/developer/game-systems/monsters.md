# Monsters

A monster type is a row of `assets/txtdata/monsters/monstdat.tsv`, and a unique monster, such as the Butcher, a row of `unique_monstdat.tsv` that builds on a type. The columns give the art, the levels the type appears on (`minDunLvl`, `maxDunLvl`), its level, hit points, AI, to-hit, damage, armour class, class (undead, demon or animal), resistances in normal and Hell difficulty, treasure and experience. A live monster is a `Monster` in `Source/monster.h`.

## Which monsters a level gets

`GetLevelMTypes` in `Source/monster.cpp` chooses the level's monster types. The types that quests need come first. Then every type whose level range includes the current level, and which the edition allows (`IsMonsterAvailable`: the shareware game has no `Retail` monsters), goes into a list, and types are drawn from it at random until the level's art budget is spent. The budget is 4000 units of the types' `image` column, a limit the original set to keep the level's art in memory.

`InitMonsters` then places them. It counts the level's open tiles between 16 and 96 on each axis, and places one monster for every 30 of them, half as many again in multiplayer, up to the monster limit. Quest monsters are placed first (`PlaceQuestMonsters`), then the level's unique monsters except in the shareware game (`PlaceUniqueMonsters`), and the rest scatter in packs.

## Each tick

`ProcessMonsters` runs every live monster once a tick:

```mermaid
flowchart TD
  A["Regain some life"] --> B["Multiplayer: reseed<br/>from the monster's aiSeed"]
  B --> C["Sees a player?<br/>Become active"]
  C --> D["Run its AI function:<br/>choose a new mode"]
  D --> E["Carry out the mode:<br/>walk, attack, cast"]
  E --> F["Advance the animation"]
```

1. A wounded monster regains life: its level ÷ 2 in 64ths of a hit point (its level, for a level-1 monster).
2. In multiplayer, the random generator is reseeded from the monster's own `aiSeed`, so every client makes the same decision for it.
3. A monster that sees a player becomes active, and stays active for 255 ticks after it loses sight of them.
4. The monster's AI function runs: `AiProc[monster.ai]`, a table of functions such as `ZombieAi`, `SkeletonAi`, `FallenAi`, `AiRanged` and `ButcherAi`. Each one looks at the monster's goal and its enemy, and sets a new mode.
5. `UpdateModeStance` carries out the mode: standing, walking, melee or ranged attack, special attack, getting hit, dying, fading in or out, charging, healing, talking or being petrified (`MonsterMode` in `Source/monster.h`).

## Difficulty

Nightmare and Hell change monsters when they are placed (`InitMonster` and `PrepareUniqueMonst` in `Source/monster.cpp`, and the `level` and `exp` methods in `Source/monster.h`):

| | Nightmare | Hell |
| --- | --- | --- |
| Level | +15 | +30 |
| Hit points | × 3, + 100 | × 4, + 200 |
| Damage | × 2, after adding 2 | × 4, + 6 |
| Armour class | +50 | +80 |
| To-hit | +85 | +120 |
| Experience | × 2, after adding 1000 | × 4, after adding 1000 |
| Resistances | Normal | The `resistanceHell` column |

In a single-player Hellfire game the hit points added are halved: 50 in Nightmare and 100 in Hell. A unique monster's level is twice its own `mlevel` (or its type's level + 5), and it gives twice the experience.

## Drops

When a monster dies, `SpawnItem` in `Source/items.cpp` decides its drop. A monster whose `treasure` names a fixed unique item, such as the Butcher's cleaver, drops that item in single player. A unique monster always drops an item, never gold or a potion: a weapon, armour, jewellery or a spell book (`RndUItem`), and a magic one becomes a unique item 16 times in 100 where an ordinary monster's does 2 times in 100, when a unique of that base exists (`CheckUnique`). An ordinary monster drops nothing 59 times in 100. Otherwise it drops gold 74 times in 100, or an item whose `minMonsterLevel` is at most the monster's level. [Items and shops](items-and-shops.md) says how the item is then rolled.
