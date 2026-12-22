---
title: College and Deans
description: A roguelike game with an academic setting in which you have to face enemies and find a way to the next level before you run out of time.
slug: college-and-deans

technologies:
- Unity
- C#

priority: 2
year: 2021
status: inactive
role: Lead programmer in a team of seven

link: https://special-kode.itch.io/college-and-deans
thumbnail: thumbnails/videogames/college-and-deans.png
---

## Overview

<div class="art art-right pixel-art" style="--art-width: 174px">

![College and Deans logo: the title on a scroll, with an open book, a medal and two flasks](@assets/images/misc/videogames/college-and-deans/college-and-deans-logo.png)

</div>

<div class="art art-left pixel-art" style="--art-width: 120px">

![The player character, a student, shooting a gun](@assets/images/misc/videogames/college-and-deans/character-shooting.png)

</div>

College and Deans is a roguelike with an academic setting, made in Unity in about two months by Special Kode, a student team of seven: three designers and four programmers. A run goes through five floors generated at random, each one a set of rooms full of enemies: you have to explore them, find power-ups and reach the stairs to the next floor, until the last floor, where the boss waits. Time works as your health, as every hit takes seconds away, so fights are not always worth it.

The game runs in the browser and on mobile devices. On the web, you move with WASD, dash by clicking and dragging, and attack by double-clicking an enemy; on a touchscreen, the same actions use taps and swipes.

I was the team's lead programmer, and my main task was the generation of every level of the game.

## Features

- Procedural level generation
- Minimap
- Power-ups and weapon modifiers
- Time-based health
- Mouse and touch controls

## Highlights

- Wrote the level generator: a random walk over a grid of room slots lays out the rooms of each floor. The first room is the spawn and the last one holds the stairs, or the boss on the final floor, while the rest are combat rooms with, at most, one café and one loot room placed at random.
- Assembled every room from hand-made prefabs: the generator checks which neighbours a room has, and loads a variant with exactly those doors from one of eight room sets. Each room then builds its own 2D navigation mesh at runtime, so enemies can find their way around its obstacles.
- Programmed the flow inside a floor: the camera moves from room to room, doors lock when the player enters a combat room for the first time, enemies spawn in groups at the room's spawn points, and the doors open again once all of them are defeated.
- Made a minimap that reveals visited rooms and hints at the adjacent ones, with a colour and an icon for each type of room. One of the power-ups reveals the whole floor.
- Connected the floors: the stairs stop the timer and lead to the next floor through an interlude scene, and the player keeps their power-ups and weapon modifiers from one floor to the next.
- Built the item system: power-ups defined as data that can raise several stats at once (speed, damage, time, resistance and more), weapon modifiers, the loot and café rooms where they appear, and the UI that shows the picked-up items and the player's stats.
- As lead programmer, I also organised the structure of the scripts and merged the work of the team into the main branch.

## Screenshots

<div class="screenshots">

![A combat room with its doors unlocked as the player has beaten all the enemies](@assets/images/screenshots/videogames/college-and-deans/screenshot-1.png)
![The player exploring a room, with the time bar, the stats of the power-ups, the inventory and the minimap](@assets/images/screenshots/videogames/college-and-deans/screenshot-2.png)
![A cross-shaped combat room, locked on all four sides, with several kinds of enemies](@assets/images/screenshots/videogames/college-and-deans/screenshot-3.png)
![The boss of the last floor, in the room that the minimap marks with a warning sign](@assets/images/screenshots/videogames/college-and-deans/screenshot-4.png)

</div>
