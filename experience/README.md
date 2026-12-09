# Darpen AI Twin — Engineering Experience

Independent static preview at https://darpenbhandari.com/experience/. Existing homepage, portfolio styles and custom domain are unchanged.

- Approved illustrated avatar, compressed WebP, CSS perspective and hover parallax (not a rigged 3D character).
- Role-specific evidence explorer, keyword retrieval, skill evidence coverage, and a synthetic pipeline failure/repair simulation.
- Optional browser Qwen2.5 0.5B via WebLLM 0.2.84, requires WebGPU and external model downloads. No API key; no local server. Default retrieval remains usable if inference fails. Generated summaries are experimental, and cited public evidence is authoritative.
- Public portfolio sources only. No Gmail data, credentials, private CVs or employer data. Job descriptions are processed locally by deterministic matching. No analytics tracking.
- Future production option: separate authenticated/rate-limited inference service with Ollama or free cloud tiers; never expose keys in GitHub Pages JS.
- Tests: pure logic tests are in tests.cjs; run node experience/tests.cjs from repo root. Browser rendering and actual Qwen inference must be validated on supported hardware.
