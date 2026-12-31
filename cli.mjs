#!/usr/bin/env node
import { loadKernel } from './index.mjs';
const k = await loadKernel();
console.log(JSON.stringify({ ok: true, arr: k.chem_arrhenius_rate(1e12, 50, 300), haldane: k.chem_haldane_thermo_residual(1, 1, -20, 300), radar: k.chem_missing_axis_radar(1, 0.2, 0, 0.5, 1), ent: k.chem_entropy_prod_rate(10, 2) }));
