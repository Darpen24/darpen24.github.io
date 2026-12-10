# VEIL PROTOCOL: WARD 13 — THE HUNT

[**Play the browser demo**](https://darpenbhandari.com/ward13-stealth/) · [Game source](./index.html)

An independent, single-player first-person stealth horror prototype. Explore an abandoned hospital, follow a chain of four evidence clues, hide from a patrolling entity, and return to the ritual chamber.

## Controls

| Input | Action |
| --- | --- |
| WASD / up and down arrows | Move |
| Drag the scene / left and right arrows | Look |
| E | Search nearby furniture |
| H | Hide under beds or inside lockers / emerge |
| Shift | Sprint (makes noise) |
| F | Flashlight |
| M | Minimap |

Touch controls are also available. Hold movement buttons rather than tapping. Teal minimap dots mark hiding furniture; gold marks the ritual.

## Gameplay systems

- Eleven procedural furniture props: hospital beds, lockers, cabinet, desks, wheelchair and medicine/surgical carts. Props are visual sprites and interaction targets, not solid 3D meshes.
- Five hiding locations. Hiding prevents detection and restores sanity; the flashlight turns off. An entity in close line of sight can block hiding.
- Entity patrol, chase, and last-known-position search states. Breadth-first grid pathfinding; detection reacts to proximity, line of sight, flashlight and sprint noise.
- Four sequential evidence objects with journal hints. Return to the ritual chamber and remain there for three seconds to win.
- Sanity, rechargeable flashlight, sound cues, and win/lose/restart states.

## Technical architecture

HTML Canvas procedural raycasting, JavaScript game-state loop, grid collision detection, BFS navigation, Web Audio, and pointer/keyboard input. No external runtime dependencies.

## Testing

Simulated input and state tests verified keyboard and touch movement, accessible furniture and patrol positions, hiding and emerging, movement lock while hidden, roaming, sequential clues, and banishment. Additional simulated checks verified chase activation, close-range hiding rejection, hidden safety and defeat. These tests use a mocked DOM and canvas; a complete real-browser playthrough and live deployment remain unverified.

## Run locally

Download the raw `index.html` file and open it in a desktop browser. No installation required.

## Scope

This is a mechanics prototype, not an Unreal Engine, multiplayer, console or photorealistic release. Proposed UE5 migration: C++ gameplay components, AI Controller/StateTree, NavMesh, replicated game state, server-validated interactions, and production 3D assets.
