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

## Day 4: Shaders, pipeline state and resource interfaces

**Study time:** 110–140 minutes  
**Prerequisites:** Graphics pipeline, Vulkan device and buffers, linear algebra and basic GLSL.  
**Tools:** Vulkan SDK, shader compiler such as glslc, validation layers and a minimal renderer.

### Learning outcomes
1. Explain the role of vertex and fragment shaders.
2. Compile shader source into an API-compatible intermediate/binary representation.
3. Describe descriptor sets, layouts, push constants and pipeline layouts.
4. Configure a graphics pipeline with explicit vertex input, rasterization and output state.
5. Diagnose shader interface mismatches using validation and compiler diagnostics.

### 1. Shader stages
A vertex shader transforms vertex attributes and may produce outputs interpolated for later stages. A fragment shader computes candidate fragment outputs. Shader code is compiled for a target environment; syntax and available features depend on the shading language and API version.

A shader's input/output interface must match the pipeline configuration. Vertex attribute formats, locations, descriptor bindings and push-constant ranges are explicit contracts.

### 2. Worked example: simple colour
A vertex shader can accept a position and colour, write the transformed position and pass the colour to a fragment shader. The fragment shader receives the interpolated colour and writes it as an output. The rasterizer generates fragments between vertices; interpolation is performed according to the pipeline's rules.

Do not assume all interpolation is perspective-correct by accident or that every varying is flat. Qualifiers and API rules affect interpolation behaviour.

### 3. Pipeline state
A Vulkan graphics pipeline includes shader stages, vertex input, input assembly, viewport/scissor, rasterization, multisampling, depth/stencil, colour blending and layout. Many state choices are fixed when the pipeline is created, though dynamic state can defer selected values to command recording.

### 4. Guided lab
1. Compile vertex and fragment shader files using the SDK's shader compiler.
2. Inspect compilation errors and target environment.
3. Create a descriptor set layout for one uniform buffer or omit descriptors for the first triangle.
4. Create a pipeline layout and graphics pipeline.
5. Deliberately mismatch one vertex attribute location in a separate test and observe diagnostics.
6. Correct the interface and render a coloured triangle.
7. Record pipeline configuration and shader compiler version.

### 5. Independent practice
Add a transform uniform to move the triangle. Document the descriptor binding, buffer layout, shader location and update frequency. Compare a push constant for a small per-draw value with a uniform buffer for larger or frequently reused data. State why the choice depends on device limits and update patterns.

### 6. Knowledge check
1. What does a vertex shader commonly produce?  
   **Answer:** Clip-space position and per-vertex outputs for later stages.
2. What does a fragment shader commonly calculate?  
   **Answer:** Candidate fragment outputs such as colour.
3. Why must descriptor layouts match shader bindings?  
   **Answer:** They define the resource interface expected by the shader.
4. What is a pipeline layout?  
   **Answer:** It defines descriptor set layouts and push-constant ranges used by a pipeline.
5. Does successful shader compilation guarantee correct rendering?  
   **Answer:** No. Interface, pipeline state, resource binding and synchronization can still be wrong.

### 7. Mastery evidence
Submit shader sources, compiler output, pipeline configuration, validation logs and a rendered result. Include a diagram linking shader inputs to vertex buffers and descriptors.

### 8. References
- Vulkan Guide, Shader Modules: https://docs.vulkan.org/guide/latest/shaders.html — free guide.
- Vulkan specification, shader interfaces and pipelines: https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html — free specification.
- GLSL specification: https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.pdf — free specification.
- Vulkan Tutorial, Graphics Pipeline: https://vulkan-tutorial.com/Drawing_a_triangle/Graphics_pipeline_basics/Introduction — free tutorial.
- Khronos SPIR-V documentation: https://www.khronos.org/spir/ — free format documentation.

## Day 5: Command buffers, queues and synchronization

