---
title: Ghost Projectile
description: "A VR minigame for Google Cardboard made in Unity: turn to face the ghosts flying at you and blow into the microphone to throw fire orbs at them."
slug: ghost-projectile

technologies:
- Unity
- C#
- Google Cardboard

priority: 4
year: 2023
status: finished

# Made for the Virtual Reality and Interaction course of the Master's degree. The code and the APK are not published:
# if they ever are, add the link here.
thumbnail: thumbnails/videogames/ghost-projectile.png
---

## Overview

Ghost Projectile is a small endless VR game for Google Cardboard that I made in Unity for the Virtual Reality and Interaction course of my Master's degree. Ice ghosts fly towards the player from every direction, and the player gets rid of them by looking at them and making a sound: blowing into the phone's microphone throws a fire orb wherever the player is looking.

The game needs nothing but a phone in a Cardboard viewer and some room to turn around: the head aims and the voice shoots, with no controller and no button. With the phone inside the viewer, a light tap on the headset is also loud enough to throw an orb.

The original idea had two kinds of ghosts and orbs, a clap to switch between fire and ice, lives and a score. For the course I put the effort into the gaze and sound interactions and into the look of the game, and left the rest for a future version.

## Features

- Google Cardboard VR on Android
- Aiming with the gaze
- Shooting with the microphone
- Endless ghosts from every direction
- Glowing materials and bloom

## Highlights

- Set up a Unity 2021 project for Android with Google's Cardboard XR Plugin and Unity's XR Plugin Management, so the phone's motion sensors turn the camera with the player's head.
- Turned the microphone into the fire button. The game records the first microphone in a loop through a mixer group muted at −80 dB, so the player never hears themself, and each frame it measures the mean amplitude of the latest 128 samples. When it passes a threshold, the player throws a fire orb, at most one every quarter of a second.
- Used the gaze as the aim: every orb leaves from the camera and flies straight along the direction the player is looking. Fire and ice are an `Element` shared by ghosts and orbs, and an orb only destroys a ghost of the other element. The fire ghosts and ice orbs of the original idea already exist as prefabs, and two keys throw either kind of orb when testing in the editor.
- Spawned the ghosts around the player: every five seconds a ghost appears at a random point 15 metres away and flies straight at the player. Points more than 30 degrees above or below the horizon are discarded, so the ghosts come from all around but the player never has to look at the ceiling or the floor.
- Gave the game a glowing look with the Universal Render Pipeline: HDR emissive materials for the orange fire and the cyan ice, and a bloom post-process that makes ghosts and orbs shine against the dark walls of the room.
- Kept the Unity project tidy: my scripts, materials, prefabs, models and scenes live under one `_Project` folder, the scripts have their own namespace and assembly definition, and the scene is split into managers, environment and player.

## Screenshots

<div class="screenshots">

![The game in the Unity editor: the scene hierarchy with the managers, the room and the ghosts, the scene and game views with the glowing ghosts and orbs, and the lighting settings](@assets/images/screenshots/videogames/ghost-projectile/screenshot-1.png)

</div>
