# Players and combat

The hero is a `Player` (`Source/player.h`), and its actions are a state machine: `_pmode` holds a `PLR_MODE` such as standing, walking, attacking, ranged attacking, blocking, getting hit, casting, dying or changing level. Each tick, `ProcessPlayers` in `Source/player.cpp` advances every player's mode and animation.

## Classes

Each class's numbers live in `assets/txtdata/classes/<class>/attributes.tsv`, read by `Source/tables/playerdat.cpp`: base and maximum strength, magic, dexterity and vitality; the block bonus; the base to-hit for melee, ranged and magic; and the factors behind life and mana. `Player::calculateBaseLife` computes base life as

> `adjLife` + `lvlLife` × level + `chrLife` × base vitality

and base mana the same way from `adjMana`, `lvlMana`, `chrMana` and base magic. A level-1 Warrior has 18 + 2 × 1 + 2 × 25 = 70 life, as in the original.

`classAvailabilityFlags` decides when a class can be chosen: the Warrior in every edition, the Rogue and Sorcerer in the full game, the Monk with Hellfire, and the Bard and Barbarian only when their art is installed or their test setting is on (`selhero.cpp` in `Source/DiabloUI/hero/`). [Classes](../../client/how-the-game-plays/classes.md) in the player guide shows the numbers for each class.

## Levelling up

`NextPlrLevel` adds a character level, 5 stat points (fewer when the hero is close to every maximum), and the class's `lvlLife` and `lvlMana` to maximum life and mana, then refills both. The experience needed for each level comes from `GetNextExperienceThresholdForLevel`.

## A melee hit

`PlrHitMonst` in `Source/player.cpp` decides whether a swing hits and for how much.

```mermaid
flowchart TD
  A["Swing"] --> H{"Roll under the<br/>chance to hit?<br/>5 to 95%"}
  H -- "no" --> M["Miss"]
  H -- "yes" --> D["Roll weapon damage,<br/>add item and character bonuses"]
  D --> C["Critical strike?<br/>Double it"]
  C --> W["Adjust for weapon<br/>against monster class"]
  W --> R["Take it from<br/>the monster's life"]
```

1. **Chance to hit.** The player's to-hit is level + dexterity ÷ 2 + the items' to-hit bonus + the class's `baseMeleeToHit` (`GetMeleeToHit` in `Source/player.h`). The monster's armour class is subtracted, and the result is clamped between 5 and 95 per cent. A petrified monster is always hit.
2. **Damage.** A value is rolled between the player's minimum and maximum weapon damage. The items' percentage bonus and flat bonus are added, then the character's own damage bonus.
3. **Critical strike.** A class with the `CriticalStrike` flag, the Warrior and Barbarian, doubles the damage with a chance in 100 equal to its level.
4. **Weapon against monster class.** Swords do half damage to undead and one and a half times to animals; maces the reverse. Items with the triple-damage-to-demons effect triple damage to demons.
5. Hellfire's extra item effects, such as Devastation and Jester's, apply last.

Life and damage are kept as 26.6 fixed-point numbers (`Fixed26_6`): the code shifts whole values left by 6 bits, so the bottom 6 bits are fractions of a hit point.

Ranged to-hit uses the whole dexterity and the class's `baseRangedToHit` (`GetRangedToHit`), and magic to-hit is magic plus `baseMagicToHit` (`GetMagicToHit`).

## A monster's hit

`MonsterAttackPlayer` in `Source/monster.cpp` is the other direction. The monster's to-hit is its own to-hit, plus 2 × (monster level − player level), plus 30, minus the player's armour class, and never less than 15, or 20, 25 and 30 on levels 14, 15 and 16 (`GetMinHit`). The player's armour class is the items' armour + their bonus + dexterity ÷ 5 (`GetArmor`).

A player who is standing or attacking can block if they hold a shield, or are a Monk with a staff or with at most one one-handed weapon (`_pBlockFlag`, set in `Source/items.cpp`). The chance is dexterity + the class's `blockBonus` + 2 × level (`GetBlockChance`), minus 2 × the monster's level, clamped between 0 and 100.