**Study time:** 110–140 minutes  
**Prerequisites:** Vulkan pipelines, buffers, memory allocation and asynchronous execution concepts.  
**Tools:** Vulkan SDK, validation layers and a minimal renderer.

### Learning outcomes
1. Explain command pools, command buffers and queue submission.
2. Record a render pass or dynamic-rendering sequence using explicit state.
3. Distinguish CPU-side command recording from GPU execution.
4. Use fences and semaphores for appropriate synchronization.
5. Identify common lifetime and ordering errors in multi-frame rendering.

### 1. Command recording model
Vulkan commands are recorded into command buffers and submitted to queues. Recording a command does not mean the GPU has executed it. A command buffer is allocated from a command pool associated with a queue family. The application must obey command-buffer state and reset rules.

### 2. Worked frame lifecycle
A simplified frame:
1. acquire a swapchain image;
2. wait for any fence associated with the frame slot;
3. record commands that render to the acquired image;
4. submit the command buffer, waiting on the image-available semaphore;
5. signal a render-finished semaphore;
6. present the image, waiting on the render-finished semaphore;
7. associate a fence with submission completion before reusing frame resources.

Exact synchronization details depend on the chosen swapchain and synchronization model. Follow the current tutorial/specification for the Vulkan version used.

### 3. Fences and semaphores
A fence is commonly used by the host to determine when submitted work has completed. A semaphore coordinates ordering between queue operations or presentation. A pipeline barrier handles memory dependencies and execution ordering within command streams. These mechanisms are not interchangeable; select the one that expresses the dependency required.

### 4. Guided lab
1. Create a command pool and allocate a primary command buffer.
2. Record a render operation.
3. Submit it to a graphics queue.
4. Wait on a fence before reusing command resources.
5. Add two frames in flight using separate per-frame synchronization objects.
6. Use validation layers to identify an incorrect reuse or missing dependency in a controlled test.
7. Correct the issue and document the resource state transitions.

### 5. Independent practice
Draw a timeline showing CPU recording, queue submission, GPU execution and presentation for two frames. Identify every resource that must remain alive until completion. Explain how you would prevent writing to a uniform buffer while the GPU is still reading it.

### 6. Knowledge check
1. Does recording a command buffer execute it immediately?  
   **Answer:** No. It must be submitted to a queue.
2. What does a fence commonly synchronize?  
   **Answer:** Host observation of completion of submitted GPU work.
3. What is a semaphore used for?  
   **Answer:** Ordering/synchronization between queue operations and related GPU work.
4. Why separate frame resources?  
   **Answer:** To avoid reusing resources while earlier GPU work still references them.
5. Is a pipeline barrier the same as a host fence?  
   **Answer:** No. They express different execution and memory dependencies.

### 7. Mastery evidence
Submit command-buffer code, frame timeline, validation output and a resource-lifetime table. Demonstrate at least two frames without synchronization warnings.

### 8. References
- Vulkan Guide, Synchronization: https://docs.vulkan.org/guide/latest/synchronization.html — free official guide.
- Vulkan specification, synchronization: https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html — free specification.
- Vulkan Tutorial, Drawing a Frame: https://vulkan-tutorial.com/Drawing_a_triangle/Drawing/Frames_in_flight — free tutorial.
- Khronos Synchronization Examples: https://github.com/KhronosGroup/Vulkan-Docs/wiki/Synchronization-Examples — free examples.
- Vulkan validation layers: https://github.com/KhronosGroup/Vulkan-ValidationLayers — open-source project; inspect licence.

## Day 6: Textures, image layouts, samplers and sampling

**Study time:** 110–140 minutes  
**Prerequisites:** Buffers, memory allocation, shaders, command buffers and synchronization.  
**Tools:** Vulkan SDK, small image asset created for the lesson, image conversion tool and validation layers.

### Learning outcomes
1. Distinguish a Vulkan image, image view and sampler.
2. Explain image layouts and why layout transitions are required.
3. Upload texture data using a staging buffer.
4. Configure filtering, address modes and mip levels.
5. Diagnose incorrect texture output caused by format, layout, coordinate or synchronization errors.

