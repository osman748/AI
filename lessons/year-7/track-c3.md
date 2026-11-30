# Track C3 — Real-Time Graphics & Rendering Engines

**Specialist studio option.** Choose one track, not all. Labs are educational and require permitted software/hardware; graphics and cloud workloads depend on device capabilities.

## Day 1: Graphics pipeline foundations — geometry, rasterization and shaders

**Study time:** 110–140 minutes  
**Prerequisites:** Linear algebra, vectors, matrices, coordinate systems, basic C++ or JavaScript and GPU concepts.  
**Tools:** WebGPU-capable browser or Vulkan SDK, a graphics sample and optional RenderDoc. Begin with a simulator or safe desktop project.

### Learning outcomes
1. Explain the major stages of a real-time graphics pipeline.
2. Distinguish vertex processing, primitive assembly, rasterization, fragment processing and output merging.
3. Transform a 3D point through model, view and projection spaces conceptually.
4. Explain what vertex and fragment shaders do.
5. Identify how resolution, overdraw, draw calls and shader complexity affect performance.

### 1. The graphics pipeline
A real-time renderer transforms scene data into pixels. A simplified pipeline includes:
- input assembly: vertex and index data are organized into primitives;
- vertex shader: transforms vertex attributes and computes clip-space position;
- primitive assembly and clipping: forms triangles/lines and clips geometry;
- rasterization: determines which fragments are covered by primitives;
- fragment shader: computes candidate pixel colour;
- output merger: applies depth/stencil tests and blending before writing the render target.

Modern APIs expose more control over these stages than older fixed-function APIs. Exact stage details depend on API and GPU architecture.

### 2. Coordinate spaces
A model-space point is transformed into world space, then view/camera space, then clip space. A common conceptual expression is:
`p_clip = P × V × M × p_model`
where M is model transform, V is view transform and P is projection transform. Matrix order and handedness conventions must match the graphics API and math library. A row-major versus column-major storage choice is not the same thing as mathematical multiplication order.

### 3. Worked example: translate a point
A point p=(1,2,3) translated by t=(4,0,−1) becomes (5,2,2). This is a model transform in a simple coordinate example. A camera transform and projection then map the point into clip space; do not treat the translated world coordinate as a final pixel location.

### 4. Guided lab
1. Run a minimal triangle rendering sample.
2. Identify vertex buffer, shader modules, render pipeline and render target.
3. Change one vertex position and observe the result.
4. Modify a vertex colour attribute and trace where it is consumed.
5. Change viewport resolution and measure frame time.
6. Use a frame debugger or capture tool to inspect draw calls and pipeline state.
7. Record GPU, driver, API version and window resolution.

### 5. Independent practice
Create a diagram showing the transformation of one triangle from model coordinates to clip coordinates and rasterized fragments. Explain which values are interpolated between vertices and which shader stage uses them. Include one performance hypothesis and a measurement plan.

### 6. Knowledge check
1. What does rasterization do?  
   **Answer:** It determines fragment coverage for primitives.
2. What does a vertex shader commonly calculate?  
   **Answer:** Transformed vertex position and per-vertex outputs.
3. What is clip space?  
   **Answer:** The coordinate space after projection and before viewport mapping/clipping.
4. Does increasing resolution usually increase fragment workload?  
   **Answer:** Yes, often substantially, although actual performance depends on workload and hardware.
5. Does the graphics API dictate every physical GPU implementation detail?  
   **Answer:** No. It defines an interface and behaviour contract; hardware implementations vary.

### 7. Mastery evidence
Submit a pipeline diagram, runnable sample, annotated shader, transform calculation, frame capture and environment record. Label all measurements with hardware and driver context.

### 8. References
- Khronos Vulkan Guide: https://docs.vulkan.org/guide/latest/ — free official documentation.
- LearnOpenGL, Graphics Pipeline: https://learnopengl.com/Getting-started/Hello-Triangle — free instructional material.
- WebGPU specification: https://www.w3.org/TR/webgpu/ — free specification.
- WebGPU Fundamentals: https://webgpufundamentals.org/ — free tutorials.
- Real-Time Rendering resources: https://www.realtimerendering.com/ — book and reference material; book may be paid.

## Day 2: Vulkan instance, physical device and logical device setup

