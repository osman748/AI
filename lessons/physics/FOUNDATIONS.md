# Physics Foundations: A 20-Day Guided Programme

**Open resources:** [Nova's curated open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](https://github.com/osman748/AI/blob/main/docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


This first-year pathway builds a quantitative model of the physical world, from measurement and mechanics to waves, thermodynamics, electromagnetism and optics. Each lesson connects mathematical representations to physical interpretation. A numerical answer without units, assumptions and a reasonableness check is incomplete.

## Day 1: Measurement, units and uncertainty

**Learning outcomes.** Use SI base and derived units; distinguish precision from accuracy; propagate simple uncertainty; report measurements with justified significant figures.

**Instruction.** Physics begins with operational measurement. A physical quantity is a number multiplied by a unit; the number alone is incomplete. SI base units include metre, kilogram, second, ampere, kelvin, mole and candela. Derived units combine them: a newton is kg·m/s² and a joule is kg·m²/s². Accuracy describes closeness to a reference value; precision describes repeatability. Random uncertainty produces scatter, while systematic error shifts measurements consistently. Report uncertainty at a precision consistent with the measurement and do not claim more digits than the instrument supports.

**Worked example.** A cart travels 2.40 m in 1.20 s. Its average speed is 2.00 m/s. If distance uncertainty is ±0.01 m and time uncertainty is ±0.02 s, a first-order relative uncertainty estimate for the quotient is about 0.01/2.40 + 0.02/1.20 ≈ 0.021, or 2.1%; the speed is approximately 2.00 ± 0.04 m/s.

**Guided practice.** Convert 72 km/h to m/s by writing the unit factors explicitly. Check that kilometres and hours cancel, leaving metres per second.

**Independent practice.** Measure a repeated interval using a stopwatch or video frames. Record at least five trials, calculate mean and spread, identify likely systematic effects and explain how the apparatus limits the result.

**Knowledge check.** Why is 2.0 m not the same reported precision as 2.00 m? What is a systematic error? Why must a derived quantity carry derived units?

**Mastery evidence.** Submit a measurement table, unit conversions, an uncertainty calculation and a short error analysis separating random from systematic effects.

**References**
1. NIST, SI units and the International System of Units: https://www.nist.gov/pml/owm/metric-si/si-units (free official reference; public technical information, but verify reuse notices for reproduced material).
2. OpenStax, *University Physics Volume 1*, units and measurement: https://openstax.org/details/books/university-physics-volume-1 (free-to-read textbook; check the edition's licence before reuse).

**Further practice:** Convert a measurement between SI units and propagate a stated instrument resolution into a derived quantity. Compare random scatter with a systematic offset and explain why calibration and repeated readings address different sources of uncertainty.

**Evidence:** Submit the unit conversion, uncertainty calculation and calibration explanation.

**Instructor extension:** Ask learners to repeat the uncertainty calculation with a calibration offset and explain why taking more readings does not remove systematic bias. Require them to report the measurement range and traceability of the reference instrument.

**Physics review:** State the measurement model, unit system and uncertainty convention. Distinguish instrument resolution, calibration bias and repeatability before interpreting the final number.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 2: One-dimensional motion and graphs

**Learning outcomes.** Interpret position, displacement, velocity and acceleration; read motion graphs; use constant-acceleration equations with consistent sign conventions.

**Instruction.** Position locates an object relative to an origin. Displacement is final minus initial position and includes direction; distance is the path length and is non-negative. Average velocity is displacement divided by elapsed time. Acceleration is the rate of change of velocity. On a position-time graph, slope is velocity; on a velocity-time graph, slope is acceleration and signed area is displacement. Constant-acceleration equations are valid only when acceleration is approximately constant over the interval.

**Worked example.** A runner starts at 2 m/s and accelerates at 1.5 m/s² for 4 s. Final velocity is v = u + at = 2 + 1.5(4) = 8 m/s. Displacement is s = ut + ½at² = 8 + 12 = 20 m. Check the units: metres per second times seconds gives metres.

**Guided practice.** Sketch velocity against time for a car that slows uniformly from 20 m/s to rest in 5 s. Calculate acceleration and displacement from the graph.

**Independent practice.** Analyse a short video of a rolling object. Estimate positions at equal time intervals, plot position and velocity, and state whether acceleration is constant. Explain frame-rate and measurement uncertainty.

**Knowledge check.** Can displacement be zero while distance is positive? What does a negative velocity mean? Which graph area represents displacement?

**Mastery evidence.** Submit a labelled motion graph, a solved constant-acceleration problem and a paragraph explaining the sign convention.

**References**
1. OpenStax, *University Physics Volume 1*, motion along a straight line: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; verify licence and chapter numbering).
2. MIT OpenCourseWare, 8.01SC Classical Mechanics, kinematics: https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/ (free course materials; item-level reuse terms apply).

**Further practice:** Interpret position–time, velocity–time and acceleration–time graphs for the same motion. Calculate displacement from signed area and explain why distance and displacement can differ.

**Evidence:** Submit all three motion graphs and displacement/velocity calculations.

**Instructor extension:** Ask learners to differentiate the position function and integrate the velocity graph, then compare both routes. Discuss sign conventions and why the area under a velocity curve is displacement rather than total distance.

**Physics review:** Keep the sign convention visible on each graph and distinguish displacement from distance. State whether the motion is one-dimensional and how the time origin is chosen.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 3: Vectors and two-dimensional motion

**Learning outcomes.** Resolve vectors into components; add vectors; model projectile motion; distinguish horizontal and vertical motion.