### 1. Texture resources
A texture is represented by an image resource. An image view describes how a shader or other operation accesses that image. A sampler defines how texture coordinates are filtered and addressed. The shader samples through a combined or separate descriptor arrangement, depending on the design.

Images have layouts that describe how they are intended to be used. Layout transitions establish valid usage and dependencies. A texture uploaded as transfer destination must transition to a shader-readable layout before sampling.

### 2. Worked upload path
1. Create a staging buffer in host-visible memory.
2. Copy pixel bytes into the mapped allocation.
3. Create a device-local image with transfer-destination and sampled usage.
4. Transition image from undefined to transfer-destination layout.
5. Copy buffer data into the image.
6. Transition to shader-read-only layout with the appropriate access and stage dependency.
7. Create an image view and sampler.
8. Bind the descriptor and sample in the fragment shader.

This sequence is a conceptual outline; exact barrier parameters depend on the synchronization model and queue family.

### 3. Sampling and mipmaps
Nearest filtering selects a nearby texel; linear filtering blends nearby texels. Address modes control behaviour outside the 0–1 coordinate range (repeat, clamp, mirror or border). Mipmaps provide prefiltered lower-resolution images to reduce aliasing and texture bandwidth when surfaces are distant or small on screen.

Mip generation may use GPU blits or CPU-generated levels depending on format support and device capabilities. Query format features rather than assuming linear blit support.

### 4. Guided lab
1. Create a 256×256 checkerboard image.
2. Upload it with a staging buffer.
3. Create an image view and sampler.
4. Sample it in a fragment shader.
5. Change nearest to linear filtering and compare.
6. Change address mode and inspect texture coordinates near edges.
7. Add mip levels if the chosen format supports the required operations.
8. Use validation layers to check image layout and synchronization.

### 5. Independent practice
Implement a texture loader for a small PNG or generated image. Validate dimensions, format and memory size before allocation. Document the image layout transitions, descriptor binding and sampler settings. Include a test for unsupported format capability and a fallback path.

### 6. Knowledge check
1. What does an image view do?  
   **Answer:** It defines how an image resource is accessed and interpreted.
2. What does a sampler control?  
   **Answer:** Filtering and addressing behaviour when sampling a texture.
3. Why transition image layouts?  
   **Answer:** The image must be in a layout compatible with its next use, with correct dependencies.
4. What is a mipmap?  
   **Answer:** A sequence of progressively lower-resolution image levels used for filtering and performance.
5. Does every image format support linear blitting?  
   **Answer:** No. Query format capabilities.

### 7. Mastery evidence
Submit texture-loader source, generated image, resource diagram, layout transition sequence, validation logs and a comparison of sampling modes. State the format and device used.

### 8. References
- Vulkan specification, images and samplers: https://registry.khronos.org/vulkan/specs/latest/html/vkspec.html — free specification.
- Vulkan Tutorial, Texture Mapping: https://vulkan-tutorial.com/Texture_mapping/Images — free tutorial.
- Vulkan Guide, Image Layouts: https://docs.vulkan.org/guide/latest/image_layouts.html — free guide.
- Khronos Vulkan Samples: https://github.com/KhronosGroup/Vulkan-Samples — open-source examples; inspect licence.
- KTX specification and tools: https://www.khronos.org/ktx/ — free texture-format documentation and tooling.

## Day 7: WebGPU programming model and browser GPU access

**Study time:** 110–140 minutes  
**Prerequisites:** Graphics pipeline, shaders, buffers, command submission and JavaScript/TypeScript basics.  
**Tools:** A modern WebGPU-capable browser, WebGPU Fundamentals tutorials and a local development server.