**Study time:** 110–140 minutes  
**Prerequisites:** Day 1 pipeline, C++ basics, GPU/driver concepts and command-line build tools.  
**Tools:** Vulkan SDK, validation layers, a supported GPU or software implementation, and a small starter project.

### Learning outcomes
1. Explain the roles of Vulkan instance, physical device, logical device and queue.
2. Enumerate available physical devices and inspect capabilities.
3. Select queue families based on required operations.
4. Enable required extensions and features explicitly.
5. Use validation layers to diagnose API misuse during development.

### 1. Vulkan's explicit model
Vulkan is a low-level graphics and compute API. Unlike APIs that hide much of the resource and synchronization model, Vulkan requires the application to manage many details explicitly. An instance represents the connection to the Vulkan loader and global extensions/layers. A physical device represents a GPU or implementation. A logical device is created with selected features, extensions and queues.

A device's advertised capability does not mean every feature is enabled. The application must query and request the features it uses.

### 2. Worked setup sequence
A minimal initialization sequence:
1. create VkInstance with application info and required extensions;
2. enumerate physical devices;
3. query properties, features and memory properties;
4. inspect queue-family capabilities;
5. select a suitable device and queue family;
6. create VkDevice with required queues and enabled features;
7. retrieve queue handles.

The sequence matters: device and queue selection depend on queried capabilities.

### 3. Guided lab
1. Install the Vulkan SDK and verify `vulkaninfo` works.
2. Create a minimal instance.
3. Enumerate physical devices and print device name, API version and queue families.
4. Enable validation layers in the debug build.
5. Create a logical device and retrieve a graphics queue.
6. Trigger a harmless validation warning in a separate test if the tutorial permits, then fix it.
7. Record loader, SDK, driver and device versions.

### 4. Queue-family reasoning
A queue family advertises capabilities such as graphics, compute or transfer. A graphics queue may also support compute and transfer, but do not assume this without querying. Using multiple queues can enable overlap, but it also introduces synchronization and ownership complexity. Start with one queue unless measurement or architecture justifies more.

### 5. Independent practice
Write a device-selection report that ranks available devices based on a stated requirement. Include missing extensions/features and a graceful fallback path. Explain why a program should report unsupported capabilities clearly rather than crash during later resource creation.

### 6. Knowledge check
1. What is a VkInstance?  
   **Answer:** The application-level connection to the Vulkan loader and instance-level extensions/layers.
2. What is the difference between physical and logical device?  
   **Answer:** Physical device describes the available implementation; logical device is the application's configured interface to it.
3. Why enumerate queue families?  
   **Answer:** To identify queues that support the operations the application requires.
4. Does a reported feature become enabled automatically?  
   **Answer:** No. The application must query and explicitly enable supported features as required.
5. Why use validation layers?  
   **Answer:** They detect many API usage errors during development.

### 7. Mastery evidence
Submit initialization code, device/queue report, validation output, version information and a fallback design. Explain which capabilities are required and which are optional.

### 8. References
- Vulkan specification: https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html — free official specification.
- Vulkan Guide: https://docs.vulkan.org/guide/latest/ — free official guide.
- Vulkan Tutorial: https://vulkan-tutorial.com/ — free instructional resource.
- Vulkan SDK downloads and tools: https://www.lunarg.com/vulkan-sdk/ — SDK/tooling; licensing and platform availability vary.
- Khronos Vulkan samples: https://github.com/KhronosGroup/Vulkan-Samples — open-source samples; inspect licence.

## Day 3: GPU buffers, memory heaps and resource lifetime

**Study time:** 110–140 minutes  
**Prerequisites:** Vulkan device setup, pointers, memory allocation concepts and vertex/index buffers.  
**Tools:** Vulkan SDK, validation layers, a simple triangle renderer and optional RenderDoc.

### Learning outcomes
1. Distinguish a buffer resource from the memory allocation that backs it.
2. Explain Vulkan memory types, heaps and memory requirements.
3. Allocate, bind, map and unmap a host-visible buffer safely.
4. Explain staging buffers and device-local memory at a high level.
5. Track resource lifetime and synchronization requirements to avoid use-after-free and data races on GPU resources.

### 1. Buffer and memory are separate objects
A Vulkan buffer describes a resource and its usage. Memory allocation provides backing storage. The application queries the buffer's memory requirements, selects a compatible memory type and binds the allocation. Host-visible memory can be mapped for CPU access; device-local memory is often preferred for GPU access. Some devices expose memory types that combine these properties, but portability requires querying.

