# Darpen AI Twin — Engineering Experience

Independent static preview at https://darpenbhandari.com/experience/. Existing homepage, portfolio styles and custom domain are unchanged.

- Approved illustrated avatar, compressed WebP, CSS perspective and hover parallax (not a rigged 3D character).
- Role-specific evidence explorer, keyword retrieval, skill evidence coverage, and a synthetic pipeline failure/repair simulation.
- Optional browser Qwen2.5 0.5B via WebLLM 0.2.84, requires WebGPU and external model downloads. No API key; no local server. Default retrieval remains usable if inference fails. Generated summaries are experimental, and cited public evidence is authoritative.
- Public portfolio sources only. No Gmail data, credentials, private CVs or employer data. Job descriptions are processed locally by deterministic matching. No analytics tracking.
- Future production option: separate authenticated/rate-limited inference service with Ollama or free cloud tiers; never expose keys in GitHub Pages JS.
- Tests: pure logic tests are in tests.cjs; run node experience/tests.cjs from repo root. Browser rendering and actual Qwen inference must be validated on supported hardware.

## v0.2 interaction labs

- Four expression states use an illustrated avatar sprite (welcome, thinking, success, concern) driven by task state, not visitor emotion inference. The portrait uses CSS motion; it is not a rigged 3D mesh or continuous lip-sync animation.
- Evidence-linked skill graph and animated career milestones, based on existing public portfolio.
- Real Python and SQLite execution using Pyodide 0.27.7 in a terminable browser worker; initial runtime/package downloads required. Use only trusted code and synthetic data; worker is not a security sandbox for hostile code.
- Optional multilingual semantic retrieval via Transformers.js 2.17.2 and multilingual-e5-small, with evidence links and keyword fallback. Qwen generation remains optional and independent.
- Logistic regression trains on synthetic data, evaluates on a fixed 25% held-out split and updates confusion counts with threshold. Not a real-world predictive model.
- Live public GitHub REST metadata on explicit refresh, rate-limit and offline errors visible. No private repository data.
- Browser/remote runtime checks still required for WebAssembly and model downloads; logic tests do not establish end-to-end availability.
