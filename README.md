# Topics in Mathematical Biology (MATH34041): Networks in Biology

Source for the Jupyter book for Part II of the NTU module **Topics in Mathematical Biology**: notes, seminar notebooks, problem sheets and coursework on network science in biology.

- **Read the book:** <https://jjcrofts77.github.io/TMB-MATH34041/>
- **Lecture slides:** <https://jjcrofts77.github.io/TMBSlides/>

The book's home page, with the full contents, is [`intro.md`](intro.md). The page order is set in [`_toc.yml`](_toc.yml).

## Repository layout

| Path | What it holds |
|---|---|
| `content/notebooks/Chapter0` to `Chapter4` | the chapters (Jupyter notebooks) |
| `content/ProblemSheets/` | Problem Sheets 1–6 |
| `content/coursework/` | coursework specification and the *C. elegans* data |
| `content/Data/` | network data sets used in the notebooks and for projects |
| `content/images/` | figures |
| `_static/` | files served as they are (PDFs, video, CSS) |

## Building and publishing

The book uses [Jupyter Book](https://jupyterbook.org) 1.x:

```
pip install "jupyter-book<2" sphinx-proof sphinx-inline-tabs ghp-import
```

1. **Build** with the outputs already saved in the notebooks. Add this to the end of `_config.yml` for the build (or keep it there):

   ```yaml
   execute:
     execute_notebooks: "off"
   ```

   then run `jupyter-book build .`
2. **Publish** the HTML to the `gh-pages` branch, which GitHub Pages serves:

   ```
   ghp-import -n -p -f _build/html
   ```

Only the pages listed in `_toc.yml` are built.
