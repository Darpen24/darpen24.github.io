# VEIL PROTOCOL — WARD 13: ECHOES

[**PLAY THE INTERACTIVE DEMO**](https://darpenbhandari.com/ward13-echoes/?v=3.0)

Independent single-player browser mechanics prototype. The horror director changes threat according to player decisions rather than using only scripted scares.

## Replayability
- Four clues are selected and ordered from eleven furniture locations each round.
- Three entity profiles: Listener (noise sensitivity), Watcher (light/vision), Stalker (speed and longer search).
- Q scanner: 12 battery points, five-second clue reveal, 15-second cooldown, increased noise and pressure.
- Bounded pressure rises with sprinting, clue collection and scans; hiding and quiet movement reduce it.
- High pressure can trigger a temporary power surge. Round report includes ghost type, hunts, scans, clues, hiding time and distance in grid units.

## Controls
WASD: move | Drag or arrow keys: look | E: search | H: hide/emerge | Q: scan | F: light | M: map | Shift: sprint. Touch buttons available. Gold marks the ritual location. Recover four clues and hold position at the ritual for three seconds.

## Implementation
`index.html`: JavaScript game-state loop, procedural raycasting, perspective-correct floor/ceiling textures, sprite furniture, BFS navigation, Web Audio, randomized clue locations, threat director and round report. No external dependencies. This is not a native UE5 game.

## Verification
Simulated tests passed for clue uniqueness and replay variation, scanner cost/cooldown, movement, patrol, clue completion, hiding, sanity recovery, victory and round summary. Renderer smoke-tested using mocked Canvas. Real-device playthrough and public deployment not verified. No engagement or retention results are claimed.

## Native Unreal Engine direction
Separate UE5 C++ source project prepared for local build and migration. Native engine build, photorealistic assets, multiplayer, console packaging, cross-play and store integration are not verified or delivered by this browser page. GitHub Markdown cannot execute arbitrary games; use the play link above.
