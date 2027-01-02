# justusikavalko.github.io

My robotics portfolio: https://justusikavalko.github.io

Plain HTML, CSS and JavaScript. There is nothing to install or build.

| File | What it holds |
|---|---|
| `content.js` | Projects and skills. Edit this to change texts. |
| `robots.js` | Drawings of the robots |
| `site.js` | Builds the page and runs the conveyor belt |
| `style.css` | Colours, layout and animations |
| `index.html` | Page frame, introduction and footer |
| `images/` | Photos |

## Add a project

1. Copy one `{ ... }` block in `content.js` and change its `id`, name and texts.
2. Choose a drawing with `robot`. `printer`, `jumper`, `drone` and `arm` are ready and unused.
3. Commit. The project appears in the robot crowd and on the conveyor belt.

## Add a photo

1. Put the file in `images/`. About 1,300 pixels wide is enough.
2. Add a line to the project's `photos` list: `{ file: 'name.jpg', alt: 'What the photo shows', text: 'Caption' }`.

Link straight to a project with its id, for example `https://justusikavalko.github.io/#courier`.
