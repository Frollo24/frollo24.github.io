---
title: Open Graphics
description: A modular rendering framework in C++20 and OpenGL 4.5 with DSA and PBR, evolved from the render engine of my Bachelor's thesis.
slug: open-graphics

technologies:
- C++
- OpenGL
- GLSL
- CMake

priority: 6
year: 2024
status: active

link: https://github.com/Frollo24/OpenGraphics
thumbnail: thumbnails/computer-graphics/open-graphics.png
---

## Overview

**Open Graphics** is a modular and extensible 3D rendering suite written in modern C++20. It is designed to serve both as a foundation for real-time rendering applications and as a learning tool for students and enthusiasts entering the world of Computer Graphics.

Open Graphics is the evolution of a previous academic project, **OpenEngine**, originally developed as a Bachelor Thesis project. This new version is being actively refactored and extended to serve as an accessible and flexible framework for building and experimenting with real-time 3D rendering systems.

## Features

- Modern C++20
- Modular architecture
- Physically Based Rendering (PBR)
- Modern Direct State Access OpenGL (DSA)

## Highlights

- Wrote a library of physically based BRDF terms in GLSL: normal distribution functions (GGX, Beckmann and Ashikhmin's velvet), geometry terms (Smith, Beckmann and Neubelt), Fresnel-Schlick variants and diffuse models (Lambert, Disney's Burley and Oren-Nayar).
- Combined them into four lighting models, each with its own shader: Blinn-Phong, Disney with Beckmann, Disney as adapted by Epic Games for Unreal Engine 4, and Google Filament. All of them support directional, point and spot lights, plus emissive and ambient light.
- Added an `#include` preprocessor to the shader loader, so the shaders share the code for lights, transforms and BRDFs.
- Used OpenGL 4.5's Direct State Access to create and edit textures and framebuffers without binding them.
- Designed a Unity-like API: game objects whose components are added with constrained C++20 templates (`AddComponent<T>()`), materials with named properties such as `_Metallic` and `_Roughness`, and math types in the style of Unity (`Vector3D`, `Matrix4x4`, `Mathf`, and `Color` with presets such as `Color::yellow`).
- Built the engine as a shared library with CMake, with an editor camera and point and vector gizmos, and a Sandbox app that uses it.

## Results

OpenEngine, the Bachelor's thesis engine that Open Graphics evolved from, rendered 3,000 spheres (36,864,000 triangles) with PBR materials, shadow mapping and 16 point lights at 61 fps on an RTX 3060 Ti, at a resolution of 1600 × 900.

## Architecture

### Modular Architecture
Open Graphics employs a modular architecture where components and systems are cleanly separated, allowing for easy extensibility and experimentation. This design enables developers to plug in new rendering techniques, shaders, or subsystems without disrupting the core engine. By isolating concerns such as rendering pipelines, asset management, and input handling into distinct modules, Open Graphics promotes code reusability and simplifies debugging.

The project structure is organized as follows, with clear separation between the core engine library, example applications, and build configurations. This hierarchical layout ensures that the rendering engine remains a self-contained shared library, while the sandbox application serves as a practical demonstration of its capabilities:

```bash
OpenGraphics/
├── OpenEngine/              # The render engine, as a shared library
│   ├── shaders/             # OpenEngine shader library
│   ├── src/                 # Source code folder
│   │   ├── OpenEngine/      # OpenEngine source code, divided in several systems
│   │   ├── ogpch.h          # Pre-compiled header
│   │   └── OpenEngine.h     # OpenEngine uber-include
│   ├── vendor/              # Third-party libraries
│   └── CMakeLists.txt       # Engine-specific CMake configuration
├── Sandbox/                 # Dynamic application to explore recently added features
│   ├── assets/              # Assets to be used by the app
│   ├── src/                 # Source code folder
│   │   └── SandboxApp.cpp   # Example of app which uses OpenEngine
│   └── CMakeLists.txt       # Sandbox-specific CMake configuration
└── CMakeLists.txt           # OpenGraphics workspace CMake configuration
```

### Unity-Inspired API
Drawing inspiration from Unity's scripting model, the API is designed to be intuitive and accessible, particularly for learners new to computer graphics. It provides a high-level interface for common tasks such as scene management, object instantiation, and component attachment, abstracting away low-level details while still allowing advanced users to dive deeper. This design choice reduces the learning curve, enabling users to focus on the concept they are learning rather than boilerplate code, and fosters a familiar environment for those transitioning from game engines to custom graphics frameworks.

## Technical Details

### Modern C++ Codebase
The project is developed using C++20, leveraging modern language features such as concepts and the formatting library to ensure type safety, performance, and readability. This design choice is particularly important for users transitioning from game engines like Unity, where C# provides high-level abstractions. CMake is employed for build configuration, providing cross-platform support and easy dependency management.

### OpenGL 4.5 with DSA
At the moment, Open Graphics uses OpenGL 4.5 with Direct State Access (DSA) as its only graphics API, which eliminates the need for binding objects to the context before modifying them, leading to cleaner and more efficient code. This approach improves code structure by reducing state management overhead and makes it easier to migrate concepts to modern graphics APIs like Vulkan, DirectX or Metal. Looking ahead, there is potential to also integrate WebGPU in the future, as it offers a modern C++ API (Dawn) that balances simplicity with advanced features, potentially broadening the framework's performance capabilities without compromising accessibility.

## Screenshots

The screenshots and the video show OpenEngine, the Bachelor's thesis engine that Open Graphics evolved from, with its editor made with ImGui.

<div class="screenshots">

![Grid of spheres with different colours and material settings in the OpenEngine editor](@assets/images/screenshots/computer-graphics/open-graphics/open-graphics.png)
![OpenEngine editor with a scene of a dragon, a cube and a sphere, next to the hierarchy and inspector panels](@assets/images/screenshots/computer-graphics/open-graphics/screenshot-1.png)
![Sphere with Phong shading and a glossiness of 3, edited in the inspector](@assets/images/screenshots/computer-graphics/open-graphics/screenshot-2.png)
![The same sphere with a glossiness of 6](@assets/images/screenshots/computer-graphics/open-graphics/screenshot-3.png)

</div>

## Media

<video controls aria-describedby="openengine-video-description">
	<source src="/videos/computer-graphics/open-graphics/OpenEngine.mp4" type="video/mp4">
</video>

<p id="openengine-video-description">A 1:19 tour of the OpenEngine editor, with music and no narration. It shows objects nested inside one another in the scene hierarchy, a grid of red spheres with different PBR materials, the colour of a material, a light and the fog edited with colour pickers, and objects moved and scaled from the inspector. Music: "After the Fall" by Max Anson.</p>
