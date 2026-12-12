# Playing multiplayer

Up to four players can play one game. Choose **Multi Player** on the main menu, pick a hero, and then pick a connection. [Multiplayer](../features/multiplayer.md) compares the connections.

## ZeroTier

[ZeroTier](../glossary/zerotier.md) connects players over the internet with no router set-up.

1. One player chooses **Create Game**, or **Create Public Game** to list the game for anyone. They choose a difficulty and, for a private game, a name and an optional password.
2. The others choose **Join Game** and enter that name, or pick the game from **Public Games**.

## Client-Server (TCP)

One player hosts and the others connect to the host's address.

1. The host chooses **Create Game**. Their computer accepts connections on port 6112. To play over the internet, the host forwards that port on their router to their computer.
2. The others choose **Join Game** and enter the host's address: a local address such as `192.168.1.20` on the same network, or the host's public address over the internet.

To use another port, change `Port` in the `[Network]` section of `diablo.ini`. Every player must use the same port.

## Before you play

- All players need the same edition, Diablo or [Hellfire](../glossary/hellfire.md), and the same mods turned on.
- The game creator's difficulty, game speed and settings for Run in Town, Friendly Fire, Full Quests in Multiplayer, and Hellfire's Theo and Cow quests apply to everyone in the game.
- Multiplayer heroes are separate from single-player heroes.
- A player who has only the [shareware](../glossary/shareware.md) game can play with players whose full copies have **Restrict to Shareware** turned on.
