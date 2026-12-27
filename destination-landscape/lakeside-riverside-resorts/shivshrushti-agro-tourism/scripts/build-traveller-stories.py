"""Render the homepage story collection from content/traveller-stories.json."""
from pathlib import Path
from html import escape
import json
import re

root = Path(__file__).resolve().parents[1]
stories = json.loads((root / "content/traveller-stories.json").read_text())
if not stories:
    raise SystemExit("Add at least one verified story.")
for story in stories:
    if not re.fullmatch(r"[A-Za-z0-9_-]{11}", story["id"]):
        raise SystemExit("Invalid YouTube ID.")
stories.sort(key=lambda story: not story["featured"])

def e(value):
    return escape(str(value), quote=True)

def card(story, index, featured=False):
    title, creator = e(story["title"]), e(story["creator"])
    kind = "featured" if featured else "preview"
    return f"""<button type="button" class="story-card story-{kind}" data-story-index="{index}" aria-label="Play {title} by {creator}">
          <span class="story-art"><img src="{e(story['thumbnail'])}" alt="YouTube thumbnail for {title}" width="1280" height="720" loading="lazy" decoding="async">
          <span class="story-shade" aria-hidden="true"></span>
          <span class="story-play" aria-hidden="true">▶</span>
          {'<span class="story-youtube" aria-hidden="true">▶ &nbsp; YouTube</span>' if featured else ''}
          </span><span class="story-card-copy"><span class="story-creator">{creator}</span><span class="story-title">{title}</span></span>
        </button>"""

featured = card(stories[0], 0, True)
previews = "\n        ".join(card(s, i) for i, s in enumerate(stories[1:3], 1))
data = json.dumps(stories, ensure_ascii=False).replace("<", "\\u003c")
dots = "\n          ".join(f'<button type="button" data-story-dot="{i}" aria-label="Show story {i+1}" aria-current="{str(i == 0).lower()}"></button>' for i in range(len(stories)))
section = f"""  <!-- traveller-stories:start -->
  <section class="traveller-stories section-pad" id="traveller-stories" aria-labelledby="stories-heading">
    <div class="wrap">
      <div class="stories-heading">
        <div><p class="section-label">Traveller stories</p><h2 id="stories-heading">Not Just Our Words.<br>See It for Yourself.</h2></div>
        <p>From peaceful mornings by Shivsagar Lake to memorable stays in Tapola, discover Shivshrushti through the experiences of travellers who have been here.</p>
      </div>
      <div class="stories-stage">
        <div class="stories-feature">{featured}</div>
        <div class="stories-previews">{previews}</div>
      </div>
      <div class="stories-toolbar">
        <div class="stories-position"><span class="stories-count" aria-live="polite">01 / {len(stories):02}</span>
          <div class="stories-dots" aria-label="Choose a story">{dots}</div>
        </div>
        <div class="stories-controls">
          <button type="button" class="round-button" data-story-prev aria-label="Previous traveller story">←</button>
          <button type="button" class="round-button" data-story-next aria-label="Next traveller story">→</button>
        </div>
      </div>
      <p class="stories-watch"><span aria-hidden="true">▶</span> <a href="{e(stories[0]['watchUrl'])}" target="_blank" rel="noopener noreferrer">Watch on YouTube <span aria-hidden="true">↗</span></a></p>
      <script type="application/json" id="traveller-stories-data">{data}</script>
    </div>
  </section>
  <!-- traveller-stories:end -->"""
path = root / "index.html"
html = path.read_text()
html, count = re.subn(r"  <!-- traveller-stories:start -->.*?  <!-- traveller-stories:end -->", lambda _: section, html, count=1, flags=re.S)
if count != 1:
    raise SystemExit("Homepage story markers missing.")
path.write_text(re.sub(r"[ \t]+\n", "\n", html))
