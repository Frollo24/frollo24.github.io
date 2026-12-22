---
title: Unity Grass Shader
description: A Unity (URP) project exploring grass and foliage rendering with geometry, tessellation and compute shaders, based on Daniel Ilett's techniques.
slug: unity-grass-shader

technologies:
- Unity
- HLSL
- ShaderLab
- C#

priority: 8
year: 2023
status: active

link: https://github.com/Frollo24/UnityGrassShader
thumbnail: thumbnails/computer-graphics/unity-grass-shader.png
---

## Overview

This is a side project that extends one of the assignments of my Master's degree in Computer Graphics. In that assignment I had to implement a custom grass shader in Unity, using geometry and tessellation shaders; I built it with some URP features and then went on to explore other grass rendering techniques.

The assignment started from [Roystan's grass shader tutorial](https://roystan.net/articles/grass-shader/), and the other techniques follow [Six Grass Rendering Techniques in Unity](https://danielilett.com/2022-12-05-tut6-2-six-grass-techniques/) by Daniel Ilett. The repository's README lists these and other references.

## Features

- Foliage rendering
- Geometry shaders
- Tessellation shaders
- Compute shaders
- Billboarding

## Architecture

At a high level, the system is divided into three layers:

1. **Scene and CPU Orchestration (C# Layer)**

	The CPU side is responsible for:

	- Initializing and managing GPU resources (ComputeBuffers, material bindings)
	- Dispatching compute workloads
	- Providing global parameters (wind, density, terrain data, etc.)

	Rather than generating geometry on the CPU, this layer acts purely as a coordinator. All heavy geometry generation and transformation logic is deferred to the GPU, minimizing CPU overhead and avoiding synchronization bottlenecks.

2. **Rendering Pipeline Integration (ShaderLab Layer)**

	ShaderLab is used strictly as a pipeline configuration layer, not as a logic container. Its responsibilities are limited to:

	- Defining passes (forward rendering, shadow casting, etc.)
	- Binding shader stages (vertex, geometry, fragment)
	- Exposing properties to Unity’s material system

	A key architectural decision is the decoupling of ShaderLab structure from HLSL implementation. This allows:

	- Reusability of HLSL code across multiple passes
	- Cleaner separation between rendering configuration and algorithmic logic
	- Easier migration or adaptation to different pipelines (e.g., Built-in vs URP/HDRP with minimal changes)

3. **GPU Implementation (HLSL: Geometry & Compute Shaders)**

	All core logic resides in HLSL, split into two paradigms:

	**Geometry Shader Path**
	- Expands simple input primitives (typically points or low-density meshes) into full grass blades
	- Operates within the traditional graphics pipeline stages
	- Uses per-vertex data and procedural rules to generate blade geometry on the fly

	**Compute Shader Path**
	- Fully GPU-driven procedural generation using structured buffers
	- Separates simulation/generation from rendering
	- Outputs data that is later consumed by a rendering shader

	This separation enables a clean comparison between:
	- Pipeline-driven generation (geometry shader)
	- Data-driven generation (compute shader)

## Technical Details

### Geometry Grass
The geometry grass shader approach relies on the traditional graphics pipeline, where grass blades are generated procedurally during the geometry stage:

- **Vertex Shader**: Provides base input data (e.g., terrain vertices or points). This stage remains intentionally minimal.
- **Tessellation Shader**: For dynamic LOD
- **Geometry Shader**: The core of the system:
	- Takes a single primitive (point or triangle)
	- Expands it into multiple vertices forming a grass blade
	- Constructs blade shape procedurally (typically as a camera-facing or curved strip)
	- Applies transformations such as:
		- Randomized rotation
		- Height variation
		- Wind displacement (often via sine-based or noise-based functions)
- **Fragment Shader**: Handles shading, coloring, and optionally simple lighting or translucency approximations.

### Procedural Grass and Terrain Data
The compute-based approach shifts grass generation entirely into a data-oriented, GPU-driven workflow, decoupled from the traditional rendering pipeline:

1. **Dispatch Phase (Compute Shader)**: Grass blades are generated in parallel using compute shader kernels
	- CPU triggers Dispatch()
	- Threads procedurally generate blade data
	- Results are stored in structured buffers
2. **Rendering Phase**: Data is written into GPU buffers such as position, normals and blade-specific attributes (height, bend, variation...)
	- The buffers act as an intermediate representation between generation and rendering
	- A rendering shader (vertex/fragment or indirect draw) consumes the buffer
	- Geometry is reconstructed procedurally from buffer data

Additionally I've managed to explore a little more about Unity Terrains and use them for generating a mesh that can be used by a compute shader. Using the terrain data and sampling the terrain's height, I can position the vertices of a mesh where the grass blades or the grass billboards will be rendered.

## Screenshots

<div class="screenshots">

![GeometryGrassParticles](@assets/images/screenshots/computer-graphics/unity-grass-shader/Particles.v1.png "Geometry Grass with particles")
![GeometryGrass](@assets/images/screenshots/computer-graphics/unity-grass-shader/GeometryGrass.v2.png "Geometry Grass")
![ProceduralGrass](@assets/images/screenshots/computer-graphics/unity-grass-shader/ProceduralGrass.v1.png "Procedural Grass")
![TerrainGrass](@assets/images/screenshots/computer-graphics/unity-grass-shader/TerrainBillboard.v1.png "Unity Terrain Grass")
![TerrainDataGrass](@assets/images/screenshots/computer-graphics/unity-grass-shader/TerrainData.v1.png "Terrain Data Compute Grass")

</div>