---
title: Custom Linux Compositor
description: A Miriway-inspired desktop compositor for Linux, built in C++20 with Mir and MirAL for a technical assessment at Canonical.
slug: linux-compositor

technologies:
- C++
- CMake
- Mir
- Wayland
- X11
- Linux

priority: 3
year: 2025
status: finished

# The code is part of a technical assessment for Canonical and can't be published
privateCode: technical interview
thumbnail: thumbnails/other/linux-compositor.png
---

## Overview

In 2025 I took a technical assessment at Canonical, for which I developed a desktop compositor for Linux inspired by Miriway, a Wayland compositor built on Mir. I wrote it in C++20 with CMake, on top of Mir, Canonical's library for building Wayland compositors, and MirAL, the abstraction layer that Mir offers for writing the window management of a compositor.

I built it in stages, from the simplest possible compositor to a kiosk compositor and finally the desktop one, and tested each stage in an Ubuntu 24.04 virtual machine with apps such as Firefox, IntelliJ IDEA, kgx and xterm, plus two OpenGL test apps of my own.

## Features

- Wayland compositor that also runs X11 apps
- Custom window management policy
- Keyboard shortcuts
- Window docking with the mouse and the keyboard
- Wallpaper and status bar (swaybg and waybar)

## Highlights

- Studied Mir's codebase and coding style first, and then followed Canonical's tutorial to build the simplest possible compositor (MirAL's runner with its minimal window manager), with Bash scripts to build and launch it quickly.
- Built a kiosk compositor with its own window management policy, which ignores move and resize requests because kiosk windows are always fullscreen. It supports X11 apps, and has shortcuts to open a Wayland terminal (kgx) or an X11 one (xterm) and to quit.
- Wrote two small X11 test apps to check that the compositor shows OpenGL windows: one creates an OpenGL ES context with EGL and clears the screen to red, and the other an OpenGL context with GLX and clears it to blue.
- Turned the kiosk compositor into a desktop one, taking the first commits of Miriway as reference: a window management policy derived from MirAL's minimal window manager, so windows no longer open fullscreen and can be moved with the mouse.
- Handled the keyboard shortcuts in a separate class, hooked into MirAL as an event filter, as Miriway does: open a terminal, dock the active window to the left or right half of the screen (resizing it if it is already docked), toggle between maximized and restored, and quit, only when no windows are left or with Shift held down.
- Docked windows by dragging them to the edges of the screen: the left or right edge docks them to that half, and the top edge maximizes them. Since MirAL handles mouse events without the lock that the keyboard handling runs under, I wrote the docking and maximizing methods in two versions, for use inside and outside the lock.
- Launched swaybg and waybar from the compositor, as Miriway does, so it starts with an Ubuntu wallpaper and a status bar.

## Screenshots

<div class="screenshots">

![Firefox and a terminal side by side in the compositor, over the Ubuntu wallpaper](@assets/images/screenshots/other/linux-compositor/linux-compositor.png)
![An OpenGL test window running through GLX in the compositor, next to the terminal that launched it](@assets/images/screenshots/other/linux-compositor/screenshot-1.png)
![A terminal showing the system information with neofetch, under the status bar](@assets/images/screenshots/other/linux-compositor/screenshot-2.png)
![The status bar (waybar) at the top of the screen, with volume, network, CPU, memory and clock indicators](@assets/images/screenshots/other/linux-compositor/screenshot-3.png)

</div>
