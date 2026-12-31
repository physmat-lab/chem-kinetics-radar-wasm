import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadKernel } from './index.mjs';
const mod = new WebAssembly.Module(fs.readFileSync(new URL('./chem_kinetics_radar_wasm.wasm', import.meta.url)));
assert.equal(WebAssembly.Module.imports(mod).length, 0, '0 imports');
const k = await loadKernel();
assert.ok(k.chem_arrhenius_rate(1e12, 50, 300) > 0); assert.ok(Math.abs(k.chem_mm_velocity(10, 2, 2, 1, 1) - 10/3) < 1e-12); assert.ok(k.chem_haldane_thermo_residual(1, 1, -20, 300) > 1.0); assert.ok(Math.abs(k.chem_missing_axis_radar(1, 0.2, 0, 0.5, 1) - 0.3) < 1e-12); assert.ok(k.chem_entropy_prod_rate(10, 2) > 0);
console.log('PASS: chem_kinetics_radar_wasm 0-import WASM32 verified');
