# Google Stitch — Brief de Design (Portfólio Pedro Fabricio)

> **Nota técnica:** o Google Stitch (stitch.withgoogle.com) **não possui um servidor MCP oficial**
> hoje — não dá para o Claude Code conectar e gerar telas automaticamente nele.
> O fluxo correto é: copiar o prompt abaixo, colar no Stitch e gerar os mockups.
> Se você quiser geração de UI via MCP de verdade, as opções com MCP existentes são o
> **shadcn/ui MCP** e o **Figma MCP** — me avise que eu configuro.

---

## Prompt para colar no Google Stitch (Web → Experimental/High effort)

```
Design a high-end personal portfolio landing page for a software engineer named
"Pedro Fabricio", specialized in React, React Native and TypeScript.

STYLE
- Dark, premium, minimal — "Linear / Vercel" aesthetic. No stock photos, no avatar.
- The hero must put strong emphasis on the NAME as oversized display typography,
  not on any photo or illustration.

COLOR PALETTE (monochrome + electric blue)
- Background:        #09090B
- Alt background:    #0B0B0F
- Surface / cards:   #131316  (hover #1A1A20)
- Borders:           rgba(255,255,255,0.08)
- Text primary:      #E4E4E7
- Text muted:        #A1A1AA
- Text dim:          #71717A
- Accent:            #3B82F6  (hover/bright #60A5FA)

TYPOGRAPHY
- Display / headings: "Space Grotesk", weight 700–900, tight letter-spacing (-0.03em)
- Body:               "Inter", 16px, line-height 1.7
- Labels / code tags: "Fira Code" monospace

SECTIONS (single page, in this order)
1. Sticky navbar — "PF" monogram logo (P in blue), links: Sobre, Experiência,
   Habilidades, Projetos, Contato + outlined "Currículo" button. Becomes a blurred
   translucent bar after scroll. A thin blue scroll-progress bar sits at the very top.
2. Hero — full viewport. Faint grid backdrop fading out radially, soft blue glow blobs,
   a giant outlined "PF" watermark in the bottom-right. A small "Disponível para novos
   projetos" pill with a pulsing dot. The name "PEDRO" in solid #E4E4E7 and "FABRICIO"
   in transparent text with a blue outline stroke, both huge (clamp up to 10rem).
   A monospace typing line of roles. A short bio. Primary blue button "Baixar currículo",
   ghost link "Ver projetos", and GitHub/LinkedIn icon buttons. "Role para explorar"
   scroll hint at the bottom.
3. Sobre — section label "01 — Sobre", heading "Quem está por trás do código".
   Two-column: bio paragraphs on the left, 3 compact stat cards on the right
   (Mobile-first / Type-safe / Full stack). A large outlined ghost word "SOBRE" behind.
4. Experiência — "02 — Experiência", heading "Minha trajetória". A vertical timeline
   with a blue gradient line that FILLS as the user scrolls. Each entry is a card with
   period, role, place, description and monospace tech tags. Dots glow on the line.
5. Habilidades — "03 — Habilidades". An infinite horizontal marquee of skill pills
   (fading at both edges) + three categories (Linguagens / Mobile & Web / Ferramentas).
6. Projetos — "04 — Projetos", heading "Trabalhos selecionados". Alternating full-width
   feature rows (image one side, text the other). Big outlined index number per project,
   period, title, tagline, description card, tech chips, "Ver código" button. Image
   zooms slightly and shows a dark overlay with circular action buttons on hover.
7. Contato (footer) — "05 — Contato", heading "Vamos construir algo juntos", short text,
   solid blue "Entrar em contato" button, GitHub/LinkedIn/Email icons, monospace credit line.

MOTION (describe in the design)
- Scroll-driven: top progress bar, hero parallax (content drifts up & fades, watermark
  drifts down), timeline line drawing in on scroll, ghost words parallax.
- On-enter reveals: fade-up for headings, slide-in-from-side for project rows.
- Micro-interactions: card lift + blue border on hover; respect prefers-reduced-motion.

OUTPUT
- Desktop (1440px) and mobile (375px) frames.
- Keep it elegant and restrained — lots of negative space, strong typographic hierarchy.
```

## Como usar o resultado
1. Gere os frames no Stitch e exporte como referência visual (ou código base).
2. A implementação React/MUI deste repositório já segue exatamente esse brief —
   use o Stitch para explorar variações (espaçamento, hierarquia, versões de hero)
   e traga o que gostar de volta para os componentes em `src/`.