### Learning outcomes
1. Explain the WebGPU adapter, device, queue, buffer, texture and pipeline model.
2. Request GPU capabilities and handle unsupported environments.
3. Create a compute or render pipeline using WGSL.
4. Manage buffer usage flags, mapping and command submission.
5. Compare WebGPU's validation and resource model with Vulkan at a conceptual level.

### 1. WebGPU architecture
WebGPU provides a modern API for graphics and compute in web applications. The application requests an adapter, then a device. The device creates buffers, textures, shader modules and pipelines. Commands are recorded through encoders and submitted to a queue. The browser and implementation validate operations and mediate access to the GPU.

The API is asynchronous in important places and capability support varies by browser, operating system and device. A robust application must handle the absence of WebGPU gracefully.

### 2. Worked capability check
```javascript
if (!navigator.gpu) {
  throw new Error("WebGPU is not available in this browser");
}
const adapter = await navigator.gpu.requestAdapter();
if (!adapter) {
  throw new Error("No compatible GPU adapter was found");
}
const device = await adapter.requestDevice();
```

This checks API and adapter availability, but a real application must also handle device loss, limits, required features and errors from later resource creation.

### 3. Guided lab
1. Run a minimal WebGPU sample from a local secure context.
2. Request an adapter and device.
3. Inspect supported limits and features.
4. Create a small WGSL shader module.
5. Build a render pipeline and draw a triangle.
6. Add a fallback message for unsupported devices.
7. Simulate device loss where the browser supports it and explain recovery.

### 4. Compute pipeline extension
Create a compute shader that adds two arrays of numbers. Define input/output buffers with the correct usage flags, bind them through a bind group, dispatch workgroups and read back the output. Explain workgroup size and bounds checks; a shader must not access beyond the logical array length when the dispatch size is rounded up.

### 5. Independent practice
Build a browser page that renders a triangle and runs a small compute operation. Record browser version, GPU adapter information where available, shader code, output verification and fallback behaviour. Do not expose detailed device identifiers unnecessarily in public telemetry.

### 6. Knowledge check
1. What does requestAdapter return conceptually?  
   **Answer:** A compatible GPU adapter or null if none is available.
2. Why handle device loss?  
   **Answer:** GPU devices can be reset or become unavailable; applications need a recovery strategy.
3. What is WGSL?  
   **Answer:** The shader language used by WebGPU.
4. Why bounds-check compute shaders?  
   **Answer:** Workgroup dispatch may cover more invocations than the logical data length.
5. Is WebGPU available in every browser/device combination?  
   **Answer:** No. Support depends on browser, OS, hardware and security context.

### 7. Mastery evidence
Submit source, WGSL shaders, rendered/compute output, capability report, error handling and browser/device version. Include a fallback demonstration.

### 8. References
- W3C WebGPU specification: https://www.w3.org/TR/webgpu/ — free standard.
- WebGPU Fundamentals: https://webgpufundamentals.org/ — free tutorials.
- MDN WebGPU API: https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API — free documentation.
- WGSL specification: https://www.w3.org/TR/WGSL/ — free standard.
- Chrome WebGPU documentation: https://developer.chrome.com/docs/web-platform/webgpu — free browser documentation.

## Day 8: Real-time graphics performance, profiling and frame budgets

**Study time:** 110–140 minutes  
**Prerequisites:** Graphics pipeline, Vulkan/WebGPU command flow, buffers, shaders and basic performance measurement.  
**Tools:** RenderDoc or browser GPU profiling tools, frame-time capture, a simple renderer and a repeatable test scene.

### Learning outcomes
1. Distinguish CPU-bound and GPU-bound rendering.
2. Calculate frame budgets for common refresh rates.
3. Measure frame time and identify bottlenecks using a profiler.
4. Explain overdraw, draw-call overhead, bandwidth, shader cost and synchronization stalls.
5. Apply one optimization at a time and verify that visual correctness is preserved.

