# Items and shops

An item's base type is a row of `assets/txtdata/items/itemdat.tsv`: its class, where it is worn, damage or armour, durability, the stats needed to use it, and `minMonsterLevel`, the lowest monster level that can drop it. Magic properties come from the prefixes and suffixes in `item_prefixes.tsv` and `item_suffixes.tsv`, and unique items from `unique_itemdat.tsv`. A live item is an `Item` in `Source/items.h`.

## An item is its seed

Every item is generated from a seed, and the code can regenerate it from three values: its base type, its seed (`_iSeed`) and its creation info (`_iCreateInfo`), which packs the item level with flags saying where it came from, such as a monster, a shop or a pre-generated drop (the `CF_` flags in `Source/items.h`). `SetupAllItems` in `Source/items.cpp` seeds the random generator with `_iSeed`, then rolls the item:

```mermaid
flowchart TD
  S["Seed, base type,<br/>item level"] --> A["GetItemAttrs:<br/>the base type's values"]
  A --> U{"CheckUnique:<br/>a unique?"}
  U -- "yes" --> Q["GetUniqueItem"]
  U -- "no" --> B["GetItemBonus:<br/>prefix, suffix or both"]
  B --> R["Roll durability"]
  Q --> Done["The item"]
  R --> Done
```

1. `GetItemAttrs` fills in the base type's values.
2. For an item that can be magic, `CheckUnique` may make it a unique item. Otherwise `GetItemBonus` may give it a prefix, a suffix or both, chosen from affixes whose level is at most the item level and which fit the item type.
3. Durability is rolled for anything but a unique.

`RecreateItem` replays the same steps. That is how multiplayer sends an item in a few bytes, and how saves store it: what is stored is the recipe, not the result. Any change to the order of random draws in these functions changes every existing item, which is why the item code is changed with great care.

## Shops

`SetupTownStores` in `Source/stores.cpp` restocks the shops each time the player enters the town. The stock level is half the character level in multiplayer, or the deepest level visited in single player; then 2 is added and the result is held between 6 and 16. With that level:

| Shop | Function | Stock |
| --- | --- | --- |
| Griswold's basic items | `SpawnSmith` | 10 to 19 items (24 in Hellfire), worth at most 140 000 gold (200 000 in Hellfire) |
| Griswold's premium items | `SpawnPremium` | 6 items (15 in Hellfire), each at the character level plus a fixed offset for its slot. A bought item is replaced at once, and each new character level shifts the list and rolls new items for the top slots |
| Adria | `SpawnWitch` | 10 to 17 items (24 in Hellfire): always a mana potion, a full mana potion and a Town Portal scroll, then up to three spell books in Hellfire, then potions, scrolls, books and staves. A staff is always magic, and anything else is magic 6 times in 100 |
| Pepin | `SpawnHealer` | 10 to 17 items (19 in Hellfire): always a healing potion and a full healing potion, plus a Resurrect scroll in multiplayer, then other potions and scrolls |
| Wirt | `SpawnBoy` | One magic item at the character level, worth at most 90 000 gold (200 000 in Hellfire). It is replaced when it is bought, or every second character level. In Hellfire he looks harder for an item the hero can use |

The shop windows and their menus are in `Source/stores.cpp`, which keeps the open window in `ActiveStore` (a `TalkID`).
