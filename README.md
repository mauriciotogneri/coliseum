# Coliseum

A multiplayer dice game played in the browser. Players take turns throwing physically simulated dice into a shared bowl, and the last player still holding dice wins.

Play it at [coliseum-game.web.app](https://coliseum-game.web.app).

## How to play

- Everyone starts with six dice, or ten in a match played in groups of three. Run out of dice and you are out.
- On your turn, throw a die into the bowl. If the bowl is empty, you must throw all your dice. Once you have thrown, you can throw again or pass.
- When all dice stop:
  1. Every six is removed from the game.
  2. Every group of dice of the same value goes back to the thrower.
  3. Anything else stays in the bowl.
- Optional **flush**: a bowl holding exactly one each of 1–5 goes back to the thrower in full.

## Features

- 2–6 players per match, groups of two or three, flush on or off
- Join by code, or pick a match from the lobby's list of open matches
- Play against bots
- Sixteen die skins, eight paints and eight materials
- Emotes, music and sound effects
- No game server: each player's browser simulates its own throws and syncs the result through Firestore