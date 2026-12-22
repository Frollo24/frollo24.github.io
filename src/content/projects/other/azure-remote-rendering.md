---
title: Azure Remote Rendering Demo
description: "A Unity demo of Azure Remote Rendering that I made at Kabel: a 3D model rendered on Azure's cloud GPUs and streamed to Unity, with a free camera to fly around it."
slug: azure-remote-rendering

technologies:
- Unity
- C#
- Azure
- Azure Remote Rendering

priority: 2
year: 2022
status: finished

thumbnail: thumbnails/other/azure-remote-rendering.png
privateCode: property of Kabel
---

## Overview

Azure Remote Rendering (ARR) is a Microsoft Azure service that renders 3D models on cloud GPUs and streams the result to a device, so a headset such as HoloLens 2 can show models far too heavy for its own hardware. During my internship as an XR development intern at Kabel, an Avanade company, in 2022, I built this demo to learn the service, starting from Microsoft's Unity tutorial.

The demo opens a rendering session on Azure, connects to it, and loads a model that Azure renders and Unity shows as if it were a local object. On top of the tutorial, I added a first-person camera to explore the model with the mouse and keyboard, without a headset.

## Features

- Cloud rendering with Azure Remote Rendering in Unity
- The whole lifecycle of a rendering session
- A remote model placed in the Unity scene
- A free first-person camera

## Highlights

- Integrated the Azure Remote Rendering SDK in a Unity 2019 project with the Universal Render Pipeline: the app starts a session on a standard-size cloud server, waits until it is ready, connects to it and, when the app closes, disconnects and shuts the service down.
- Logged every change of the session's status, with its id, size and state, so the slow steps of a cloud session, such as waiting for a server, can be followed from the Unity console.
- Loaded a model from the service and placed it two metres in front of the camera. Its remote entity is synchronised with a Unity object every frame, so it can be moved like any other object in the scene, and the console shows the loading progress.
- Added a free camera: while the right mouse button is held, the mouse turns the view and the WASD, Q and E keys move it in every direction, at a speed set in Unity's Inspector.