**Instruction.** Displacement, velocity, acceleration and force are vectors. A vector's components depend on the chosen coordinate axes, but the physical vector does not. For magnitude A at angle θ from the positive x-axis, Ax = A cos θ and Ay = A sin θ. In ideal projectile motion without air resistance, horizontal acceleration is zero and vertical acceleration is −g. The two components share the same elapsed time but can be analysed independently.

**Worked example.** A ball is launched at 20 m/s at 30° above horizontal. Its initial components are vx = 20 cos 30° ≈ 17.3 m/s and vy = 20 sin 30° = 10 m/s. Time to return to launch height is 2vy/g ≈ 2.04 s. Horizontal range is about 17.3 × 2.04 ≈ 35.3 m, assuming level ground and negligible drag.

**Guided practice.** Resolve a 50 N force at 40° into horizontal and vertical components. Verify that each component is smaller than the original magnitude.

**Independent practice.** Use a projectile-motion simulator to vary launch angle while holding speed fixed. Record range and maximum height, compare with equations and explain why the ideal model differs from a real ball.

**Knowledge check.** Why is horizontal velocity constant in the ideal model? What does the negative sign on g indicate? Why can the same vector have different components in different coordinate systems?

**Mastery evidence.** Submit a vector diagram, component calculations, a projectile prediction and a comparison with simulated or measured data.

**References**
1. OpenStax, *University Physics Volume 1*, vectors and projectile motion: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; confirm the relevant chapter and licence).
2. PhET, Projectile Motion interactive simulation: https://phet.colorado.edu/en/simulations/projectile-motion (free browser simulation; review the current use and attribution terms).

**Further practice:** Resolve a projectile's velocity into horizontal and vertical components and calculate its position at a stated time. Explain why horizontal and vertical motions share time but have different accelerations.

**Evidence:** Submit the component diagram, trajectory calculation and time interpretation.

**Instructor extension:** Change the launch angle while keeping speed fixed and compare range and maximum height. Ask learners to state which conclusions depend on equal launch and landing heights and negligible air resistance.

**Physics review:** State the launch and landing heights and whether air resistance is neglected. The ideal projectile equations are not a universal model for every object or speed.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 4: Newton's laws and free-body diagrams

**Learning outcomes.** State Newton's three laws; draw free-body diagrams; apply ΣF = ma; distinguish action-reaction pairs from balanced forces.

**Instruction.** Newton's first law describes motion when net external force is zero. The second law relates net force to acceleration: ΣF = ma. The third law says interacting bodies exert equal and opposite forces on each other; these forces act on different bodies and therefore do not cancel on a single-body diagram. A free-body diagram isolates one object and shows only forces acting on it. Choose axes to simplify components, then write one equation per axis.

**Worked example.** A 4 kg trolley experiences a 20 N horizontal pull and 4 N opposing friction. Net horizontal force is 16 N, so acceleration is 16/4 = 4 m/s². The trolley's weight and normal force cancel vertically if there is no vertical acceleration.

**Guided practice.** Draw the forces on a book resting on a horizontal table. Explain why the normal force and weight act on the same object and balance only if vertical acceleration is zero.

**Independent practice.** Analyse a crate pulled by a rope at an angle. Resolve tension into components, include friction and calculate acceleration. State whether friction is kinetic or static and justify the choice.

**Knowledge check.** Why do action-reaction forces not cancel on one free-body diagram? What is the difference between mass and weight? When is ΣF = 0?

**Mastery evidence.** Submit three free-body diagrams, component equations and one complete force-to-acceleration calculation with units.

**References**
1. OpenStax, *University Physics Volume 1*, Newton's laws of motion: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; verify licence).
2. MIT OpenCourseWare, 8.01SC Classical Mechanics, Newton's laws and forces: https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/ (free course materials; item-level terms apply).

**Further practice:** Draw a free-body diagram for an object on an incline and resolve weight into parallel and perpendicular components. Explain how an omitted normal force or incorrect friction direction changes the result.

**Evidence:** Submit the free-body diagram, force components and friction reasoning.

**Instructor extension:** Compare the same object on two incline angles and identify the threshold for impending motion. Ask learners to justify the friction direction from the tendency of relative motion.

**Physics review:** Include all real forces and justify the friction direction. A free-body diagram is the starting point for the model, not a decorative sketch.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 5: Friction, circular motion and constraints

**Learning outcomes.** Distinguish static and kinetic friction; calculate centripetal acceleration; analyse constrained motion; avoid treating centripetal force as an additional interaction.

**Instruction.** Static friction adjusts up to a maximum μsN to prevent relative motion. Kinetic friction is approximately μkN when surfaces slide. In circular motion, velocity changes direction even when speed is constant. The inward acceleration is ac = v²/r = ω²r. The net inward force is supplied by real interactions such as tension, friction or gravity; “centripetal force” names the net radial requirement, not a separate force to add to a diagram.

**Worked example.** A 0.5 kg object moves at 4 m/s in a circle of radius 2 m. Its centripetal acceleration is 16/2 = 8 m/s², so the required inward net force is 0.5 × 8 = 4 N. A string tension of 4 N would supply this force if no other radial forces act.

**Guided practice.** A car rounds a flat curve. Identify the interaction that supplies the inward force and explain what happens if friction is insufficient.

**Independent practice.** Use a rotating-object simulation or video to estimate speed and radius. Predict the inward acceleration, then vary one quantity and test the squared dependence on speed.

**Knowledge check.** Can an object accelerate at constant speed? Why is centripetal force not an extra force? How does doubling speed affect required inward force at fixed radius?

**Mastery evidence.** Submit a radial free-body diagram, a circular-motion calculation and a short explanation of a limiting-friction case.

