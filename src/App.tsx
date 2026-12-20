import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronDown, Compass, Layers3, Search, SlidersHorizontal, Sparkles } from "lucide-react";
import catalogue from "../catalogue/designs.json";

type Subcategory = { id: string; name: string };
type Category = { id: string; name: string; description: string; subcategories: Subcategory[]; designs: unknown[] };

const categories = catalogue.categories as Category[];

const directions: Record<string, [string, string]> = {
  destination: ["Coastal Editorial", "Barefoot Escape"],
  nature: ["Wild Terrain", "Quiet Canopy"],
  heritage: ["The Grand Residence", "Stories in Stone"],
  luxury: ["The Private Collection", "Wellness Rituals"],
  city: ["Urban Signature", "The Business Edit"],
  leisure: ["The Playful Getaway", "Celebration House"]
};

const descriptions: Record<string, [string, string]> = {
  destination: ["Immersive imagery, spacious storytelling and a strong sense of place.", "Relaxed layouts, warm details and an effortless holiday mood."],
  nature: ["Earthy typography and immersive landscapes for experience-led stays.", "Calm, minimal compositions that let the surroundings lead."],
  heritage: ["A refined, editorial system inspired by architecture and history.", "Texture, craft and narrative-led sections with a contemporary finish."],
  luxury: ["Restrained typography, generous space and considered detail.", "A softer visual language focused on restoration and wellbeing."],
  city: ["A confident, contemporary identity built for quick decisions.", "Compact storytelling with clear room, location and business details."],
  leisure: ["Bold visual moments and easy discovery of activities and facilities.", "An elegant event-first experience for memorable group occasions."]
};

const accents: Record<string, string[]> = {
  destination: ["coast", "sand"], nature: ["forest", "moss"], heritage: ["heritage", "clay"],
  luxury: ["noir", "sage"], city: ["city", "steel"], leisure: ["play", "celebrate"]
};