### 1. Frame budgets
At 60 frames per second, the frame interval is approximately 16.67 ms. At 120 FPS, it is approximately 8.33 ms. This is the total budget for CPU work, GPU work, synchronization and presentation under the relevant pipeline. A renderer may overlap CPU and GPU work, but stalls and queue dependencies can reduce throughput.

Average FPS can hide spikes. Frame-time percentiles and worst observed frames often reveal stutter more clearly.

### 2. Bottleneck categories
- **CPU-bound:** command generation, scene traversal, draw-call submission or synchronization overhead.
- **GPU-bound:** vertex/fragment workload, compute, fill rate or bandwidth.
- **Memory-bound:** resource traffic or cache behaviour.
- **Synchronization-bound:** CPU/GPU waits or unnecessary queue dependencies.

Do not optimize based on intuition alone. Capture a baseline first.

### 3. Worked calculation
A scene renders 60 FPS on average, but one frame takes 40 ms. That frame exceeds a 16.67 ms 60-Hz budget by about 23.33 ms. The average alone can hide the hitch. Report median, 95th percentile and 99th percentile frame time alongside average throughput.

### 4. Guided profiling lab
1. Create a fixed camera path and deterministic scene.
2. Capture at least 1,000 frames after a warm-up period.
3. Record frame-time distribution and GPU/CPU timings if available.
4. Use a frame debugger to identify expensive passes or excessive draw calls.
5. Change one factor: reduce resolution, simplify shader, reduce overdraw or batch geometry.
6. Repeat the same capture and compare.
7. Verify image quality and ensure no hidden test conditions changed.

### 5. Independent practice
Prepare a performance report comparing baseline and one optimized renderer. Include hardware, driver, API, resolution, scene complexity, capture duration, warm-up, frame-time percentiles and visual differences. Explain why the result may not generalize to another GPU.

### 6. Knowledge check
1. What is the 60-FPS frame budget?  
   **Answer:** Approximately 16.67 milliseconds per frame.
2. Does high average FPS guarantee smooth animation?  
   **Answer:** No. Frame-time spikes can cause visible stutter.
3. What does a GPU-bound workload indicate?  
   **Answer:** GPU execution is the limiting factor under the measured workload.
4. Why change one optimization at a time?  
   **Answer:** It isolates cause and effect.
5. Why record hardware and driver?  
   **Answer:** Performance depends on implementation and configuration.

### 7. Mastery evidence
Submit raw frame-time data, profiling capture, baseline/optimized comparison, environment record and a written bottleneck argument. Do not claim an optimization without a repeatable measurement.

### 8. References
- RenderDoc documentation: https://renderdoc.org/docs/ — free tool documentation.
- Vulkan profiling and tools: https://docs.vulkan.org/guide/latest/ — free guide.
- WebGPU Fundamentals, performance: https://webgpufundamentals.org/ — free tutorials.
- GPUOpen performance resources: https://gpuopen.com/learn/ — free AMD technical material.
- NVIDIA Nsight Graphics documentation: https://developer.nvidia.com/nsight-graphics — tool availability and terms vary.

## Day 9: Unreal Engine rendering concepts and engine-level architecture

**Study time:** 110–140 minutes  
**Prerequisites:** Graphics pipeline, shaders, materials, GPU profiling and basic C++ or visual scripting.  
**Tools:** Unreal Engine 5 installation if hardware permits; otherwise use official documentation and a small sample project. Check current licensing and hardware requirements.

### Learning outcomes
1. Explain the relationship between meshes, materials, shaders, lights, cameras and render passes.
2. Describe high-level concepts such as deferred rendering, forward rendering, virtualized geometry and temporal upscaling.
3. Use profiling tools to identify an expensive scene component.
4. Distinguish engine abstractions from the underlying GPU pipeline.
5. Evaluate trade-offs in quality, performance and platform compatibility.

### 1. Engine abstraction
A game engine coordinates asset loading, scene representation, animation, physics, lighting, rendering and platform services. The renderer translates scene state into GPU resources and commands. An engine may hide much of the API boilerplate, but developers still need to understand materials, draw calls, shader permutations, texture memory and frame budgets.

