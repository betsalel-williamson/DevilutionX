# Multiplayer

Up to four players can play one game. DevilutionX replaces the original's Battle.net and modem play with connections that work today.

| Connection | What each player needs | Notes |
| --- | --- | --- |
| [ZeroTier](../glossary/zerotier.md) | An internet connection | Players join a game by its name, with no router set-up. Games can be private or listed for anyone to join |
| Client-Server (TCP) | A network that reaches the host | The host's computer accepts connections on port 6112 by default. Players outside the host's network need that port forwarded to the host |
| Offline | Nothing | A multiplayer game for one player, with multiplayer's rules |

A build can leave out ZeroTier, TCP or all networking. Console and handheld ports often have only some of the connections, and their platform pages say which.

## Rules in multiplayer

- Every player in a game must play the same edition and the same mods. Mods must be archives: loose files that override scripts or data tables keep a release build out of multiplayer.
- The player who creates a game sets its rules for everyone: the difficulty, the game speed, and the settings for Run in Town, Friendly Fire, Full Quests in Multiplayer and [Hellfire](../glossary/hellfire.md)'s two hidden quests.
- Multiplayer heroes are saved separately from single-player heroes.
- Network packets are encrypted when the build includes packet encryption, which is on by default.

[Playing multiplayer](../client/multiplayer.md) says how to host and join a game.
