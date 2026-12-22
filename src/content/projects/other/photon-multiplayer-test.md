---
title: Photon Multiplayer Test
description: "Photon's PUN Basics Tutorial in Unity, which I followed at Kabel to learn online multiplayer for mixed reality apps: rooms of up to four players who fight with laser beams."
slug: photon-multiplayer-test

technologies:
- Unity
- C#
- Photon PUN 2

priority: 0
year: 2022
status: archived

thumbnail: thumbnails/other/photon-multiplayer-test.png
---

## Overview

During my internship as an XR development intern at Kabel, an Avanade company, in 2022, I followed Photon's PUN Basics Tutorial to learn how to network a Unity app with Photon Unity Networking (PUN 2), so that I could later bring multiplayer to mixed reality projects.

The result is a small online game: each player types a name and joins a room of up to four players, where everyone controls a robot that shoots laser beams from its eyes and loses health when another player's beams hit it.

## What I learned

- Connecting to Photon's cloud and matchmaking: the game joins a random room or, if none is free, creates a new one.
- Letting the master client, the player who owns the room, load the arena for the current number of players, which grows as players join and shrinks as they leave, with every client loading the same scene.
- Spawning each player's robot over the network and synchronising its movement, animations, firing and health, so every player sees the same game.
- Building the local side of a networked player: a camera that follows only your own robot, and a name and a health bar that float above every robot.
