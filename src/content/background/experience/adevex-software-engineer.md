---
kind: experience
title: Software Engineer
organization: Adevex Soluciones
type: Full-time
start: "2026-05"
end: present
summary: >-
  C++ and CUDA software for an electronic-surveillance application: GPU-accelerated AI and signal processing on NVIDIA
  Jetson, and the application's real-time interface.
highlights:
  - "Ported and optimized an AI-based radio-frequency detection pipeline from Python on Windows to C++ and CUDA on Linux ARM for the NVIDIA Jetson Orin Nano (8 GB), with TensorRT, OpenCV and cuFFT: 4.61 ms average end-to-end latency for image processing and neural-network inference, with less than 1 GB of typical VRAM usage."
  - "Integrated an FFTW-based CPU path for the FFT processing of IQ data received over the network, and prototyped backend selection: cuFFT by default, FFTW when CUDA is unavailable or explicitly requested."
  - "Improved application performance by refining thread management and moving logging and network operations to background tasks with spdlog and Asio."
  - "Implemented cross-platform inter-process communication with Win32 and Linux pipes, to keep the splash-screen process running while the main application loads."
  - "Added an automated test suite with GoogleTest, integrated into the CMake build."
  - "Improved the UI of the electronic-surveillance application with ImGui, ImPlot, Font Awesome, GLFW and OpenGL."
technologies:
  - C++
  - CUDA
  - TensorRT
  - OpenCV
  - cuFFT
  - FFTW
  - NVIDIA Jetson
  - Linux
  - GLFW
  - ImGui
  - ImPlot
  - OpenGL
  - Asio
  - spdlog
  - GoogleTest
  - CMake
---
