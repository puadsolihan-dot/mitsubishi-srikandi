# Design Brief

## Direction

Mitsubishi Enterprise Dealer Platform — Premium corporate automotive interface with bold red accents on clean white, borderless grid layouts, and Indonesian professional voice.

## Tone

Minimalist precision with automotive corporate authority. Editorial clarity over decoration. Every element intentional.

## Differentiation

Bold Mitsubishi red (#CC0000) as exclusive accent on stark white background creates instant brand recognition and premium dealer presence without excess ornamentation.

## Color Palette

| Token | OKLCH | Role |
|-------|-------|------|
| background | 0.99 0.005 0 | Clean white canvas |
| foreground | 0.15 0.01 0 | Text + deep UI |
| card | 1.0 0.0 0 | Content surfaces |
| primary | 0.48 0.25 8 | Mitsubishi red (#CC0000) |
| accent | 0.72 0.2 65 | Fuso yellow (#F6C20B) |
| muted | 0.92 0.01 0 | Light gray (#E5E7EB) |
| destructive | 0.48 0.25 8 | Same as primary |

## Typography

- Display: Figtree — Hero text, section headings, card titles. Bold 600-700 weight.
- Body: General Sans — Paragraphs, UI labels, body copy. Regular 400 weight.
- Scale: Hero `text-5xl md:text-7xl font-bold`, H2 `text-3xl md:text-4xl font-bold`, Label `text-xs font-semibold uppercase tracking-widest`, Body `text-base text-muted-foreground`

## Elevation & Depth

Borderless aesthetic through white cards on white background with inset 1px border. Elevation via 1–2px inset border only (no drop shadows except on floating action bar). Layer separation through spacing and negative space.

## Structural Zones

| Zone | Background | Border | Notes |
|------|------------|--------|-------|
| Header/Navbar | #1a1c1e dark | None | Fixed, full width, contains logo + nav menu |
| Hero | White | None | Full width, interior max-container, image or video fills |
| Content | White | None | Container mx-auto px-4, card backgrounds are white with inset 1px border |
| CTA sections | Muted #E5E7EB | None | Section background only, 50% opacity for subtle layering |
| Footer | #262729 dark | Top 1px border | Full width, white text on black |

## Spacing & Rhythm

Container padding 1rem mobile / 1.5rem tablet / 2rem desktop. Section gaps 3rem–4rem vertical. Card internal padding 1.5rem–2rem. Grid gap 1rem–1.5rem. Micro-spacing 0.25rem–0.5rem for inline elements.

## Component Patterns

- Buttons: Rectangular (radius 0), Mitsubishi red background + white text, no shadow. Hover: darken to #B30000. Ghost variant: white background + red border.
- Cards: White background + 1px inset border (#E5E7EB), no shadow or border-radius, padding 1.5rem–2rem.
- Badges: Inline label tags, uppercase, semibold, red background + white text, no radius.

## Motion

- Entrance: Fade in 0.3s on scroll or page load. No bounce.
- Hover: All interactive elements transition 0.3s cubic-bezier(0.4, 0, 0.2, 1).
- Decorative: None. Focus is content clarity.

## Constraints

- No border-radius except 0 or 2px maximum for accessible focus rings.
- All colors must meet WCAG AA contrast on both light and dark backgrounds.
- No gradients, patterns, or texture overlays.
- Red accent (#CC0000) reserved for primary CTAs, buttons, and key UI elements only.
- Yellow accent (#F6C20B) used only for Fuso section highlights and secondary CTAs.

## Signature Detail

Bold red underline accent bar on active navigation items (2px solid #CC0000) and card hover border highlight — automotive precision with immediate brand association.