### 2. Worked upload path
A common static vertex-data upload uses:
1. create a host-visible staging buffer;
2. map its memory and copy vertex bytes;
3. unmap or flush as required by memory properties;
4. create a device-local vertex buffer;
5. record a copy command from staging to device-local buffer;
6. submit and synchronize appropriately;
7. release staging resources only after the GPU no longer uses them.

Non-coherent host-visible memory may require explicit flush/invalidate operations aligned to nonCoherentAtomSize. Do not assume every mapped allocation is coherent.

### 3. Guided lab
1. Create a vertex buffer with a documented usage flag.
2. Query memory requirements and list compatible memory types.
3. Allocate and bind memory.
4. Map a host-visible allocation and copy a small vertex array.
5. Render the triangle.
6. Use validation layers to check resource usage and destruction order.
7. If implementing a staging path, ensure the copy completes before destroying staging resources.

### 4. Resource lifetime and synchronization
The CPU and GPU execute asynchronously. Destroying a buffer or freeing memory while a submitted command still references it is invalid. Track submission completion with fences or other correct synchronization. A resource allocator can simplify allocation management but does not remove the need to understand ownership and lifetime.

### 5. Independent practice
Build a small buffer manager that tracks buffer, allocation, size, usage and owner. Add explicit cleanup and tests for creation failure. Document the order in which command buffers, buffers and memory are released. Use validation output as evidence, but do not assume absence of warnings proves all lifetime rules are correct.

### 6. Knowledge check
1. Is a VkBuffer the same as VkDeviceMemory?  
   **Answer:** No. A buffer resource is bound to a memory allocation.
2. Why query memory requirements?  
   **Answer:** The implementation determines size, alignment and compatible memory types.
3. What is a staging buffer used for?  
   **Answer:** It provides a suitable host-visible source for transferring data into another GPU resource.
4. What is non-coherent memory?  
   **Answer:** Host and device caches may not automatically make writes visible; explicit flush/invalidate operations can be required.
5. When may a resource be destroyed after GPU submission?  
   **Answer:** Only when it is no longer in use by pending GPU work, as established by correct synchronization.

### 7. Mastery evidence
Submit buffer code, memory-type selection logic, validation output, resource-lifetime diagram and an explanation of synchronization. Record the GPU and driver used.

### 8. References
- Vulkan specification, Memory Allocation: https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html — free official specification.
- Vulkan Guide, Memory Allocation: https://docs.vulkan.org/guide/latest/memory_allocation.html — free guide.
- Vulkan Tutorial, Vertex buffers: https://vulkan-tutorial.com/Vertex_buffers/Vertex_buffer_creation — free tutorial.
- Vulkan Memory Allocator: https://gpuopen.com/vulkan-memory-allocator/ — open-source library; inspect licence and documentation.
- RenderDoc documentation: https://renderdoc.org/docs/ — free frame-debugging tool documentation.

## Day 4: Shaders and pipeline state

**Concepts:** SPIR-V, shader stages, descriptor sets and pipeline objects.

**Practical / evidence:** Render a triangle with validation enabled.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 5: Command buffers and synchronization

**Concepts:** Command recording, fences, semaphores, barriers and hazards.

**Practical / evidence:** Render multiple frames without synchronization errors.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 6: Textures and sampling

**Concepts:** Image layouts, samplers, mipmaps and texture formats.

**Practical / evidence:** Load and render a texture.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 7: WebGPU model

**Concepts:** Adapter/device, bind groups, WGSL, render/compute pipelines and browser security.

**Practical / evidence:** Build a browser-based WebGPU triangle if supported.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 8: Real-time performance

**Concepts:** Frame pacing, GPU profiling, batching, overdraw and memory bandwidth.

**Practical / evidence:** Profile a simple scene and identify bottleneck.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 9: Unreal Engine rendering concepts

**Concepts:** Materials, meshes, lighting, render graph and asset pipeline.

**Practical / evidence:** Create a small scene if engine/hardware access permits.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 10: Graphics capstone

**Concepts:** Integrate scene, shaders, resource management and performance analysis.

**Practical / evidence:** Demo renderer and submit GPU trace, architecture notes and limitations.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.


## Track assessment
Submit source, test evidence, architecture diagrams, reproducibility notes, cost/safety considerations and an oral defense.