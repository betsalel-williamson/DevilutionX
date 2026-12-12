# Multiplayer networking

Multiplayer keeps every player's copy of the game in step by exchanging each player's actions, not the whole game state. The code is in three layers.

```mermaid
flowchart TD
  G["Game protocol<br/>multi.cpp, msg.cpp, nthread.cpp"] --> S["Storm replacement<br/>storm/storm_net.cpp"]
  S --> N["Transports<br/>dvlnet/"]
  N --> T1["TCP<br/>client and server"]
  N --> T2["ZeroTier<br/>peer to peer"]
  N --> T3["Loopback<br/>offline"]
```

## Transports: Source/dvlnet/

`abstract_net::MakeNet` in `abstract_net.cpp` picks a transport for the connection the player chose:

| Connection | Class | Notes |
| --- | --- | --- |
| Client-Server (TCP) | `tcp_client`, with `tcp_server` on the host | Built on ASIO. Listens on the `Port` setting, 6112 by default, and the `Bind Address` |
| [ZeroTier](../../glossary/zerotier.md) | `base_protocol<protocol_zt>` | Peer-to-peer over a ZeroTier network, through libzt |
| Offline | `loopback` | No network. Builds with `NONET` always use it |

`base` holds what TCP and ZeroTier share: the players' slots, game info and the packet queue. Packets (`packet.h`) are typed, such as `PT_MESSAGE`, `PT_TURN`, `PT_JOIN_REQUEST` and `PT_INFO_REQUEST`, and are encrypted with libsodium when the build has `PACKET_ENCRYPTION`, which is on unless networking is off.

## Storm replacement: Source/storm/

`storm_net.cpp` gives the original game's calls, such as `SNetInitializeProvider` and `SNetReceiveMessage`, the shape they had in Blizzard's Storm library, on top of dvlnet.

## The game protocol: multi.cpp, msg.cpp, nthread.cpp

- **Turns.** `nthread.cpp` sends each player's turn on every game tick, and a tick runs only when every player's turn for it has arrived. That keeps all copies on the same tick.
- **Commands.** `msg.cpp` defines the commands a player sends, such as walking, attacking or picking up an item (`_cmd_id`), and applies the ones it receives.
- **Level deltas.** Each player only simulates the level they are on. `msg.cpp` keeps a delta for every level, recording what changed on it, such as killed monsters, opened objects and dropped items, and sends it to players who arrive.
- **Validation.** Data from other players is checked before use, by the `validation.cpp` files in `items/`, `monsters/`, `players/`, `portals/` and `quests/`.
- **Game settings.** `GameData` in `game_mode.hpp` carries what the game's creator chose and every player must share: the edition, version, difficulty, tick rate, the rules settings and the dungeon seeds.
