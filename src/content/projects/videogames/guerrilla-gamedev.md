---
title: Guerrilla GameDev
description: A Unity first-person shooter that took me to the final of the Guerrilla GameDev Contest, with stealth in grass rendered by a geometry shader.
slug: guerrilla-gamedev

technologies:
- Unity
- C#
- ShaderLab
- HLSL

priority: 7.5
year: 2024
status: finished

thumbnail: thumbnails/videogames/guerrilla-gamedev.png
---

## Overview

Guerrilla GameDev is the game I made for the first edition of the Guerrilla GameDev Contest, a game development competition for students of four Spanish universities. The qualifying round combined a practical test, making a game in Unity, with a written test. I finished 4th out of 47 participants and first in my university, which earned me a place in the final, held at the Guerrilla Game Festival in Madrid in November 2024.

The game is a short first-person shooter built on top of Unity's FPS Microgame. I extended it with two new levels, new objectives, a boss fight and a stealth mechanic: the player can hide from enemies in tall grass, rendered with the grass shader from my [Unity Grass Shader](/projects/unity-grass-shader/) project.

## Features

- Geometry shaders
- Tessellation shaders
- Stealth mechanics
- Objective system
- Level design

## Highlights

- Rendered the tall grass with a custom URP shader that turns the ground mesh into grass blades on the GPU: distance-based tessellation adds density near the camera, a geometry shader builds each blade with a random width, height and bend, and a wind map makes the blades sway. The grass also casts shadows.
- Made the grass part of the gameplay: enemies cannot detect the player while the player stands in it, so they can sneak past them.
- Added a boss objective and objective-driven level logic: doors that open when an objective is completed and lock behind the player at the entrance of the boss arena, and a cage that releases the boss once the previous objective is done.
- Built two levels with their own lighting and post-processing settings, including a lava lake with scrolling textures and particle effects.

## Screenshots

<div class="screenshots">

![Tall grass rendered with the geometry shader, seen from inside](@assets/images/screenshots/videogames/guerrilla-gamedev/screenshot-1.png)
![Lava lake under a red sky](@assets/images/screenshots/videogames/guerrilla-gamedev/screenshot-2.png)
![Fight against the turret boss](@assets/images/screenshots/videogames/guerrilla-gamedev/screenshot-3.png)
![Building under a red sky in the second level](@assets/images/screenshots/videogames/guerrilla-gamedev/screenshot-4.png)
![Gate between wooden fences in the first level](@assets/images/screenshots/videogames/guerrilla-gamedev/screenshot-5.png)

</div>
