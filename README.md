# StoryBoard website

A static website for [StoryBoard](https://github.com/jweaver11/story-board). It has no build step or runtime dependencies.

The hero and gallery screenshots load directly from the app repository's `main` branch. Changes to existing images there may appear here after caches refresh; adding or renaming screenshots also requires updating `index.html`. The site icon remains local.

## Local preview

Serve this directory with any static web server, for example:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Netlify

Connect this repository to Netlify and publish the repository root (`.`). Leave the build command empty. The home page and privacy policy are available at `index.html` and `privacy.html`.

Update the privacy policy if the app's data practices, website services, or contact details change.
