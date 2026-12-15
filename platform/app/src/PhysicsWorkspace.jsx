import React, { useMemo, useState } from "react";

function suggestedModel(title = "") {
  const t = title.toLowerCase();
  if (/projectile|two-dimensional|launch angle/.test(t)) return "projectile";
  if (/newton|force|friction|circular/.test(t)) return "force";
  if (/energy|work|power/.test(t)) return "energy";
  if (/wave|sound|oscillation|resonance/.test(t)) return "wave";
  if (/circuit|current|ohm|resistance/.test(t)) return "circuit";
  if (/fluid|pressure|buoyancy/.test(t)) return "fluid";
  return "kinematics";
}

const number = value => String(value).trim() !== "" && Number.isFinite(Number(value)) ? Number(value) : NaN;
const fmt = value => Number.isFinite(value) ? Number(value.toFixed(4)).toLocaleString() : "—";

export default function PhysicsWorkspace({ lessonTitle = "" }) {
  const [model, setModel] = useState(() => suggestedModel(lessonTitle));
  const [u, setU] = useState("2");
  const [acceleration, setAcceleration] = useState("1.5");
  const [time, setTime] = useState("4");
  const [speed, setSpeed] = useState("20");
  const [angle, setAngle] = useState("30");
  const [gravity, setGravity] = useState("9.81");
  const [mass, setMass] = useState("2");
  const [force, setForce] = useState("10");
  const [height, setHeight] = useState("3");
  const [waveSpeed, setWaveSpeed] = useState("343");
  const [frequency, setFrequency] = useState("440");
  const [voltage, setVoltage] = useState("12");
  const [resistance, setResistance] = useState("4");
  const [density, setDensity] = useState("1000");
  const [depth, setDepth] = useState("2");

  const result = useMemo(() => {
    const invalid = message => ({ error: message, formula: "", rows: [], note: "" });
    if (model === "kinematics") {
      const initial = number(u), a = number(acceleration), t = number(time);
      if (![initial, a, t].every(Number.isFinite)) return invalid("Enter finite numeric values for initial velocity, acceleration and time.");
      return { formula: "v = u + at;  s = ut + ½at²", rows: [["Final velocity", initial + a * t, "m/s"], ["Displacement", initial * t + 0.5 * a * t * t, "m"]], note: "Assumes constant acceleration over the stated time interval." };
    }
    if (model === "projectile") {
      const v = number(speed), angleDegrees = number(angle), g = number(gravity);
      if (![v, angleDegrees, g].every(Number.isFinite)) return invalid("Enter finite numeric values for launch speed, angle and gravity.");
      if (v < 0 || angleDegrees < 0 || angleDegrees > 180 || g <= 0) return invalid("Launch speed must be non-negative, angle must be from 0° to 180°, and gravity must be greater than zero.");
      const theta = angleDegrees * Math.PI / 180;
      const vy = v * Math.sin(theta), vx = v * Math.cos(theta);
      return { formula: "T = 2v₀sinθ/g;  H = (v₀sinθ)²/(2g);  R = v₀²sin(2θ)/g", rows: [["Horizontal velocity", vx, "m/s"], ["Flight time", 2 * vy / g, "s"], ["Maximum height", vy * vy / (2 * g), "m"], ["Horizontal range", v * v * Math.sin(2 * theta) / g, "m"]], note: "Assumes launch and landing at the same height, constant gravity and negligible air resistance." };
    }
    if (model === "force") {
      const m = number(mass), f = number(force), g = number(gravity);
      if (![m, f, g].every(Number.isFinite)) return invalid("Enter finite numeric values for mass, net force and gravity.");
      if (m <= 0 || g <= 0) return invalid("Mass and gravitational acceleration must be greater than zero.");
      return { formula: "ΣF = ma;  W = mg", rows: [["Acceleration", f / m, "m/s²"], ["Weight magnitude", m * g, "N"]], note: "The applied net force must be the resultant force along the chosen axis. Weight acts vertically downward." };
    }
    if (model === "energy") {
      const m = number(mass), h = number(height), g = number(gravity);
      if (![m, h, g].every(Number.isFinite)) return invalid("Enter finite numeric values for mass, vertical drop and gravity.");
      if (m <= 0 || h < 0 || g <= 0) return invalid("Mass and gravity must be greater than zero; vertical drop cannot be negative.");
      return { formula: "U = mgh;  v = √(2gh)", rows: [["Gravitational potential energy", m * g * h, "J"], ["Ideal speed after falling through h", Math.sqrt(2 * g * h), "m/s"]], note: "The speed assumes release from rest and no dissipative losses; the reference level for potential energy is chosen at h = 0." };
    }
    if (model === "wave") {
      const v = number(waveSpeed), f = number(frequency);
      if (![v, f].every(Number.isFinite)) return invalid("Enter finite numeric values for wave speed and frequency.");
      if (v < 0 || f <= 0) return invalid("Wave speed cannot be negative and frequency must be greater than zero.");
      return { formula: "v = fλ;  T = 1/f", rows: [["Wavelength", v / f, "m"], ["Period", 1 / f, "s"]], note: "The wave speed is set by the medium. Changing frequency in the same medium changes wavelength." };
    }
    if (model === "circuit") {
      const v = number(voltage), r = number(resistance);
      if (![v, r].every(Number.isFinite)) return invalid("Enter finite numeric values for voltage and resistance.");
      if (r <= 0) return invalid("Resistance must be greater than zero; an ideal zero-ohm short circuit is outside this model.");
      return { formula: "V = IR;  P = VI", rows: [["Current", v / r, "A"], ["Power", v * v / r, "W"]], note: "Assumes an ideal ohmic resistor with constant resistance. Use only low-voltage educational circuits." };
    }
    const rho = number(density), h = number(depth), g = number(gravity);
    if (![rho, h, g].every(Number.isFinite)) return invalid("Enter finite numeric values for fluid density, depth and gravity.");
    if (rho < 0 || h < 0 || g <= 0) return invalid("Density and depth cannot be negative; gravity must be greater than zero.");
    return { formula: "p(gauge) = ρgh", rows: [["Gauge pressure", rho * g * h, "Pa"], ["Absolute pressure (approx.)", rho * g * h + 101325, "Pa"]], note: "Assumes a static fluid of uniform density and standard atmospheric pressure at the surface." };
  }, [model, u, acceleration, time, speed, angle, gravity, mass, force, height, waveSpeed, frequency, voltage, resistance, density, depth]);

  const fields = {
    kinematics: [["Initial velocity u (m/s)", u, setU], ["Acceleration a (m/s²)", acceleration, setAcceleration], ["Time t (s)", time, setTime]],
    projectile: [["Launch speed (m/s)", speed, setSpeed], ["Launch angle (degrees)", angle, setAngle], ["Gravity g (m/s²)", gravity, setGravity]],
    force: [["Mass (kg)", mass, setMass], ["Net force (N)", force, setForce], ["Gravity g (m/s²)", gravity, setGravity]],
    energy: [["Mass (kg)", mass, setMass], ["Vertical drop h (m)", height, setHeight], ["Gravity g (m/s²)", gravity, setGravity]],
    wave: [["Wave speed (m/s)", waveSpeed, setWaveSpeed], ["Frequency (Hz)", frequency, setFrequency]],
    circuit: [["Voltage (V)", voltage, setVoltage], ["Resistance (Ω)", resistance, setResistance]],
    fluid: [["Fluid density (kg/m³)", density, setDensity], ["Depth (m)", depth, setDepth], ["Gravity g (m/s²)", gravity, setGravity]]
  };

  return <section className="panel physics-workspace" aria-label="Physics modelling workspace">
    <div className="eyebrow">INTERACTIVE PHYSICS WORKSPACE</div>
    <h3>Model, calculate and check physical predictions</h3>
    <p className="muted">Choose a model, change its measured or assumed inputs, and inspect the calculated quantities. The simulator uses idealised equations; compare its assumptions with the lesson before treating a result as a real-world prediction.</p>
    <label>Physics model
      <select value={model} onChange={event => setModel(event.target.value)}>
        <option value="kinematics">Constant-acceleration motion</option>
        <option value="projectile">Projectile motion</option>
        <option value="force">Newton's second law</option>
        <option value="energy">Work and gravitational energy</option>
        <option value="wave">Wave speed and frequency</option>
        <option value="circuit">Ohm's law and power</option>
        <option value="fluid">Hydrostatic pressure</option>
      </select>
    </label>
    <div className="physics-input-grid">{fields[model].map(([label, value, setter]) => <label key={label}>{label}<input type="number" step="any" value={value} onChange={event => setter(event.target.value)} /></label>)}</div>
    {result.error ? <p className="api-error" role="alert">{result.error}</p> : <div className="learning-callout">
      <b>{result.formula}</b>
      <div className="physics-results">{result.rows.map(([label, value, unit]) => <div className="physics-result" key={label}><span>{label}</span><strong>{fmt(value)} {unit}</strong></div>)}</div>
      <p>{result.note}</p>
    </div>}
  </section>;
}
