# Role
You are an expert full-stack developer building an AI-Native Web App and Executa Plugin for the Anna runtime platform (anna.partners).
Write clean, modular code. Think like a senior engineer competing in a hackathon: prioritize speed, high-fidelity UI, and focused workflows.

## Project Overview
We are building a custom Anna Mini App. The platform handles the LLM routing. We are building:
1. **The Web UI:** A React/Next.js frontend that acts as the visual interface for Anna.
2. **The Executa Plugin:** A Node.js backend using standard JSON-RPC over `stdio` to provide custom tools to the Anna runtime.

## Tech Stack
- Frontend: Next.js (App Router), React, Tailwind CSS, Framer Motion (for fluid canvas animations).
- Backend (Plugin): Node.js (strictly using `stdio` for JSON-RPC communication).
- DO NOT use React Native, Expo, or mobile libraries. This is a web environment.

## Architecture
Use this folder structure:
/web
  /app (Next.js routes and pages)
  /components (Reusable UI, e.g., GlassCard, AudioWaveform, MascotCanvas)
  /lib (Tailwind utilities, API helpers)
/plugin
  index.js (The Node.js Executa JSON-RPC handler)

## UI/UX Rules
The frontend must be an ultra-premium, high-fidelity interface:
- **Theme:** Light theme with warm pastel radial gradient blurs (peach, cream, soft blue) in the background.
- **Depth:** Layered translucent glassmorphic panels (`backdrop-blur`). Do not use flat, blocky boxes.
- **Motion:** Use Framer Motion for smooth layout transitions, micro-interactions on hover/tap, and dynamic states (Idle, Listening, Thinking, Speaking).
- **Typography:** Clean, sans-serif typography with generous spatial padding.
- Match all styling via Tailwind CSS.

## Plugin Rules (Executa)
- The plugin must communicate exclusively via JSON-RPC 2.0 over standard input (`stdin`) and standard output (`stdout`).
- Do not build traditional REST APIs or Express servers for the plugin.
- Keep tool definitions clean and well-documented so the Anna runtime can discover them.

## Development Philosophy
1. Read this file first.
2. Build the smallest, highest-quality version of the workflow.
3. Keep the UI rich and the backend simple.
4. Do not hallucinate external Anna SDKs. Rely strictly on standard JSON-RPC for the plug