function App() {
  const [activeCategory, setActiveCategory] = useState("destination");
  const [activeSubcategory, setActiveSubcategory] = useState("all");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const selected = categories.find((category) => category.id === activeCategory) ?? categories[0];
  const filteredCategories = useMemo(() => categories.filter((category) =>
    category.name.toLowerCase().includes(query.toLowerCase()) ||
    category.subcategories.some((subcategory) => subcategory.name.toLowerCase().includes(query.toLowerCase()))
  ), [query]);

  const selectCategory = (id: string) => {
    setActiveCategory(id);
    setActiveSubcategory("all");
    setShowAll(false);
  };

  const visibleSubcategories = activeSubcategory === "all"
    ? selected.subcategories
    : selected.subcategories.filter((subcategory) => subcategory.id === activeSubcategory);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#">
          <span className="brand-mark"><Layers3 size={19} strokeWidth={1.8} /></span>
          <span>stayform<span className="brand-dot">.</span><small>HOTEL DESIGN LIBRARY</small></span>
        </a>
        <div className="sidebar-label">EXPLORE COLLECTIONS</div>
        <nav className="category-nav" aria-label="Hotel categories">
          {categories.map((category, index) => (
            <button className={activeCategory === category.id ? "nav-item active" : "nav-item"} key={category.id} onClick={() => selectCategory(category.id)}>
              <span className="nav-number">0{index + 1}</span>
              <span>{category.name}</span>
              <span className="nav-count">02</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note-icon"><Sparkles size={16} /></div>
          <p>Distinct hotel identities.<br />One thoughtful foundation.</p>
          <span>AN INDEPENDENT DESIGN INITIATIVE</span>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>LIBRARY</span><span className="crumb-slash">/</span><strong>COLLECTIONS</strong></div>
          <div className="topbar-right"><span className="status-dot" /> DESIGN SYSTEM IN PROGRESS <span className="topbar-divider" /> <span>2026</span></div>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span /> THE HOTEL WEBSITE COLLECTION</div>
            <h1>Find the right<br /><em>look & feel.</em></h1>
            <p className="hero-description">A curated library of website design directions, shaped around the character of each property. Explore a collection, find a visual direction, and make it your own.</p>
            <a className="text-link" href="#collections">EXPLORE THE LIBRARY <ArrowDownRight size={16} /></a>
          </div>
          <div className="hero-art" aria-label="Abstract architectural hotel moodboard">
            <div className="art-sun" />
            <div className="art-arch art-arch-back" />
            <div className="art-arch art-arch-front" />
            <div className="art-caption"><span>01 / 06</span><span>DESIGN WITH A SENSE OF PLACE</span></div>
            <div className="art-side-label">STAYFORM · VOL. 01</div>
          </div>
        </section>

        <section className="collection-section" id="collections">
          <div className="section-heading">
            <div>
              <div className="eyebrow muted">THE COLLECTIONS</div>
              <h2>Browse by property type<span>.</span></h2>
              <p>Start with what makes the property special.</p>
            </div>
            <div className="search-wrap"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a property type..." aria-label="Search property types" /><SlidersHorizontal size={16} /></div>
          </div>

          {query && (
            <div className="search-results">
              {filteredCategories.length ? filteredCategories.map((category) => (
                <button key={category.id} onClick={() => { selectCategory(category.id); setQuery(""); }}>{category.name}<ArrowUpRight size={14} /></button>
              )) : <span>No matching collections. Try another search.</span>}
            </div>
          )}

          <div className="collection-layout">
            <div className="collection-list">
              {categories.map((category, index) => (
                <button key={category.id} className={activeCategory === category.id ? "collection-row selected" : "collection-row"} onClick={() => selectCategory(category.id)}>
                  <span className="collection-index">0{index + 1}</span>
                  <span className="collection-name">{category.name}</span>
                  <span className="collection-total">02</span>
                  <ArrowUpRight className="collection-arrow" size={16} />
                </button>
              ))}
            </div>
            <div className="collection-detail">
              <div className="detail-topline"><span>COLLECTION 0{categories.findIndex((category) => category.id === selected.id) + 1}</span><span>02 DESIGN DIRECTIONS</span></div>
              <h3>{selected.name}</h3>
              <p className="detail-description">{selected.description}</p>
              <div className="subcategory-label">EXPLORE A SUBCATEGORY <ChevronDown size={14} /></div>
              <div className="subcategory-chips">
                <button className={activeSubcategory === "all" ? "chip active" : "chip"} onClick={() => setActiveSubcategory("all")}>All types</button>
                {selected.subcategories.map((subcategory) => (
                  <button className={activeSubcategory === subcategory.id ? "chip active" : "chip"} key={subcategory.id} onClick={() => setActiveSubcategory(subcategory.id)}>{subcategory.name}</button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="directions-section">
          <div className="directions-heading">
            <div><div className="eyebrow muted">DESIGN DIRECTIONS</div><h2>Two ways to tell the story<span>.</span></h2></div>
            <span className="direction-count">SHOWING {visibleSubcategories.length * 2} CONCEPT SLOTS</span>
          </div>
          {visibleSubcategories.map((subcategory) => (
            <div className="subcategory-group" key={subcategory.id}>
              <div className="subcategory-title"><h3>{subcategory.name}</h3><span>01 COLLECTION / 02 DIRECTIONS</span></div>
              <div className="design-grid">
                {[0, 1].map((index) => (
                  <article className="design-card" key={index}>
                    <div className={`design-preview ${accents[selected.id][index]}`}>
                      <div className="preview-top"><span>YOUR HOTEL</span><span>STAY · EXPERIENCE · DISCOVER</span></div>
                      <div className="preview-scene">
                        <span className="scene-kicker">{index === 0 ? "A PLACE TO REMEMBER" : "ESCAPE THE EVERYDAY"}</span>
                        <span className="scene-title">{directions[selected.id][index]}</span>
                        <span className="scene-rule" />
                        <span className="scene-cta">DISCOVER MORE ↗</span>
                      </div>
                      <div className="preview-bottom"><span>HOSPITALITY, THOUGHTFULLY DESIGNED</span><span>01 — 0{index + 1}</span></div>
                      <span className="preview-watermark">{index === 0 ? "A" : "B"}</span>
                    </div>
                    <div className="design-card-info">
                      <div><span className="design-label">DIRECTION 0{index + 1}</span><h4>{directions[selected.id][index]}</h4><p>{descriptions[selected.id][index]}</p></div>
                      <span className="concept-status">CONCEPT<br />IN PROGRESS</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <footer className="footer"><span>STAYFORM<span className="brand-dot">.</span> HOTEL DESIGN LIBRARY</span><span>BUILT AROUND THE CHARACTER OF EVERY STAY.</span><a href="https://github.com/abhishekSonawane97/hotel-design-library" target="_blank" rel="noreferrer">VIEW PROJECT <ArrowUpRight size={13} /></a></footer>
      </main>
    </div>
  );
}

export default App;