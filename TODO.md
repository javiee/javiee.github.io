# Personal Website — Current State

## Last Update: 2026-07-06

### What's Done
- Static HTML/CSS/JS site in `personal/` directory
- 6 themes implemented (Terminal, Purple Dream, Neon Terminal, Lavender Mist, Sunset, Ocean Purple, Midnight Lavender)
- Theme switcher dropdown in nav with localStorage persistence
- Terminal dark theme with purple accents
- All 6 sections: Hero, About, Skills, Education, GitHub
- GitHub API with hardcoded fallback
- Accordion components
- Particle background, typing animation, scroll reveal

### Files
- `personal/index.html` — Main page
- `personal/css/style.css` — Styles + all 6 theme overrides
- `personal/css/animations.css` — Animations
- `personal/js/particles.js` — Canvas particles
- `personal/js/main.js` — App logic + theme switcher
- `personal/assets/avatar.png` — User avatar
- `.opencode/plans/personal-website.md` — Original plan
- `.opencode/plans/personal-website-themes.md` — Theme drafts

### Blocked
- Tailscale Funnel + Ollama chat widget (pending tailnet name + GPU node IP)

### Next Steps
1. Tailscale Funnel setup for LLM chat
2. Push to GitHub + configure Pages