**References**
1. OpenStax, *University Physics Volume 1*, friction and uniform circular motion: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; check licence).
2. PhET, Forces and Motion: Basics simulation: https://phet.colorado.edu/en/simulations/forces-and-motion-basics (free browser simulation; verify attribution terms).

**Further practice:** Compare static and kinetic friction in a circular-motion scenario. Identify the maximum available centripetal force and explain what happens when the required force exceeds it.

**Evidence:** Submit the force comparison, circular-motion calculation and limiting condition.

**Instructor extension:** Compare the required centripetal force with the maximum static friction available. Ask learners to identify the speed at which the object can no longer follow the circular path.

**Physics review:** State the constraint and available friction force. The circular-motion equation describes the net radial force, not an additional force.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 6: Work, energy and power

**Learning outcomes.** Calculate work by a constant force; use kinetic and potential energy; apply conservation of energy; interpret power and efficiency.

**Instruction.** Work is energy transfer by a force acting through displacement. For constant force, W = Fd cos θ. Kinetic energy is ½mv²; near Earth's surface gravitational potential energy is mgh relative to a chosen reference level. The work-energy theorem states net work equals change in kinetic energy. Mechanical energy is conserved when only conservative forces do work; friction and drag transfer mechanical energy into thermal or other forms. Power is the rate of energy transfer.

**Worked example.** A 2 kg object falls 3 m from rest. Ignoring air resistance, the loss in gravitational potential energy is mgh = 2 × 9.8 × 3 = 58.8 J. At the bottom its kinetic energy is 58.8 J, so v = √(2K/m) = √58.8 ≈ 7.67 m/s.

**Guided practice.** A 10 N force moves a box 5 m at 60° to the direction of travel. Calculate work and explain why the perpendicular component transfers no energy through that displacement.

**Independent practice.** Measure the energy input and useful output of a simple lifting or electrical device. Estimate efficiency and identify where energy is transferred or dissipated.

**Knowledge check.** Can a force do zero work while acting on an object? What is the difference between energy and power? Why is mechanical energy not conserved with friction?

**Mastery evidence.** Submit work calculations, an energy bar chart and an efficiency estimate with system boundaries clearly stated.

**References**
1. OpenStax, *University Physics Volume 1*, work and kinetic energy: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; verify licence).
2. MIT OpenCourseWare, 8.01SC Classical Mechanics, work and energy: https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/ (free course materials; item-level reuse terms apply).

**Further practice:** Calculate work from a variable force using an area or integral and compare it with the change in kinetic energy. Identify conservative and non-conservative work in the system.

**Evidence:** Submit the work calculation and energy balance with system boundary.

**Instructor extension:** Compare a constant force with a position-dependent force over the same displacement. Ask learners to explain why the area under the force–displacement graph gives work and how negative work changes mechanical energy.

**Physics review:** Identify the system and any non-conservative work. Energy conservation must include transfers across the chosen boundary.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 7: Momentum, impulse and collisions

**Learning outcomes.** Define momentum and impulse; apply momentum conservation; distinguish elastic and inelastic collisions; analyse external impulse.

**Instruction.** Linear momentum p = mv is a vector. Impulse is the time integral of net force and equals change in momentum. For an isolated system with negligible external impulse, total momentum is conserved. In an elastic collision, both momentum and total kinetic energy are conserved. In an inelastic collision, momentum is conserved but kinetic energy is transformed; in a perfectly inelastic collision, objects stick together. Always define the system before applying conservation.

**Worked example.** A 2 kg cart moving at 3 m/s collides and sticks to a stationary 1 kg cart. Initial momentum is 6 kg·m/s. Combined mass is 3 kg, so final velocity is 6/3 = 2 m/s. Kinetic energy falls from 9 J to 6 J; the difference becomes deformation, sound and internal energy.

**Guided practice.** A 0.15 kg ball changes velocity from +10 m/s to −8 m/s. Calculate the impulse and explain the sign.

**Independent practice.** Analyse a two-cart collision using measured masses and velocities. Compare momentum before and after, estimate uncertainty and explain any discrepancy through external forces or measurement error.

**Knowledge check.** Why can momentum be conserved when kinetic energy is not? What is impulse's unit? Why does the system boundary matter?

**Mastery evidence.** Submit a momentum table, impulse calculation and collision classification with an energy comparison.

**References**
1. OpenStax, *University Physics Volume 1*, linear momentum and collisions: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; check licence).
2. PhET, Collision Lab: https://phet.colorado.edu/en/simulations/collision-lab (free browser simulation; verify current attribution and use terms).

**Further practice:** Use impulse to estimate the average force during a collision and compare elastic and inelastic outcomes. Explain why momentum conservation can hold while kinetic energy decreases.

**Evidence:** Submit the impulse calculation and momentum/energy comparison.

**Instructor extension:** Compare a collision in which objects stick together with one in which they rebound. Require a momentum diagram before and after impact and a clear statement of the external impulse assumption.

**Physics review:** State the external impulse assumption and distinguish momentum conservation from kinetic-energy conservation.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 8: Rotational motion and torque

**Learning outcomes.** Relate angular and linear quantities; calculate torque; apply rotational dynamics; interpret moment of inertia.

**Instruction.** Angular displacement θ is measured in radians. Angular velocity ω is rate of angular change and angular acceleration α is its rate of change. For a point at radius r, tangential speed v = rω and tangential acceleration at = rα. Torque magnitude is τ = rF sin φ, where φ is the angle between position vector and force. Rotational dynamics uses Στ = Iα about a chosen axis. Moment of inertia I depends on mass distribution, not mass alone.

