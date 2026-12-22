---
title: HoloLens 2 Material Editor
description: "A small HoloLens 2 app that I built at Kabel with Unity and MRTK, to edit the material of a 3D model live from a hand menu."
slug: hololens-material-editor

technologies:
- Unity
- C#
- Mixed Reality Toolkit
- HoloLens 2
- OpenXR

priority: 1
year: 2022
status: finished

thumbnail: thumbnails/other/hololens-material-editor.png
privateCode: property of Kabel
---

## Overview

During my internship as an XR development intern at Kabel, an Avanade company, in 2022, I built this small app to learn how to develop for Microsoft HoloLens 2 with Unity and the Mixed Reality Toolkit (MRTK). It places a 3D model in front of the user, who edits its material live from a menu on their hand. The user can also grab the model with their hands and choose another one from a second floating menu.

The app runs on the headset through OpenXR, with Microsoft's Mixed Reality OpenXR Plugin, and every interaction is made with the hands, the gaze or the voice, as HoloLens 2 has no controllers.

## Features

- HoloLens 2 app made with Unity and MRTK
- Sliders for the colour, transparency, metallic and glossiness of the material
- A hand menu that appears when the user raises their palm
- Grabbing, moving, turning and resizing the model with the hands
- A menu that follows the user to switch between models

## Highlights

- Set up a Unity 2020 project for HoloLens 2 with MRTK 2.8 and OpenXR, through Microsoft's Mixed Reality OpenXR Plugin, and built it for the headset's ARM64 processor.
- Made the models graspable with MRTK's object manipulation: the user can take the model with one or both hands, up close or from a distance with the hand ray, and move it, turn it and resize it.
- Built a hand menu from MRTK's hand menu example: it appears next to the hand when the user raises their palm and stays where it is when the hand drops. Six sliders change the red, green, blue and alpha of the model's colour and the metallic and glossiness of its material, live.
- Added a second menu that follows the user around and can be pinned in place, with buttons to switch between a cube, a sphere and a capsule. The new model keeps the position, rotation, size and material of the previous one, so the user never loses their changes.
- Kept the logic in three small components: a collection of the available models, a displayer that swaps them, and a material selector that receives the slider events. A test component drives the same material from Unity's Inspector, so the material changes can be checked in the editor without the headset.

## Screenshots

<div class="screenshots">

![A red metallic sphere under the Material Settings menu, with sliders for its colour, transparency, metallic and glossiness, and the menu to choose the model](@assets/images/screenshots/other/hololens-material-editor/screenshot-1.png)
![A glossy green capsule, with the menu that offers a cube, a sphere and a capsule](@assets/images/screenshots/other/hololens-material-editor/screenshot-2.png)
![A matte blue cube, with both menus seen from the side](@assets/images/screenshots/other/hololens-material-editor/screenshot-3.png)

</div>
