# Priyanaka Yadav — portfolio

## Run it
Needs Node 20 or newer.

    npm install
    npm run dev        # local preview at http://localhost:5173
    npm run build      # production site in dist/
    npm run preview    # check the production build

## Change the content (no design knowledge needed)
| What | File |
|---|---|
| Name, intro, email, social links, About text | `src/data/profile.ts` |
| Projects, images, case studies | `src/data/projects.ts` |
| Experience, education, principles | `src/data/journey.ts` |
| Skills, tools, design process | `src/data/skills.ts` |
| Colours and fonts | top of `src/styles.css` |
| Resume | replace `public/resume.pdf` |
| Photo / project screens | drop into `public/`, then write `"./file.webp"` |

Everything except your name is sample content. When you have replaced it,
set `IS_SAMPLE = false` in `src/data/profile.ts` to hide the "sample" labels.
The page title and description are in `index.html`.

## Deploy (free)
- **Netlify:** run `npm run build`, then drag the `dist` folder onto app.netlify.com/drop
- **Vercel:** import the repository; preset "Vite"
- **GitHub Pages:** publish the `dist` folder