**Worked example.** A 0.4 m wrench is pulled with 50 N perpendicular to its handle. Torque is 0.4 × 50 = 20 N·m. If the same force is applied along the handle, sin 0 = 0 and torque is zero.

**Guided practice.** Compare two equal-mass disks, one with mass concentrated near the centre and one near the rim. Predict which has greater moment of inertia and explain why.

**Independent practice.** Measure the time for a rotating object to complete several revolutions. Estimate angular speed, compare with linear speed at a measured radius and discuss timing uncertainty.

**Knowledge check.** Why does a perpendicular force maximise torque? What is the rotational analogue of mass? Can an object have angular velocity without its centre of mass moving?

**Mastery evidence.** Submit torque diagrams, angular/linear conversions and one rotational dynamics calculation with axis choice explained.

**References**
1. OpenStax, *University Physics Volume 1*, fixed-axis rotation and torque: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; verify licence).
2. MIT OpenCourseWare, 8.01SC Classical Mechanics, rotational dynamics: https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/ (free course materials; item-level terms apply).

**Further practice:** Calculate torque from a force applied at an angle and compare clockwise and anticlockwise contributions. Identify the pivot and explain how the lever arm affects rotational equilibrium.

**Evidence:** Submit the torque diagram and rotational-equilibrium calculation.

**Instructor extension:** Ask learners to calculate torque about a second pivot and explain why equilibrium is independent of the chosen reference point when all forces are included.

**Physics review:** Identify the axis and moment arm for every force. Rotational equilibrium depends on the complete torque balance.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 9: Gravitation and orbital motion

**Learning outcomes.** Apply Newton's law of gravitation; distinguish gravitational field from force; model circular orbits; explain why orbital motion is continuous free fall.

**Instruction.** Two masses attract with force F = Gm₁m₂/r² along the line joining their centres. The gravitational field strength near a spherical body is approximately g = GM/r² outside it. For a circular orbit, gravity supplies the required centripetal force. An orbiting satellite is not outside gravity; it is continually falling while its tangential velocity causes it to miss the ground. The inverse-square law assumes point masses or spherical symmetry and must be used with consistent units.

**Worked example.** For a satellite in circular orbit of radius r around a planet of mass M, set GMm/r² = mv²/r. Cancel m and solve v = √(GM/r). The satellite mass cancels, so ideal orbital speed at a given radius does not depend on satellite mass.

**Guided practice.** Compare gravitational force at distance r and 2r. Use the inverse-square relationship and explain why the second force is one quarter.

**Independent practice.** Use a planetary or satellite data set to calculate orbital speed or period. State the central-body mass assumption and compare the result with a published value.

**Knowledge check.** Why does satellite mass cancel? How does gravitational force change when distance doubles? Why is an orbiting object still accelerating?

**Mastery evidence.** Submit a force derivation, inverse-square calculation and an orbital model with assumptions and units.

**References**
1. OpenStax, *University Physics Volume 1*, gravitation: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; check licence).
2. NASA, Basics of Space Flight, orbital mechanics reference: https://science.nasa.gov/learn/basics-of-space-flight/ (free educational resource; check page-specific reuse notices).

**Further practice:** Use Newton's law of gravitation to compare orbital speed at two radii. Explain how gravitational potential energy changes with distance and why circular-orbit assumptions matter.

**Evidence:** Submit the orbital calculation and gravitational-energy explanation.

**Instructor extension:** Compare two orbital radii and explain how orbital period changes. Ask learners to distinguish gravitational force, field strength and potential energy.

**Physics review:** State the orbit shape and central-mass approximation. The circular-orbit result should not be applied unchanged to every trajectory.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 10: Fluids, pressure and buoyancy

**Learning outcomes.** Calculate pressure; apply hydrostatic pressure; use Archimedes' principle; distinguish density from specific weight.

**Instruction.** Density is mass per volume. Pressure is force per area and in a static fluid increases with depth: p = p₀ + ρgh. Pressure at a given depth depends on fluid density and depth, not the container's shape. Buoyant force equals the weight of displaced fluid. An object floats when the buoyant force can balance its weight; the fraction submerged depends on the ratio of object density to fluid density for a uniform object in a uniform fluid. Fluid models may assume incompressibility and negligible viscosity.

**Worked example.** At 2 m depth in water of density 1000 kg/m³, the gauge pressure is ρgh = 1000 × 9.8 × 2 = 19,600 Pa. Absolute pressure also includes atmospheric pressure.

**Guided practice.** A submerged object displaces 0.003 m³ of water. Calculate buoyant force and compare it with a 25 N weight to predict its initial tendency.

**Independent practice.** Test floating objects with measured mass and displaced volume. Estimate density, compare predicted buoyancy with observation and discuss trapped air, shape and measurement limitations.

**Knowledge check.** Why does pressure increase with depth? What determines buoyant force? Why is gauge pressure different from absolute pressure?

**Mastery evidence.** Submit a hydrostatic calculation, buoyancy free-body diagram and density experiment report.

**References**
1. OpenStax, *University Physics Volume 1*, fluid statics and buoyancy: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; verify licence).
2. PhET, Under Pressure simulation: https://phet.colorado.edu/en/simulations/under-pressure (free browser simulation; review current terms).

**Further practice:** Calculate pressure at depth and buoyant force for a submerged object. Compare floating and sinking conditions using average density and displaced-fluid volume.

**Evidence:** Submit the pressure/buoyancy calculation and floating condition.

**Instructor extension:** Compare an object with average density below and above the fluid density. Ask learners to identify the displaced volume and explain why buoyancy equals the weight of displaced fluid.

