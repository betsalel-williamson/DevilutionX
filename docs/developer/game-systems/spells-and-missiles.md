# Spells and missiles

Anything that flies, burns or lingers is a *missile*: an arrow, a fireball, a wall of fire, a town portal, even a spell's visual effect. A spell is a recipe that creates missiles. The two tables are `assets/txtdata/spells/spelldat.tsv` and `assets/txtdata/missiles/misdat.tsv`, read by `Source/tables/spelldat.cpp` and `Source/tables/misdat.cpp`.

## Casting a spell

`CastSpell` in `Source/spells.cpp` adds one missile for each entry in the spell's `missiles` column, through `AddMissile`. Charged Bolt adds extra bolts as its level rises. If any missile fizzles, for example because the target is out of reach, the spell costs nothing; otherwise `ConsumeSpell` takes the mana, scroll or staff charge.

```mermaid
flowchart TD
  C["CastSpell"] --> A["AddMissile for each<br/>of the spell's missiles"]
  A --> F["addFn: set up speed,<br/>range and damage"]
  F --> P["processFn every tick:<br/>move and check hits"]
  P --> H["MonsterMHit:<br/>hit, resist or miss"]
  A -- "none fizzled" --> M["ConsumeSpell:<br/>pay mana, scroll or charge"]
```

A spell's level is the level the hero has learned from books plus any bonus from items (`GetSpellLevel` in `Source/player.h`). Its mana cost (`GetManaAmount`) is the `manaCost` column minus `manaMultiplier` for each level after the first, then multiplied by the class's `manaCost` factor, and never less than `minMana`. A few spells have their own rules: Firebolt's reduction is halved, Healing and Heal Other cost more as the character levels up, and a cost of 255 means all of the hero's base mana.

## A missile's life

A missile type in `misdat.tsv` names two functions:

- `addFn`, called once by `AddMissile` in `Source/missiles.cpp`, sets the missile up: its speed, range, damage and light. It can fizzle the missile.
- `processFn`, called every tick by `ProcessMissiles`, moves it, checks what it hits and decides when it ends.

The `flags` column says what kind of damage the missile does (physical, fire, lightning, magic or acid) and whether it is an arrow, and `movementDistribution` says whether it can be blocked or passes through what it hits. To add a spell that behaves like an existing one, a [mod](../../glossary/mod.md) can add rows to both tables that reuse existing functions; a new behaviour needs a new `addFn` or `processFn` in the code.

## Hitting a monster

`MonsterMHit` in `Source/missiles.cpp` decides whether a player's missile hits a monster. An arrow's chance is the ranged to-hit minus the monster's armour class and half the square of the distance. A spell's is the magic to-hit minus twice the monster's level and the distance. Either is clamped between 5 and 95 per cent. A monster immune to the damage type is never hurt, and a resistant one takes a quarter of the damage. An arrow's damage also gets the items' bonuses, and the character's damage bonus: all of it for a Rogue, half for every other class.
