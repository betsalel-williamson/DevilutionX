# Classes

Diablo has three classes: the Warrior, the Rogue and the Sorcerer. The shareware game has only the Warrior. [Hellfire](../../glossary/hellfire.md) adds the Monk, and two classes its makers left unfinished, the Bard and the Barbarian, which appear only when their art is installed or when **Test Bard** or **Test Barbarian** is turned on in the [game settings](../settings/game.md).

## Starting stats and limits

| Class | Strength | Magic | Dexterity | Vitality | Life | Mana |
| --- | --- | --- | --- | --- | --- | --- |
| Warrior | 30 (max 250) | 10 (max 50) | 20 (max 60) | 25 (max 100) | 70 | 10 |
| Rogue | 20 (max 55) | 15 (max 70) | 30 (max 250) | 20 (max 80) | 45 | 22 |
| Sorcerer | 15 (max 45) | 35 (max 250) | 15 (max 85) | 20 (max 80) | 30 | 70 |
| Monk | 25 (max 150) | 15 (max 80) | 25 (max 150) | 20 (max 80) | 45 | 22 |
| Bard | 20 (max 120) | 20 (max 120) | 25 (max 120) | 20 (max 100) | 45 | 35 |
| Barbarian | 40 (max 255) | 0 (max 0) | 20 (max 55) | 25 (max 150) | 70 | 0 |

Life and mana are at level 1. Each level adds 5 stat points to spend and refills life and mana. Life grows by 2 a level (1 for the Sorcerer), and by 2 for each point of vitality for the Warrior and Barbarian, 1 for the others. Mana grows by 2 a level (1 for the Warrior, none for the Barbarian), and by 2 for each point of magic for the Sorcerer, 1.5 for the Bard and 1 for the others.

## What each class is good at

- **Warrior.** The best fighter up close: it hits more often in melee than any other class, and has a chance equal to its level, out of 100, to do double damage. Its damage bonus is its level × strength ÷ 100.
- **Rogue.** The best archer: it hits more often with a bow, and its damage bonus, level × (strength + dexterity) ÷ 200, counts in full on arrows, where the other classes get half. Trapped doors and chests show as trapped when it points at them.
- **Sorcerer.** The best caster: its spells hit more often, it has the most mana, and it can raise its magic the highest. It has the least life and blocks worst.
- **Monk** (Hellfire). Fights best with a staff or bare hands, which double its damage bonus, and can block with a staff or with at most one one-handed weapon, as well as with a shield.
- **Bard** (Hellfire, unfinished). Can wield a weapon in each hand, and fights best with swords. Its spells cost three quarters of the usual mana.
- **Barbarian** (Hellfire, unfinished). Like the Warrior, can do double damage, and fights best with axes and maces. It gains a point of armour for every 4 levels and a point of each resistance for every level. A shield gives it only half its armour, and it has no magic.

## Where the numbers come from

Each class's numbers are in `assets/txtdata/classes/<class>/attributes.tsv`, and [Players and combat](../../developer/game-systems/players-and-combat.md) in the contributor guide shows how the game uses them. A [mod](../../glossary/mod.md) can change them; the [modder guide](../../modding/index.md) says how.