**Physics review:** State fluid density and depth reference. Hydrostatic pressure and buoyancy models assume the relevant fluid is at rest.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 11: Oscillations, simple harmonic motion and waves

**Learning outcomes.** Describe periodic motion; use amplitude, period and frequency; relate restoring force to simple harmonic motion; interpret wave speed.

**Instruction.** Period T is the time for one cycle; frequency f = 1/T. Simple harmonic motion occurs when restoring acceleration is proportional to displacement and directed toward equilibrium: a = −ω²x. For a spring, ω = √(k/m). A travelling wave transfers energy without requiring net transport of matter. Wave speed v = fλ, where λ is wavelength. The model assumes small oscillations and ideal linear restoring behaviour when applicable.

**Worked example.** A 0.5 kg mass on a spring of stiffness 200 N/m has angular frequency ω = √(200/0.5) = 20 rad/s and period T = 2π/20 ≈ 0.314 s.

**Guided practice.** Compare two spring-mass systems. Predict the effect of doubling mass or quadrupling spring stiffness on period using the formula, not intuition alone.

**Independent practice.** Record a pendulum or spring oscillation over many cycles. Estimate period and frequency, repeat measurements, and compare with the ideal model. Explain how amplitude and damping affect the data.

**Knowledge check.** What is the relation between period and frequency? Why is acceleration negative in a = −ω²x? What does a wave transfer?

**Mastery evidence.** Submit a displacement-time graph, period estimate, spring calculation and an uncertainty discussion.

**References**
1. OpenStax, *University Physics Volume 1*, oscillations and waves: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; verify licence).
2. PhET, Masses and Springs simulation: https://phet.colorado.edu/en/simulations/masses-and-springs (free browser simulation; check attribution terms).

**Further practice:** Determine the period of a simple pendulum for a stated length and compare with a spring oscillator. Explain the small-angle approximation and energy exchange between kinetic and potential forms.

**Evidence:** Submit the period calculation and small-angle assumption note.

**Instructor extension:** Compare a pendulum's period at small and larger amplitudes and discuss when the small-angle approximation begins to fail. Ask learners to track total mechanical energy.

**Physics review:** State the small-angle and linear-restoring assumptions. Real damping and nonlinear motion can change the predicted period.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 12: Sound, resonance and wave behaviour

**Learning outcomes.** Relate sound frequency to pitch and amplitude to intensity; calculate wave behaviour; explain resonance, standing waves and Doppler shift qualitatively.

**Instruction.** Sound is a mechanical pressure wave requiring a medium. Frequency is measured in hertz; amplitude relates to pressure variation and perceived loudness but perception is logarithmic and frequency-dependent. Interference combines waves by superposition. Standing waves arise when incident and reflected waves form stable nodes and antinodes. Resonance occurs when a driving frequency couples strongly to a system's natural frequency. The Doppler effect is a change in observed frequency due to relative motion between source and observer.

**Worked example.** A sound wave travels at 340 m/s and has frequency 680 Hz. Its wavelength is λ = v/f = 0.50 m. If frequency increases while speed in the same medium stays approximately constant, wavelength decreases.

**Guided practice.** Identify nodes and antinodes in a string fixed at both ends. Explain why only certain wavelengths fit the boundary conditions.

**Independent practice.** Use a sound or wave simulator to vary frequency and observe wavelength and interference. Record the medium assumptions and explain why sound speed changes with temperature and medium.

**Knowledge check.** Why can sound not travel through a vacuum? What is a node? What changes in the Doppler effect?

**Mastery evidence.** Submit a wave diagram, wavelength calculation and short explanation of a resonance example in a musical instrument or engineered structure.

**References**
1. OpenStax, *University Physics Volume 1*, sound and wave interference: https://openstax.org/details/books/university-physics-volume-1 (free-to-read; verify licence).
2. PhET, Wave Interference simulation: https://phet.colorado.edu/en/simulations/wave-interference (free browser simulation; verify current terms).

**Further practice:** Compare standing-wave modes on a string with resonance in an air column. Identify nodes and antinodes and explain how boundary conditions determine allowed frequencies.

**Evidence:** Submit the mode diagram and boundary-condition explanation.

**Instructor extension:** Ask learners to predict how changing string tension or length shifts the allowed standing-wave frequencies. Include the distinction between a driven resonance and a free normal mode.

**Physics review:** Identify the boundary conditions and medium properties. A standing-wave pattern depends on the physical constraints at both ends.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 13: Temperature, heat and thermal expansion

**Learning outcomes.** Distinguish temperature from heat transfer; convert temperature scales; calculate thermal expansion; interpret specific heat capacity.

**Instruction.** Temperature characterises thermal state; heat is energy transferred because of a temperature difference. Celsius and kelvin increments are equal, with K = °C + 273.15. Specific heat capacity c is the energy required to raise one kilogram by one kelvin for a stated material and phase. For moderate temperature changes, Q = mcΔT. Linear thermal expansion is approximately ΔL = αL₀ΔT. Material properties can vary with temperature, and phase changes require latent heat rather than the simple temperature-rise equation.

**Worked example.** Heating 0.5 kg of water by 10 K requires Q ≈ 0.5 × 4186 × 10 = 20,930 J, assuming c remains approximately constant and no energy is lost to surroundings.

**Guided practice.** Convert 25°C to kelvin and calculate heat needed to warm 2 kg of a material with c = 900 J/(kg·K) by 15 K.

**Independent practice.** Compare thermal expansion of two materials using published coefficients. Estimate expansion of a bridge segment over a realistic temperature range and discuss why engineers provide expansion joints.

