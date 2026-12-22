---
title: Magma Engine
description: A real-time rendering engine written in C++ with Vulkan, featuring deferred rendering, physically based rendering (PBR) and SSAO.
slug: magma

technologies:
- C++
- Vulkan
- Premake5
- spdlog

priority: 10
year: 2023
status: inactive

link: https://github.com/Frollo24/Magma
thumbnail: thumbnails/computer-graphics/magma-engine.png
---

## Overview

Magma Engine is a rendering engine I started while studying a Master's degree in Computer Graphics. I also used it for one of the assignments of the degree, where I implemented several rendering techniques: a depth prepass, SSAO, physically based rendering (PBR) and skybox rendering, to name a few.

The engine aims for both performance and ease of use, two goals that take inspiration from [Wicked Engine](https://wickedengine.net/) and [Hazel Engine](https://hazelengine.com/) respectively.

## Features

- Depth prepass
- Deferred rendering
- Physically Based Rendering (PBR)
- Image-based lighting
- SSAO
- Runtime shader compilation

## Highlights

- Wrote the Vulkan backend behind an API-agnostic layer: instance, surface, physical device selection, swapchain, render passes, framebuffers, pipelines and descriptor sets, so the renderer never calls Vulkan directly.
- Compiled the GLSL shaders to SPIR-V at runtime with shaderc, with an include handler that lets shaders share code from `.glslh` files: PBR and image-based lighting functions, light structures and scene data.
- Split the frame into render subsystems, each with its own pipeline: a depth prepass, a G-buffer pass, SSAO, an SSAO blur, deferred lighting and the skybox. A compile-time switch replaces the deferred path with a forward one.
- Added a depth prepass, so the passes after it, which test depth with less-or-equal, only shade the visible surfaces.
- Laid out the G-buffer in four targets: the position in view space and in world space, the albedo, and the normal packed together with the metallic and roughness values.
- Implemented SSAO with 64 samples in a hemisphere around each pixel, rotated with a tiled noise texture, followed by a 4×4 blur.
- Lit the scene with a physically based model (Cook-Torrance with the GGX distribution, Smith's geometry term and Fresnel-Schlick) for directional, point and spot lights, plus image-based lighting from an irradiance map and a preintegrated BRDF lookup table. The SSAO term darkens the ambient and diffuse light.
- Tone-mapped the HDR result with the exposure of a physically based camera, and added fog.

## Architecture

### 1. Render infrastructure
There are 6 modules responsible for maintaining the render infrastructure in Magma: (`GraphicsInstance`, `RenderSurface`, `RenderDevice`, `RenderSwapchain`, `RenderCommand` and `RenderContext`). The first four serve as an abstraction of their counterparts in Vulkan (`VkInstance`, `VkSurfaceKHR`, `VkDevice` and `VkSwapchainKHR`, respectively) and associated data for each concept (for example, the `VkQueue` of a device). On the other hand, `RenderCommand` and `RenderContext` serve as a high-level abstraction that initialize the graphics context (in Vulkan, they initialize the command pool and record the render commands for each pass).

The window itself, when created, creates a render instance and a surface, which are used to initialize the device (they check if the `VkPhysicalDevice` meets the necessary requirements for rendering) and the swapchain (they check which render formats are compatible and generate the present images). The `RenderContext` is initialized right after initializing the `Renderer`, which is a high-level abstraction discussed later.

Once all systems are initialized, the static class `RenderCommand` allows recording of the different render commands that take place when displaying a frame on screen. Below is an example of the use of this API:

![Code example: recording the render commands of a frame with RenderCommand](@assets/images/screenshots/computer-graphics/magma/magma-engine-code-example.png)

### 2. Pipeline elements
These elements serve as an abstraction of the render objects used during the graphics pipeline (`Pipeline`, `RenderPass`, `Framebuffer`, `Shader`, etc.). Their function is to provide an abstraction to operate with the same elements in the different APIs that Magma Engine may support (Vulkan at the moment, and possibly DirectX 12 in the future) without having to know specific aspects of the API used.

As interesting details, the Pipeline module offers a default state along with the header <code class="cpp-string">"PipelineState.h"</code> that is widely used in many render passes (Depth Test enabled, Blending disabled, Culling enabled, drawing of filled polygons, etc.) to make their initialization much more convenient. In addition, the `Shader` module in its `VulkanShader` specification has a runtime compilation stage that allows not having to recompile the shaders with each modification. In the future, a cache system is planned to accelerate the shader loading process and thus the engine initialization time.

### 3. High-level abstraction
Over the previously mentioned modules there are high-level modules within Magma (`Renderer`, `RenderSubsystem`, `SubsystemManager`, and specifications of each render subsystem). These modules are responsible for organizing the application's render processes at a high level (initialize the `RenderContext`, manage render resources to display images on screen, initialize the `SubsystemManager` and the different types of `RenderSubsystem`, etc.).

The idea behind these high-level systems is to be able to call from user code the functions offered by `Renderer` and `RenderCommand` to provide high-level rendering to the user (predominantly calls to `Renderer`) or to be able to make a customized render cycle (predominantly calls to `RenderCommand`), both independent of the low-level API used.

## Technical Details

### 1. Shaders

Shaders in Magma Engine have been created in text files with a <code class="file-extension">.glsl</code> extension that encompass the main phases of a common rasterization pipeline (<code class="cpp-preprocessor">vertex</code> and <code class="cpp-preprocessor">fragment</code>). These phases are indicated within the file with the <code class="cpp-preprocessor">#shader</code> directive so that when reading the file it can be interpreted by the GLSL compiler offered by the Vulkan SDK. A quite representative example of this type of file can be found at the end of this section.

This has been done for convenience to be able to work on several shaders of the same pipeline together, emulating how it is worked in high-level systems like Unity's ShaderLab. In addition, the shader compiler allows resolving <code class="cpp-preprocessor">#include</code> type directives and adding code that is present in a different file. This has been used to include the functions corresponding to PBR and IBL lighting calculation.
> NOTE: The correctness of recursive inclusions has not been verified

To differentiate these files, the extension <code class="file-extension">.glslh</code> has been used, although in practice they are files with the same language (similar to the C/C++ language workflow). These files serve as small interfaces that include code elements common to several shaders and reduce the number of lines of each one (in addition to eliminating code duplications and other advantages associated with file reuse).

#### Shader example
```glsl
#shader vertex
#version 450 core

layout(location = 0) in vec3 a_Position;
layout(location = 1) in vec3 a_Normal;
layout(location = 2) in vec2 a_TexCoord;

layout(location = 0) out vec3 v_Normal;

layout(set = 0, binding = 0) uniform CameraUbo{
	mat4 viewProj;
	mat4 proj;
	mat4 view;
} camera;

layout(push_constant) uniform Push{
	mat4 model;
	vec4 tint;
} push;

void main() {
	gl_Position = camera.viewProj * push.model * vec4(a_Position, 1.0);
	v_Normal = a_Normal;
}

#shader fragment
#version 450 core

layout(location = 0) in vec3 v_Normal;
layout(location = 0) out vec4 o_Color;

struct DirLight {
	vec4 color;
	vec3 direction;
	float intensity;
};

layout(set = 0, binding = 1) uniform Lights{
	DirLight dirLight;
} lights;

layout(push_constant) uniform Push{
	mat4 model;
	vec4 tint;
} push;

void main() {
	vec3 normal = normalize(v_Normal);
	vec3 lightDir = normalize(-lights.dirLight.direction);

	// diffuse shading
	float diff = max(dot(normal, lightDir), 0.0);

	// specular shading
	vec3 viewDir = vec3(0.0, 0.0, 1.0);
	vec3 halfwayDir = normalize(lightDir + viewDir);
	float spec = pow(max(dot(normal, halfwayDir), 0.0), 16);

	// combine results
	vec3 fragColor = push.tint.rgb;
	vec3 lightColor = lights.dirLight.color.rgb;

	vec3 ambient = 0.03 * lightColor * fragColor;
	vec3 diffuse = lightColor * diff * fragColor;
	vec3 specular = lightColor * spec * fragColor;
	vec3 color = ambient + (diffuse + specular) * lights.dirLight.intensity;

	o_Color = vec4(color, 1.0);
}
```

### 2. Render Subsystems
The idea of a render subsystem (encompassed in the `RenderSubsystem` class) was taken as inspiration when creating a base engine prior to the Magma engine, where a series of video tutorials by Brendan Galea were followed. In that series, it is taught how to create a simple application using Vulkan and GLFW, and for that, the idea of render subsystem is used, which encompasses the pipeline to use, the constant data that must be uploaded to said pipeline, and the gameobjects that said subsystem must render. Along with this, the concept of `DescriptorChunk` has been created, which encompasses a series of `DescriptorSet` so that several can be bound simultaneously. All render subsystems are created in the `SubsystemManager` module, which creates and organizes the necessary data for each subsystem.

<div class="zoomable">

![Vulkan 3D Engine](@assets/images/screenshots/computer-graphics/magma/vk3d-engine.png "The Vulkan Engine this system is based on")

</div>

## Screenshots

<div class="screenshots">

![A dragon model and PBR spheres over a lake skybox in Magma Engine](@assets/images/screenshots/computer-graphics/magma/magma-engine.png)
![Front view of the dragon model under the lake skybox](@assets/images/screenshots/computer-graphics/magma/screenshot-1.png)
![Green, red, marble and white PBR spheres at the feet of the dragon](@assets/images/screenshots/computer-graphics/magma/screenshot-2.png)
![Close-up of the PBR spheres reflecting the skybox](@assets/images/screenshots/computer-graphics/magma/screenshot-3.png)

</div>
