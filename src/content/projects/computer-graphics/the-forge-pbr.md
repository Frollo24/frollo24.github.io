---
title: PBR Upgrade in The Forge
description: "A technical interview task for The Forge Interactive: cloth, refractive gems and HDR bloom added to the PBR demo of their rendering framework."
slug: the-forge-pbr

technologies:
- C++
- The Forge
- FSL

priority: 7
year: 2026
status: finished

# The interview terms allow publishing visual content (such as screenshots) but not the code: no code snippets on this page,
# and no link, since the code is in The Forge's internal repository
privateCode: technical interview
thumbnail: thumbnails/computer-graphics/the-forge-pbr.png
---

## Overview

In early 2026 I had a technical interview with The Forge Interactive, the North American company behind The Forge, a cross-platform rendering framework. The task was to improve the physically based rendering (PBR) pipeline of a demo running on their framework.

Starting from the framework's Material Playground sample, I spent about ten days on the material models, the lighting and the post-processing, writing the shaders in FSL, The Forge's shading language, and the rendering code in C++.

## Features

- Physically based rendering
- Image-based lighting
- Cloth shading
- Refractive materials
- HDR rendering
- Bloom
- Compute shaders

## Highlights

- Reworked how materials define their reflectance: the base reflectance is remapped to F0 (F0 = 0.16 · reflectance², as in Google's Filament), and an index of refraction is derived from it, so one parameter drives both reflection and refraction.
- Added a cloth material with a sheen colour, using Ashikhmin's distribution and Neubelt and Pettineo's visibility term, for both direct lights and image-based lighting.
- Gave gems a refractive look with a cheap approximation: they sample the prefiltered environment map along the refracted view direction instead of the reflected one, which stopped them from looking like plastic.
- Fixed inaccuracies in the existing PBR code, such as the Schlick-GGX geometry term for image-based lighting, and made the environment lighting respect the shadow of the main light.
- Moved the scene to an HDR render target, so tone mapping happens after post-processing, and started a compute shader bloom. The prefilter pass, with a 13-tap downsample, was working; the downsample and upsample chain was still pending when the interview ended.

## Screenshots

<div class="screenshots">

![Metal materials in the demo: aluminum, scratched gold, copper, old iron and bronze spheres](@assets/images/screenshots/computer-graphics/the-forge-pbr/screenshot-1.png)
![Wood materials in the demo, on spheres with different wood textures](@assets/images/screenshots/computer-graphics/the-forge-pbr/screenshot-2.png)
![Gems and other dielectrics in the demo: ruby, sapphire, emerald, diamond, water and plastic spheres](@assets/images/screenshots/computer-graphics/the-forge-pbr/screenshot-3.png)

</div>