**Knowledge check.** Is heat stored in an object in the same sense as internal energy? Why is kelvin used in thermodynamic equations? When does Q = mcΔT fail?

**Mastery evidence.** Submit a heat calculation, unit conversion and thermal-expansion estimate with assumptions and material-property source.

**References**
1. OpenStax, *University Physics Volume 2*, temperature and heat: https://openstax.org/details/books/university-physics-volume-2 (free-to-read; verify licence).
2. NIST, temperature measurement and thermodynamic temperature: https://www.nist.gov/pml/owm/si-units-temperature (free official reference; check reuse notices).

**Further practice:** Calculate heat transfer using mass, specific heat and temperature change, then compare linear thermal expansion with a real structural allowance. State the material and temperature range.

**Evidence:** Submit the heat/expansion calculation and material assumptions.

**Instructor extension:** Compare two materials with different expansion coefficients and explain how a constrained joint can develop thermal stress. State why the free-expansion formula is not enough for a restrained structure.

**Physics review:** State whether expansion is free or constrained. Thermal stress requires a model of the restraint and material response.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 14: First law of thermodynamics and heat engines

**Learning outcomes.** Apply energy conservation to thermal systems; distinguish heat and work; interpret internal energy; calculate ideal efficiency limits.

**Instruction.** The first law expresses energy conservation for a thermodynamic system. With the convention that W is work done by the system, ΔU = Q − W. Heat entering the system is positive Q; work done by the system is positive W. State the sign convention before calculating. A heat engine absorbs energy from a hot reservoir, performs work and rejects some energy to a cold reservoir. Its efficiency is useful work divided by heat input and cannot exceed the Carnot limit 1 − Tc/Th for ideal reservoirs at absolute temperatures.

**Worked example.** A gas receives 500 J of heat and does 180 J of work. Its internal energy change is ΔU = 500 − 180 = 320 J. The remaining energy is retained as increased internal energy under the stated sign convention.

**Guided practice.** Analyse a compression process where work is done on the gas. Translate that statement into the chosen sign convention and determine the sign of W.

**Independent practice.** Compare energy input and useful output for a real engine or refrigerator using published specifications. Calculate an efficiency or coefficient of performance and identify where ideal assumptions differ from real operation.

**Knowledge check.** Why must the sign convention be stated? Can an engine convert all heat input to work? Why must thermodynamic temperatures be in kelvin for Carnot efficiency?

**Mastery evidence.** Submit a system diagram, first-law balance and an efficiency calculation with reservoir temperatures and assumptions.

**References**
1. OpenStax, *University Physics Volume 2*, the first law of thermodynamics and heat engines: https://openstax.org/details/books/university-physics-volume-2 (free-to-read; verify licence).
2. MIT OpenCourseWare, thermodynamics course materials: https://ocw.mit.edu/search/?q=thermodynamics (free course materials; choose a relevant course and check item-level reuse terms).

**Further practice:** Apply the first law to a gas process and compare heat-engine efficiency with a reversible upper bound. Explain why waste heat cannot be eliminated in a real cyclic engine.

**Evidence:** Submit the first-law balance and engine-efficiency comparison.

**Instructor extension:** Compare an idealised cycle with one including friction and finite temperature differences. Ask learners to identify entropy generation and why it reduces useful work.

**Physics review:** Define the cycle boundary and reservoir temperatures. Real heat engines generate entropy and have additional losses.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 15: Electrostatics and electric fields

**Learning outcomes.** Apply Coulomb's law; distinguish electric force from electric field; use superposition; interpret electric potential energy and voltage.

**Instruction.** Electric charge is measured in coulombs and comes in positive and negative forms. Like charges repel and unlike charges attract. Coulomb's law gives the force magnitude between point charges: F = k|q₁q₂|/r². The electric field E is force per unit positive test charge and is a vector. Superposition means the total field is the vector sum of fields from individual sources. Electric potential difference is energy change per unit charge; voltage is measured in joules per coulomb.

**Worked example.** Two charges of +2 μC and +3 μC are 0.30 m apart. The force magnitude is k(2×10⁻⁶)(3×10⁻⁶)/(0.30²) ≈ 0.60 N, repulsive. The direction lies along the line joining them.

**Guided practice.** Draw electric-field directions around a positive and negative point charge. Explain why field lines begin on positive charges and end on negative charges or infinity.

**Independent practice.** Use a charge-and-field simulator to place multiple charges. Predict the net field at a point by components, then compare with the simulated vector.

**Knowledge check.** What is the unit of electric field? Why is field a vector? What does voltage measure per unit charge?

**Mastery evidence.** Submit a Coulomb-law calculation, field diagram, superposition vector sum and voltage interpretation.

**References**
1. OpenStax, *University Physics Volume 2*, electric charges and fields: https://openstax.org/details/books/university-physics-volume-2 (free-to-read; verify licence).
2. PhET, Charges and Fields simulation: https://phet.colorado.edu/en/simulations/charges-and-fields (free browser simulation; review current terms).

**Further practice:** Calculate electric field from two point charges and sketch the direction at a test point. Compare the field with the force on positive and negative test charges.

**Evidence:** Submit the electric-field sketch and force-direction explanation.

**Instructor extension:** Ask learners to compare field superposition with potential superposition and explain why one is vector addition and the other scalar addition.

**Physics review:** Keep charge signs and vector directions explicit. Field lines are a visual aid and do not represent particle trajectories.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 16: Electric potential, current and DC circuits

**Learning outcomes.** Relate voltage, current and resistance; apply Ohm's law; analyse series and parallel circuits; use Kirchhoff's rules.

