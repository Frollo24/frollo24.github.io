---
title: Blood Arrows
description: "An online co-op action game for 1 to 4 players: pilot flying suits to defend a city from waves of monsters while its civilians evacuate."
slug: blood-arrows

technologies:
- Unity
- Photon
- C#
- ShaderLab

priority: 6
year: 2023
status: finished
role: Gameplay and shader programmer in the Soul Dream Games team of five

link: https://souldream.itch.io/blood-arrows
thumbnail: thumbnails/videogames/blood-arrows.png
---

## Overview

Blood Arrows is an online co-operative action game for 1 to 4 players, developed during my Master's degree by [Soul Dream Games](https://souldreamgames.github.io/), a student team of five. The gods have come to save humanity from an apocalypse, and they recruit humans to pilot the Blood Arrows: flying suits powered by the energy of "skewed souls". Together with up to three friends, you defend a city from waves of monsters from space while its civilians evacuate across the bridge.

A match lasts five rounds of two minutes each, and the difficulty grows with the size of the squad. The game is available for Windows, in English and Spanish.

In the team I was a gameplay and shader programmer, and I wrote most of the movement of the Blood Arrow suit, on the ground and in the air.

## Features

- Online co-op (1–4 players)
- Photon networking
- Flight controls
- Character state machine
- Wave-based combat

## Highlights

- Structured the character controller as a state machine: ground and flight movement are two states behind a common interface, each with its own sub-states (idle, moving, jumping and falling on the ground; levitating, moving and the Lightning Break in the air), and the controller switches between them.
- Programmed the ground movement with physics: running that builds up speed, jumping and a ground check. Once the player runs fast enough, or jumps again in mid-air, the suit takes off, and falling also adds speed.
- Programmed the flight movement, with separate forward, sideways and vertical speeds, smoothed accelerations and a top speed. When the player stops moving forward, the suit hovers for a few seconds and then lands, and crashing into a building also ends the flight.
- Added a boost that raises the top speed for a few seconds and widens the camera's field of view, and the "Lightning Break", a quick sideways dash that turns the camera towards the new direction. Both spend the suit's energy.
- Ported the grass shader of one of the enemies, which builds its blades in a geometry shader, from Unity's built-in render pipeline to URP, moving it to URP's shader library and lighting functions.

## Screenshots

<div class="screenshots">

![Flying over the city at night during the first of five waves, with the HUD and the minimap](@assets/images/screenshots/videogames/blood-arrows/screenshot-1.png)
![How to Play screen: WASD to move, Shift to run, Space to jump, and Space while running or jumping to start flying](@assets/images/screenshots/videogames/blood-arrows/screenshot-2.png)
![Aerial view of the city at night](@assets/images/screenshots/videogames/blood-arrows/screenshot-3.png)

</div>