### 2. Rendering approaches
Deferred rendering stores intermediate surface attributes in buffers and performs lighting later. Forward rendering computes lighting during geometry rendering and can be attractive for some workloads, especially when transparency or multisampling is important. Neither is universally superior.

Virtualized geometry systems reduce manual level-of-detail work by managing geometry detail dynamically. Temporal upscaling reconstructs higher-resolution output using information across frames; it can introduce artifacts such as ghosting or disocclusion errors.

### Worked example: estimate a frame budget

At 60 frames per second, the total frame budget is approximately 1,000/60 = 16.67 ms. If CPU submission takes 3 ms, GPU work takes 11 ms and synchronization stalls take 4 ms, the critical path may exceed the budget depending on overlap. The measured frame time is not always the simple sum because CPU and GPU can execute asynchronously. Use a GPU capture or timestamp queries to identify where the pipeline actually waits.

### 3. Guided lab
1. Open a small official Unreal sample project.
2. Identify static mesh, material, light and camera actors.
3. Inspect material graph and texture dependencies.
4. Use the built-in profiling/statistics tools to record draw calls, frame time and memory.
5. Change one material or lighting setting and capture the difference.
6. Profile at two resolutions and explain the change in GPU load.
7. Record engine version, renderer path and hardware.

### 4. Independent practice
Prepare a scene optimization report. Identify three expensive assets or effects, propose a change for each and test one change. Report visual quality, frame time and memory before/after. Do not claim a universal performance benefit from one scene.

### 5. Knowledge check
1. What does a material describe?  
   **Answer:** Surface appearance and shading parameters used by the renderer.
2. What is deferred rendering?  
   **Answer:** A rendering approach that stores geometry/surface data before a later lighting stage.
3. Does virtualized geometry eliminate all performance costs?  
   **Answer:** No. It changes geometry management but does not remove shading, memory, bandwidth or scene costs.
4. What can temporal upscaling artifacts look like?  
   **Answer:** Ghosting, disocclusion errors or temporal instability.
5. Why profile before optimizing?  
   **Answer:** To identify the actual bottleneck and measure the effect of a change.

### 6. Mastery evidence
Submit scene screenshots, engine version, profiling captures, asset/material analysis and an optimization report with measured results and limitations.

### 7. References
- Unreal Engine documentation: https://dev.epicgames.com/documentation/en-us/unreal-engine — free documentation; engine terms and licensing apply.
- Unreal Engine rendering: https://dev.epicgames.com/documentation/en-us/unreal-engine/rendering-and-shading-in-unreal-engine — free documentation.
- Unreal Insights: https://dev.epicgames.com/documentation/en-us/unreal-engine/unreal-insights-in-unreal-engine — free profiling documentation.
- Epic Games learning resources: https://dev.epicgames.com/community/learning — free materials; account may be required.
- GPUOpen: https://gpuopen.com/learn/ — free graphics/performance resources.

## Day 10: Interactive graphics capstone and technical defense

**Study time:** 2–3 project days plus a 20–30 minute defense  
**Prerequisites:** Days 1–9 of this track.  
**Tools:** Vulkan or WebGPU, a supported GPU/browser, profiling tools, Git and a presentation/reporting tool.

### Capstone brief
Build a small interactive graphics application that demonstrates a rendering pipeline, explicit resource management, shader logic, synchronization and measured performance. A simple scene with a textured object and camera controls is sufficient if the implementation is correct and reproducible. Do not prioritize visual complexity over technical correctness.

### Learning outcomes
You will demonstrate that you can:
1. define a rendering goal and performance budget;
2. select Vulkan or WebGPU and justify the API;
3. implement resource creation and lifetime management;
4. write and validate shaders;
5. manage command submission and synchronization;
6. load textures and configure sampling;
7. profile the application and optimize a measured bottleneck;
8. document limitations and defend design choices.