**Instruction.** Current is charge flow per unit time. Voltage is energy transferred per unit charge. Resistance relates voltage and current for an ohmic component: V = IR. In series, current is the same through components and resistances add. In parallel, voltage is the same across branches and reciprocal resistances add. Kirchhoff's junction rule expresses charge conservation; loop rule expresses energy conservation. Real batteries have internal resistance, and not all components are ohmic.

**Worked example.** A 12 V source is connected to a 4 Ω resistor. Current is I = V/R = 3 A. Power is P = VI = 36 W. Check that P = I²R gives the same result.

**Guided practice.** Calculate equivalent resistance for 6 Ω and 3 Ω in parallel, then place that combination in series with 2 Ω. Find total current from a 12 V source.

**Independent practice.** Build or simulate a low-voltage resistor circuit. Predict current and voltage drops, measure them safely and compare with the ideal model. Never experiment with mains electricity.

**Knowledge check.** Why is current equal in series? What is shared in parallel? How do Kirchhoff's rules express conservation?

**Mastery evidence.** Submit a circuit diagram, equivalent-resistance calculation, predicted branch currents and safe measurement record.

**References**
1. OpenStax, *University Physics Volume 2*, current, resistance and direct-current circuits: https://openstax.org/details/books/university-physics-volume-2 (free-to-read; verify licence).
2. PhET, Circuit Construction Kit: DC: https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc (free browser simulation; check attribution terms).

**Further practice:** Solve a series/parallel DC circuit using Ohm's and Kirchhoff's laws. Calculate power and explain how internal resistance changes terminal voltage.

**Evidence:** Submit the circuit solution, power calculation and resistance note.

**Instructor extension:** Introduce a battery internal resistance and calculate terminal voltage at two currents. Ask learners to distinguish emf from terminal potential difference.

**Physics review:** State ideal-circuit assumptions and distinguish emf from terminal voltage. Internal resistance changes the measured output under load.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 17: Magnetism and magnetic forces

**Learning outcomes.** Interpret magnetic fields; calculate force on a moving charge or current-carrying wire; apply direction rules; explain the role of magnetic flux.

**Instruction.** Magnetic fields are produced by moving charges and magnetic materials. A moving charge q with velocity v in field B experiences magnetic force magnitude F = |q|vB sin θ. A straight wire of length L carrying current I in a uniform field experiences F = ILB sin θ. The force is perpendicular to both velocity/current and field. Direction can be found with a right-hand rule for positive charges and conventional current; negative charges reverse the direction. Magnetic force does no work on a point charge when it remains perpendicular to velocity, though it can change trajectory.

**Worked example.** A wire of length 0.20 m carries 3 A perpendicular to a 0.50 T field. Force is F = ILB = 3 × 0.20 × 0.50 = 0.30 N.

**Guided practice.** Draw current, field and force directions for a wire. Reverse the current and predict the new force direction.

**Independent practice.** Use a motor-effect simulation to vary current, field strength and angle. Compare observed force changes with the sine dependence and identify measurement limitations.

**Knowledge check.** When is magnetic force zero? Why does a negative charge reverse the right-hand-rule direction? What is the unit of magnetic flux density?

**Mastery evidence.** Submit vector sketches, two force calculations and a short account of how the motor effect is used in an electric motor.

**References**
1. OpenStax, *University Physics Volume 2*, magnetic forces and fields: https://openstax.org/details/books/university-physics-volume-2 (free-to-read; verify licence).
2. MIT OpenCourseWare, 8.02 Electricity and Magnetism: https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/ (free course materials; item-specific reuse terms apply).

**Further practice:** Calculate magnetic force on a current-carrying wire and compare force direction for reversed current. Explain the role of field orientation and the right-hand rule.

**Evidence:** Submit the magnetic-force calculation and direction diagram.

**Instructor extension:** Reverse the current and then reverse the magnetic field separately. Ask learners to predict the force direction in each case using a consistent coordinate system.

**Physics review:** Define current direction and magnetic-field orientation. Use a right-handed coordinate system consistently.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 18: Electromagnetic induction and alternating current

**Learning outcomes.** Explain Faraday's law and Lenz's law; calculate induced emf; distinguish AC from DC; connect induction to generators and transformers.

**Instruction.** Magnetic flux through a surface depends on field strength, area and orientation. Faraday's law states that induced emf is proportional to the negative rate of change of magnetic flux. Lenz's law gives the direction: induced current opposes the change in flux that produced it, consistent with energy conservation. Alternating current changes direction periodically; transformers use changing magnetic flux to transfer energy between coils. Ideal transformer voltage ratio follows the turns ratio, but real devices have losses.

**Worked example.** A coil of 100 turns experiences a flux change of 0.02 Wb per turn over 0.10 s. Average induced emf magnitude is NΔΦ/Δt = 100 × 0.02/0.10 = 20 V.

**Guided practice.** Predict the induced-current direction when a north pole approaches a coil. Explain how the coil's field opposes the increasing flux.

**Independent practice.** Use an induction simulation to vary magnet speed, coil turns and orientation. Record induced emf changes and explain why a stationary magnet in a stationary coil produces no sustained emf.

**Knowledge check.** Why is there a negative sign in Faraday's law? What determines induced emf magnitude? Why do transformers require changing flux?

**Mastery evidence.** Submit a flux diagram, emf calculation and a generator/transformer explanation including one real-world loss.

