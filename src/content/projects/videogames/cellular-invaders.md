---
title: Cellular Invaders
description: A roguelike microcellular experience in which you must quickly escape from dangerous antibodies as you navigate your way through the cellular world.
slug: cellular-invaders

technologies:
- Unity
- C#

priority: 9
year: 2023
status: finished
role: Programmer in a team of four, mainly in charge of the map generation

link: https://danieljimenezmorales.itch.io/cellularinvaders
thumbnail: thumbnails/videogames/cellular-invaders.png
---

## Overview

Cellular Invaders is a roguelike microcellular experience in which you must quickly escape from dangerous antibodies as you navigate your way through the cellular world. Your only goal is to destroy as many cell cores as you can, while dodging enemies and collecting coins to buy powerful upgrades.

As a collaborative project developed by a small team of four, the game combines fast-paced action with procedural level design to create a compact but replayable experience. It was made during the 7DRL Challenge 2023, where the focus was on building a complete game concept under a very tight deadline.

## Features

- Procedural map generation with a drunkard's walk
- Room types with weighted probabilities
- Room layouts picked at random

## Highlights

- Generated the map with a drunkard's walk on a grid: a walker starts at the spawn room and takes random steps up, down, left or right, placing a room on every cell it visits for the first time, until the level has its rooms (a fixed number, or a random one between five and ten).
- Biased the walk towards the centre of the grid to keep the map compact: near the centre every direction is equally likely, but once the walker strays too far, it heads back towards the centre 80% of the time.
- Gave each room a type: the first one is the spawn room and the last one holds elite enemies, while the rest are easy, medium or hard enemy rooms chosen by weighted probabilities, with a chance of a single shop per level.
- Built each room from its place in the grid: its neighbours are stored as flags that open a door on every side with an adjacent room and close the rest with walls, and each room picks one of several layouts at random.
- Tinted each enemy room by its difficulty, redder and darker the harder its enemies, and the elite room in grey.
- Besides the map, programmed the menu flow (pause, tutorial, retry and exit) and gameplay tweaks such as coins and power-ups that drift towards the player.

## Screenshots

<div class="screenshots">

![Top-down view of a room of the cellular world, with the player in the centre](@assets/images/screenshots/videogames/cellular-invaders/screenshot-1.png)
![The player among enemies in one of the rooms](@assets/images/screenshots/videogames/cellular-invaders/screenshot-2.png)
![A fight in a room with a yellow border, with five coins collected](@assets/images/screenshots/videogames/cellular-invaders/screenshot-3.png)
![A room connected to its neighbours through openings in the cell walls](@assets/images/screenshots/videogames/cellular-invaders/screenshot-4.png)

</div>
