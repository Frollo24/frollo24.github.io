---
title: Pygame Platformer
description: "A pixel-art platformer in Python and Pygame, with its own level editor, that I used to teach a student programming: OOP, the game loop and Python's quirks."
slug: pygame-platformer

technologies:
- Python
- Pygame

priority: 3
year: 2024
status: inactive

# The code is not published: if it ever is, add its link here.
thumbnail: thumbnails/videogames/pygame-platformer.png
---

## Overview

Pygame Platformer is a pixel-art platformer that I made in 2024 with Python and Pygame while teaching a student to program online. I programmed almost all of the game, and I used its code throughout the lessons to teach Python and common programming patterns.

The player runs and jumps across levels built from blocks, collects coins, dodges slimes and skeletons, and raises a flag at the end of each level to move on to the next one. The levels are drawn in a level editor that I wrote alongside the game, which saves them as JSON files that the game loads.

The plan was four worlds, a grassy sky, a cave, an amethyst geode and a volcano, followed by a final castle guarded by a dragon, and the editor already has a palette of blocks for each world. For now the game has one long level in the sky and a few short test levels, and the project is paused.

## Features

- Level editor
- Levels saved as JSON
- Tile collisions and gravity
- Camera that follows the player
- Split screen with several cameras
- Sprite animations

## Highlights

- Organised the game around a base `GameObject` class, with methods to handle the input, update, draw and react to collisions. The player, the coins, the goal flag and the enemies inherit from it, and slimes and skeletons share an `Enemy` class, each with its own colour variants: slimes walk until they hit a wall and turn back, and skeletons follow the player along the level.
- Wrote the physics as a component: every object that needs it gets a `PhysicsEntity` that applies gravity, caps the falling speed and moves the object one axis at a time, testing it only against the blocks around it instead of the whole map. It records which sides collided, so the player can jump again after landing, and it tells objects when they touch each other: coins are picked up, enemies hurt the player and the flag ends the level.
- Programmed the player: moving with WASD, running with Ctrl, jumping, three hearts and two seconds of invincibility after each hit. Debug keys take away or give back hearts, and turn on a god mode that switches off gravity to fly over the level.
- Wrote a camera that draws the scene on its own surface, scales it by its zoom, follows an object and stays inside the limits of the level. A level can have several cameras, each in its own part of the window, which splits the screen: the image at the top shows a close view of the player beside a wide view of the level.
- Stored each level as a sparse dictionary from grid positions to blocks, so a level keeps only the blocks it has and the game draws only those inside each camera's view. The level files also hold the background, the player's start, the coins and the enemies; reaching the flag plays its animation and loads the next level, carrying over the player's hearts and coins.
- Built the level editor as a separate program. The left mouse button paints blocks and the right one erases them, the wheel picks the block, Shift and the wheel zoom, and the keyboard moves the camera. A see-through copy of the block follows the cursor, and text boxes set the level's name, its background and the player's start, which the editor marks on the map. The Save and Load buttons write and read the same JSON files as the game, and an icon shows whether there are unsaved changes.
- Added a sky background with clouds that drift at different speeds and wrap around the screen, a cave background, frame-based sprite animations (the spinning coins and the rising flag) and an interface with the hearts and a coin counter in a pixel font.

## What I taught with it

- **Object-oriented programming**, using the game's own code as the example.
- **The game loop**: how a game reads the input, updates its state and draws a new frame, over and over.
- **Python's quirks**: the less obvious behaviours of the language, which are easy to trip over when learning it.

## Screenshots

<div class="screenshots">

![The level editor: trees, wooden stairs and grassy islands over a sky with clouds, with the Save and Load buttons and the name of the level at the top left](@assets/images/screenshots/videogames/pygame-platformer/screenshot-1.png)
![Another part of the same level in the editor, with layers of grass, stone and bedrock under wooden stairs](@assets/images/screenshots/videogames/pygame-platformer/screenshot-2.png)

</div>