### 1. Required deliverables
- problem statement and acceptance criteria;
- architecture diagram and render-pipeline description;
- API/SDK/browser/driver versions;
- source code and shader sources;
- resource and synchronization diagrams;
- texture/asset provenance and licence;
- validation-layer or browser diagnostics;
- frame-time data and profiling capture;
- baseline and optimized comparison;
- clean setup/build instructions;
- report and oral defense.

### 2. Suggested project
Render a textured object with:
- vertex/index buffers;
- model/view/projection transforms;
- vertex and fragment shaders;
- one sampled texture;
- camera movement;
- depth testing;
- a measured frame-time baseline;
- one verified optimization.

If using WebGPU, include adapter/device fallback and device-loss handling. If using Vulkan, include validation layers and explicit synchronization.

### Worked example: resource lifetime across frames

Suppose a texture is uploaded into a GPU image and then sampled by a draw command. The upload command must complete and the image must be transitioned to a layout suitable for sampling before the draw reads it. The application must also keep the image, view and sampler alive until all submitted work that references them has completed. Destroying a resource immediately after command submission is unsafe because submission is asynchronous; use the API's synchronization primitives and lifetime rules.

### Guided practice
1. Create a small scene with one vertex buffer, one index buffer and one texture.
2. Draw the resource-lifetime graph from creation through upload, use and destruction.
3. Add validation layers or browser diagnostics.
4. Trigger a resize or device-loss event and handle recreation or graceful failure.
5. Capture one frame and inspect pipeline state and resource bindings.
6. Measure frame time before and after one change.
7. Rebuild from a clean checkout and confirm the same output.

### Independent practice
Add a second textured object and compare per-object draw calls with a batched or instanced approach. Measure CPU submission time, GPU frame time and memory use. Explain whether the change improves the measured bottleneck and what trade-off it introduces.

### Knowledge check
1. Why can a resource not always be destroyed immediately after command submission? **Answer:** GPU work is asynchronous and may still reference it.
2. What does a layout transition communicate in Vulkan? **Answer:** It establishes the intended use of an image and participates in synchronization and access rules.
3. What is the purpose of validation layers? **Answer:** They detect many API misuse patterns during development; they do not prove rendering correctness.
4. Why measure CPU and GPU time separately? **Answer:** The pipeline overlaps work, and the limiting stage may not be the CPU.
5. What is device loss? **Answer:** A GPU/device execution failure that requires the application to handle invalidated work/resources according to the API.

### 3. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| Pipeline and API reasoning | 15% | Architecture and API choice |
| Resource management | 20% | Buffers, images and lifetimes |
| Shader and rendering correctness | 20% | Source, output and validation |
| Synchronization | 15% | Command flow and correctness |
| Profiling and optimization | 15% | Reproducible performance data |
| Reproducibility and defense | 15% | Clean build, report and oral defense |

### 4. Defense questions
- What is the render pipeline and where are vertices transformed?
- Which resources are host-visible and which are device-local?
- How do you know a buffer/image is no longer in use before destroying it?
- What synchronization dependency protects the texture upload?
- Which profiling result identified the bottleneck?
- What trade-off did the optimization introduce?
- Which hardware/API limitations remain?

### 5. Mastery evidence
Submit repository, setup/build commands, screenshots or short capture, shaders, validation logs, resource diagram, frame-time data, profiling capture and defense. State any feature not implemented. Do not fabricate benchmark results.

### 6. References
- Vulkan specification and guide: https://docs.vulkan.org/ — free official documentation.
- WebGPU and WGSL specifications: https://www.w3.org/TR/webgpu/ and https://www.w3.org/TR/WGSL/ — free standards.
- RenderDoc: https://renderdoc.org/docs/ — free tool documentation.
- Unreal Engine documentation: https://dev.epicgames.com/documentation/en-us/unreal-engine — free docs; licensing applies.
- Git documentation: https://git-scm.com/doc — free official documentation.

