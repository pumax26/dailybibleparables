# Daily Bible Parables

A colorful, mobile-friendly Progressive Web App that shows a different Bible parable each day with scripture references, a modern explanation, a practical application, and reflective artwork.

## Features

- A new daily parable selected from a rotating non-repeating set
- Bible chapter and verse references with direct links to the passage
- Side-by-side explanation and application panels
- Day-by-day navigation with a quick `Today` reset
- Animated content transitions
- Installable PWA support for phone home screen use

## Publish on GitHub Pages

1. Create a GitHub account if you do not already have one.
2. Create a new GitHub repository.
3. Push this project to the `main` branch of that repository.
4. In GitHub, open `Settings` -> `Pages`.
5. Under `Build and deployment`, choose `GitHub Actions` as the source.
6. Push another change to `main` if needed, or run the `Deploy static site to GitHub Pages` workflow from the `Actions` tab.
7. After deployment finishes, your site will be available at:

   `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/`

## Add to Home Screen

1. Open the GitHub Pages URL in Safari on iPhone or in Chrome on Android.
2. Use the browser menu and choose `Add to Home Screen` or `Install App`.
3. Launch it from your home screen like an app.

## Local Preview

Run a local server in the project folder:

```bash
python3 -m http.server 8000
```

Then open:

`http://localhost:8000`

## Notes

- PWA install behavior works from `http://localhost` during testing or from a live `https://` site.
- It will not install correctly from a `file:///` URL.
