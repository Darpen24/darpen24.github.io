# VEIL PROTOCOL: WARD 13

An independent first-person survival horror mechanics prototype.

[Play on GitHub Pages](https://darpenbhandari.com/veil-protocol/?v=1.1)

## Mission
Recover three paranormal recordings, evade the entity, and return to the ritual chamber. Remain in the ritual circle for three seconds.

## Controls
- WASD: movement. Up/down arrow keys also move.
- Left/right arrows or drag the game view: rotate.
- E: investigate. F: flashlight. M: map.
- On touch screens, hold the labeled movement buttons and drag to turn.

## Technical implementation
The browser edition uses JavaScript, HTML Canvas, procedural raycasting, grid collision detection, breadth-first pathfinding, Web Audio, and a game-state loop for evidence, sanity and ritual progression. No external runtime dependencies.

v1.1 removes mandatory pointer lock, catches unsupported pointer capture, adds drag-to-look, shows player coordinates and improves touch control visibility. Keyboard, pointer-capture fallback and camera input were tested using simulated input and state updates. Full real-device playthrough remains unverified.

## Scope
Single-player browser prototype, not a native Unreal Engine or multiplayer build. The proposed next phase is an Unreal Engine C++ implementation with replicated gameplay, server authority, AI perception and realistic assets. No claim of console certification or production readiness.

## Run locally
Download index.html from this directory and open it in a desktop browser, or serve this directory with a local static HTTP server. No compilation required.