**References**
1. OpenStax, *University Physics Volume 2*, electromagnetic induction: https://openstax.org/details/books/university-physics-volume-2 (free-to-read; verify licence).
2. PhET, Faraday's Electromagnetic Lab: https://phet.colorado.edu/en/simulations/faradays-electromagnetic-lab (free browser simulation; check attribution terms).

**Further practice:** Calculate induced emf from a changing magnetic flux and compare with a transformer ratio. Explain how frequency and coil turns affect an AC voltage.

**Evidence:** Submit the flux/emf calculation and transformer comparison.

**Instructor extension:** Compare the induced emf for a faster flux change and a larger coil. Ask learners to explain the sign using Lenz's law and the energy-conservation interpretation.

**Physics review:** State the loop orientation and flux convention. Induced emf opposes the change in flux, not necessarily the field itself.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 19: Geometrical optics and image formation

**Learning outcomes.** Apply reflection and refraction laws; use the thin-lens equation; distinguish real and virtual images; interpret magnification.

**Instruction.** Reflection obeys equal angles of incidence and reflection measured from the normal. Refraction occurs because wave speed changes between media; Snell's law is n₁ sin θ₁ = n₂ sin θ₂. A converging thin lens follows 1/f = 1/do + 1/di under the paraxial approximation. Sign conventions determine whether image distance is positive or negative. Magnification m = −di/do relates image size and orientation. Ray diagrams help check algebraic results.

**Worked example.** A converging lens has focal length 10 cm and an object 30 cm away. 1/di = 1/10 − 1/30 = 1/15, so di = 15 cm. Magnification is −15/30 = −0.5: the image is real, inverted and half the object's height.

**Guided practice.** Draw principal rays for an object outside twice the focal length. Predict image position, orientation and relative size before calculating.

**Independent practice.** Investigate a magnifying glass or simple lens. Estimate focal length, object distance and image distance, then compare ray-diagram predictions with observation.

**Knowledge check.** What does a negative magnification mean? Why is the normal used for angle measurements? Under what approximation is the thin-lens equation valid?

**Mastery evidence.** Submit a labelled ray diagram, Snell's law calculation, lens calculation and an experimental comparison with uncertainty.

**References**
1. OpenStax, *University Physics Volume 3*, geometric optics and lenses: https://openstax.org/details/books/university-physics-volume-3 (free-to-read; verify licence).
2. PhET, Geometric Optics simulation: https://phet.colorado.edu/en/simulations/geometric-optics (free browser simulation; check current attribution terms).

**Further practice:** Construct a ray diagram for a converging lens and calculate image distance and magnification. Compare real and virtual images and state the sign convention.

**Evidence:** Submit the ray diagram, image calculation and sign convention.

**Instructor extension:** Change object distance across the focal point and ask learners to predict the transition from real to virtual image. Require a ray diagram before applying the lens equation.

**Physics review:** State the lens sign convention and paraxial assumption. Lens equations do not include every aberration or finite-aperture effect.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
## Day 20: Physics modelling capstone

**Learning outcomes.** Define a physical system; select governing principles; derive and test a model; report uncertainty, assumptions and safety limits.

**Instruction.** A physical model begins by specifying the system, surroundings, state variables and interactions. Choose conservation laws or force laws based on the mechanism. A model may be analytic, numerical or experimental, but each needs defined inputs, outputs, units and validity conditions. Dimensional analysis can detect impossible equations. Validation compares predictions with independent measurements; calibration alone is not validation. Report uncertainty and do not interpret disagreement as proof that the physical law failed before checking measurement and model assumptions.

**Worked example.** A trolley rolls down a ramp. A frictionless energy model predicts speed v = √(2gh) from vertical drop h. If measured speed is lower, estimate energy dissipated as mgh − ½mv², then investigate wheel friction, rolling resistance, air drag and measurement error. State whether rotational kinetic energy should be included.

**Guided practice.** Choose a system such as a pendulum, circuit, cooling object or projectile. Draw a system boundary, list forces or energy transfers, and write a prediction before collecting data.

**Independent capstone.** Submit a reproducible report containing: research question; system diagram; assumptions; governing equations and derivation; apparatus or data source; safety review; measurements and uncertainty; prediction-versus-observation graph; residual analysis; limitations; and a conclusion that distinguishes evidence from speculation. Include raw data and calculation files.

**Knowledge check.** What would invalidate a model's assumptions? Why is dimensional analysis useful? What is the difference between calibration and validation?

**Mastery evidence.** Assessment: physical reasoning and derivation 25%; experimental design and safety 20%; measurement and uncertainty 20%; validation and limitations 20%; reproducibility and communication 15%. Unsafe procedures or unsupported conclusions must be revised before mastery is accepted.

**References**
1. OpenStax, *University Physics Volumes 1–3*, mechanics, thermodynamics, electricity, magnetism and optics: https://openstax.org/subjects/science (free-to-read textbook collection; select the relevant volume and verify its licence).
2. MIT OpenCourseWare, introductory mechanics and electricity/magnetism course materials: https://ocw.mit.edu/search/?q=classical%20mechanics%20electricity%20magnetism (free course materials; identify the exact item and check its reuse terms).

**Further practice:** Develop a physics model with equations, units, assumptions and a data comparison. Calculate residuals and identify whether the disagreement is due to measurement, approximation or model omission.

**Evidence:** Submit the model, residual table, units and limitation statement.

**Instructor extension:** Ask learners to identify the single assumption with the largest effect on the prediction and propose a measurement that could test it. The capstone should separate simulated from measured data.

**Physics review:** Separate measured values, simulated values and theoretical predictions. Report model limits and uncertainty rather than claiming false precision.

**Reproducibility check:** Record the equations, units, input values, coordinate convention and uncertainty assumptions.
