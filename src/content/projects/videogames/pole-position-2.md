---
title: Pole Position 2
description: An online racing game made in Unity with Mirror, using a server-authoritative model, with a lobby, spectators and live race positions.
slug: pole-position-2

technologies:
- Unity
- Mirror
- C#

priority: 1
year: 2021
status: archived

link: https://github.com/Frollo24/PolePosition2
thumbnail: thumbnails/videogames/pole-position-2.png
---

## Overview

Pole Position 2 is an online racing game made in Unity with the Mirror networking library, for a multiplayer game development assignment in my Videogame Design and Development degree. It is a basic Pole Position clone: players join a server, choose a name and a color, and race each other for a configurable number of laps, while additional players can join as spectators.

## Features

- Client-server multiplayer
- Mirror networking
- Server-side physics
- Lobby and spectators
- Live race positions

## Architecture

The game follows a server-authoritative model. Clients only send their input (acceleration, steering and brake) to the server through Mirror commands. The server simulates the car physics and the race, and the results reach the clients through synchronized variables and remote procedure calls.

- **Network manager:** extends Mirror's `NetworkManager` to handle connections and disconnections, the lobby settings (maximum connections, racers and laps) and a palette of 16 colors, each of which only one player can use at a time.
- **Player setup:** synchronizes each player's name, color, role (racer or spectator) and the race state, with SyncVar hooks that update the name tag and the car color on every client.
- **Race manager:** keeps a synchronized list of the racers and computes the race order on the server every frame.

## Technical Details

Players are ranked by completed laps, then by the last checkpoint they passed, and finally by the arc length of their position projected onto the circuit path. The server sends the resulting order to every client to show on screen. Checkpoints have to be passed in order, which also detects when a player is driving the wrong way.

The game also handles the edge cases of an online race: a race only starts with at least two racers, the last racer left wins if everyone else disconnects, and a car that stays tilted more than 45 degrees for two seconds is put back on its wheels.

## Screenshots

<div class="screenshots">

![Two players in the pit lane waiting for the race to start, with their names over the cars, the race order, the lap counter and the speedometer](@assets/images/screenshots/videogames/pole-position-2/screenshot-1.png)
![Before the race, the host sees the buttons to start the race or stop the server](@assets/images/screenshots/videogames/pole-position-2/screenshot-2.png)
![The blue and red cars on the starting grid, with the race order on screen](@assets/images/screenshots/videogames/pole-position-2/screenshot-3.png)
![The blue car facing the wrong way, with the Wrong Way warning and the red car beside it](@assets/images/screenshots/videogames/pole-position-2/screenshot-4.png)

</div>
