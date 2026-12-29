# Temporal rules prototype
Run with Node.js 20+: `node --test prototype/temporal/rules.test.mjs` from repository root.
Pure rules only: shift, orientation, atomic sector waves. Collision callbacks are placeholders supplied by a future engine adapter. No rendering, camera, physics, networking or gameplay loop. Tests authored, not executed in this publishing step.
Next: Unreal adapter with capsule sweeps, quaternion camera, versioned sector replication and integration tests.