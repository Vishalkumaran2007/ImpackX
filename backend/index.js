const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Physics-based simplified impact model
// Inputs: diameter (m), velocity (m/s), angle (deg), lat, lon
// Steps:
// 1. compute mass assuming spherical rock (density ~3000 kg/m^3)
// 2. kinetic energy E = 1/2 m v^2 (J)
// 3. TNT equivalent: 1 ton TNT = 4.184e9 J
// 4. empirical scaling laws to estimate radii (very simplified, for demo only)

function computeImpact(diameter, velocity, angleDeg) {
  const density = 3000; // kg/m^3 (rock)
  const radius = diameter / 2;
  const volume = (4 / 3) * Math.PI * Math.pow(radius, 3);
  const mass = density * volume; // kg
  const energyJ = 0.5 * mass * velocity * velocity; // Joules
  const energyTNT = energyJ / 4.184e9; // tons of TNT

  // Angle effect: shallow impacts spread energy more, less vertical coupling.
  const angleFactor = Math.sin((angleDeg * Math.PI) / 180); // 0..1
  const effectiveEnergy = energyJ * Math.max(0.2, angleFactor); // don't go below 0.2

  // Simple radius scalings (meters). These coefficients are tuned for demo; real models are complex.
  // Blast radius scaling R_blast ∝ (E)^(1/3)
  const R_blast_m = 1000 * Math.pow(effectiveEnergy / 1e12, 1 / 3); // baseline

  // Thermal radius (radiation) — smaller than blast for same energy typically
  const R_thermal_m = R_blast_m * 0.7 + 200; // meters

  // Seismic radius — energy coupling to ground, scales differently
  const R_seismic_m = 5000 * Math.pow(effectiveEnergy / 1e13, 1 / 4);

  // Ensure minima
  const blast = Math.max(R_blast_m, 50);
  const thermal = Math.max(R_thermal_m, 30);
  const seismic = Math.max(R_seismic_m, 100);

  return {
    diameter_m: diameter,
    velocity_m_s: velocity,
    angle_deg: angleDeg,
    mass_kg: mass,
    energy_joules: energyJ,
    energy_tnt_tons: energyTNT,
    radii_m: {
      blast: blast,
      thermal: thermal,
      seismic: seismic,
    }
  };
}

app.post('/api/impact', (req, res) => {
  try {
    const { diameter, velocity, angle } = req.body;
    if (!diameter || !velocity || angle === undefined) {
      return res.status(400).json({ error: 'Missing parameters' });
    }
    const result = computeImpact(diameter, velocity, angle);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Impact API listening on ${PORT}`));