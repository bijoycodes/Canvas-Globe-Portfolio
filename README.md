# Bijoy portfolio

One-page portfolio for Saif Uddin Bijoy. The layout is inspired by Hostinger's VPS hosting page. The globe is drawn with [CanvasGlobe](https://github.com/Shree-hari/canvas-globe).

Built with React, TypeScript, Vite and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # development server
npm run build    # type check and build to dist/
npm run preview  # serve the built site
```

## Change the content

- Text, links, projects, services, skills, cities and experience: `src/data.ts`
- Headings and hero text: the matching file in `src/components/`
- Colours, font and glow effects: `src/index.css`
- Photo: `src/assets/bijoy.jpg`
- Page title and search description: `index.html`

## Sections

| Section | File |
| --- | --- |
| Header and mobile menu | `Header.tsx` |
| Hero with three example cards | `Hero.tsx` |
| Projects | `Work.tsx` |
| Services, click a column to expand it | `Services.tsx` |
| Tech stack with groups and search | `Stack.tsx` |
| Globe and time difference to Dhaka | `Location.tsx` |
| Client websites | `ClientWork.tsx` |
| Experience and education | `Experience.tsx` |
| Contact and footer | `Contact.tsx` |

The city list on the globe is for visitors to pick from. It does not show client locations. The visitor's city is preselected when their time zone matches one in the list, otherwise it is London.

The contact box has no backend. It opens WhatsApp with the typed message, and the visitor sends it.

## CanvasGlobe licence

The site uses CanvasGlobe 1.4.1, which is commercial software. It works without a key on localhost, but a public site needs a paid licence. Without a key it shows a licensing notice on the globe.

After buying one from <https://canvasglobe.swiftools.com/pricing>, copy `.env.example` to `.env.local` and set `VITE_CANVAS_GLOBE_LICENSE`. On a host such as Vercel, add the same variable in the project settings.
