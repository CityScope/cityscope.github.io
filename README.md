# CityScope

[CityScope](https://cityscope.media.mit.edu/) brings together open-source platforms, tools, and interactive models for urban decision making. The [City Science Center](https://www.media.mit.edu/groups/city-science/overview/) at the MIT Media Lab develops these tools with partners around the world.

- [Explore the projects](https://www.media.mit.edu/projects/cityscope/overview/)
- [Read the publications](https://cityscope.media.mit.edu/#publications)
- [Browse the repositories](https://github.com/orgs/CityScope/repositories)

## How the publication list works

The bibliography is curated by hand. The initial selection included 31 works from [Ariel Noyman's Google Scholar profile](https://scholar.google.com/citations?user=2QzGsBYAAAAJ&hl=en) and eight additional works from the [MIT Media Lab](https://www.media.mit.edu/projects/cityscope/publications/) and other research sources. Duplicate and incomplete listings were excluded.

[site/index.html](site/index.html) is the source of truth. Each paper is one `<li>` inside `<ul id="papers">`. There is no JSON feed or automatic Scholar sync. [site/publications.js](site/publications.js) filters the text already on the page and counts the results. All entries remain readable without JavaScript.

### Add or update a paper

1. Check the title, author order, year and venue against the publisher, conference proceedings or institutional record. Use a stable HTTPS link, such as a DOI or an MIT publication page.
2. Search for the title and DOI in `site/index.html`. If the work is already listed, update its entry. Otherwise, copy one complete `<li>…</li>` block into the appropriate year, newest years first.
3. Edit the link in `href`, the year in both `datetime` and the visible text, the title in `<h3>`, and the authors in `<p>` and the venue in `<i>`. Use `&amp;` for literal ampersands in HTML.
4. Save and reload the preview. Check the link and search by title, author and year. The total updates automatically.

An existing entry illustrates the format.

```html
<li>
  <a class="paper" href="https://www.media.mit.edu/publications/cityscope/">
    <time datetime="2022">2022</time>
    <div>
      <h3>CityScope: An Urban Modeling and Simulation Platform</h3>
      <p>Ariel Noyman <i>Doctoral thesis, MIT</i></p>
    </div>
  </a>
</li>
```

## Preview and publication

Open `site/index.html` directly or run `python3 -m http.server 8000 --bind 127.0.0.1 --directory site` from the repository root and visit [the local preview](http://127.0.0.1:8000/).

Changes to `site/` or the Pages workflow on `master` publish only the contents of `site/` to `cityscope.media.mit.edu`. No package installation or build is required.

## Former documentation

The [last version of the guides](https://github.com/CityScope/cityscope.github.io/tree/6cb49237505dd2ee79d0117b59b241773907acdf/docs) is preserved for historical reference. See individual project repositories for their current status.
