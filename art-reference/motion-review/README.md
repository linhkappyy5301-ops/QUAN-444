# Motion review — QUẬN 444

Assets in this directory are review candidates, not runtime replacements. Keep the current Alpha 4.0 assets and UI unchanged until Duy approves each sheet. Motion work is isolated on the `motion-chatgpt` branch.

## JOB 1 — duy-nguoi-attack.png

Lê Duy (human form), 8 poses for the three-hit punch combo, right-facing. Generated with the approved reference sprites and the supplied motion brief. The intended order is guard, step, jab, retract, straight, hold, uppercut, guard.

Validation: PNG RGBA, 1536 × 1024, eight sprites in 4 × 2 cells (384 × 512). All foreground poses stay inside their own cells. Measured alpha ≥ 128 bounds place soles at y=454 in the top row and y=451 in the bottom row (cell-local exclusive lower edge), rather than the target y=472. Approximate visible height is 397–413 px, rather than 390 px standing height. Pose quality, visual consistency and alpha fringe still need approval. Do not wire into the runtime yet.

Next job after approval: JOB 2 — duy-nguoi-hurt.png. No game UI, stats, combat timings or approved sprites have been altered.
