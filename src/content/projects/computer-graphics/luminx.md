---
title: Luminx
description: A collection of OpenGL apps in C++ for exploring lighting and shading, from Blinn-Phong and shadow mapping to deferred shading with 256 lights.
slug: luminx

technologies:
- C++
- OpenGL
- GLSL
- Premake5
- spdlog

priority: 5
year: 2023
status: active

link: https://github.com/Frollo24/Luminx
thumbnail: thumbnails/computer-graphics/luminx.png
---

## Overview

Luminx is an ambitious collection of OpenGL applications for exploring lighting and shading techniques, all in the same repository. Each technique is a small app of its own, built on a shared framework, so new experiments can be added without starting from scratch. The focus is on the shading techniques themselves, rather than on performance or on abstracting the graphics API perfectly.

So far it has fifteen apps, from a first triangle to deferred shading with hundreds of lights, and the roadmap adds camera effects, screen-space techniques such as SSAO and bloom, physically based rendering and non-photorealistic styles such as cel shading.

## Features

- Forward and deferred rendering
- Blinn-Phong shading with Phong materials
- Directional, point and spot lights
- Shadow mapping with PCF
- Normal mapping
- Skybox and fog
- Geometry shaders
- Uniform buffer objects

## Architecture

The apps are organized in groups within the Luminx workspace:

- **Basic**: Triangle, Texture, Load Model, Camera and Basic Lighting, the first steps with the framework.
- **OpenGL features**: Uniform Buffers, Deferred Shading and Geometry Exploding, which each explore a specific feature of OpenGL.
- **Lighting**: Blinn-Phong, Phong Materials, Light Casters, Simple Fog, Skybox, Shadow Mapping and Normal Mapping, built on Phong materials as the base shading model.
- **Planned**: camera effects, screen-space techniques (such as SSAO and bloom), physically based rendering (PBR) and non-photorealistic rendering (NPR, such as cel shading).

## Highlights

- Wrote the shared framework, LuminxEngine: a render device creates pipelines, buffers, textures and framebuffers from descriptions, and each pipeline groups its depth, blending and rasterization settings, in the style of modern graphics APIs.
- Implemented deferred shading with a G-buffer of five attachments (position and normal in 16-bit float, albedo, specular and emissive), lit by 256 point lights from a uniform buffer, each one fading out at its radius. The number keys switch the output between the final image and each attachment of the G-buffer.
- Added shadow mapping for a directional light, softened with a 3×3 percentage-closer filter (PCF).
- Added normal mapping with a TBN matrix built from the tangents and bitangents of the model, both in forward rendering and in the G-buffer.
- Lit the scenes with directional, point and spot lights in the Blinn-Phong model, with a smooth edge between the inner and outer cone of the spot lights.
- Added exponential squared fog based on the depth in view space, and a skybox.
- Wrote a geometry shader that pushes each triangle of a model along its normal, with a random offset, to make the model explode.
- Shared the lights and the fog settings between shaders through uniform buffer objects (std140).

## Technical Details

Luminx is written in C++ and GLSL on top of OpenGL 4.5, with GLFW for windowing and input, Glad to load OpenGL, glm for math, stb_image for textures and tiny_obj_loader for models. It is built with Premake5, whose workspace keeps every app as a separate project, grouped as above.

## Screenshots

<div class="screenshots">

![Skybox Rendering](@assets/images/screenshots/computer-graphics/luminx/skybox-rendering.png)
![Shadow Mapping](@assets/images/screenshots/computer-graphics/luminx/shadow-mapping.png)
![Blinn Phong Materials](@assets/images/screenshots/computer-graphics/luminx/blinn-phong.png)
![Light Casters](@assets/images/screenshots/computer-graphics/luminx/light-casters.png)
![Fog Rendering](@assets/images/screenshots/computer-graphics/luminx/fog-rendering.png)

</div>
