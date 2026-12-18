# brunodamacena.github.io

Personal site of Bruno Damacena, a Backend Software Engineer: a one-page résumé and project portfolio, in English and Portuguese. Live at [brunodamacena.dev](https://brunodamacena.dev).

Plain HTML, CSS and JavaScript, with no framework, build step or dependencies. Hosted on GitHub Pages.

## Structure

- `index.html`: the page. Each piece of text is written twice, tagged `lang="en"` and `lang="pt"`; the language switch shows one and remembers the choice.
- `css/plain.css`: all styles.
- `js/projects.js`: the project cards and the screenshot modal. Project text and images are defined at the top of the file.
- `img/`: profile photo, favicon and project screenshots (WebP).

## Running locally

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>.

## License

MIT. The original layout came from the Start Bootstrap Resume theme; see `LICENSE`.
