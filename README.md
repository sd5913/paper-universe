# 🌸 Paper Universe 2.0 — A Little World to Grow

**An interactive digital pop-up book where imagination, discovery, and small acts of care bring a magical paper universe back to life.**

**PolyU School of Design | SD5913 — Programming for Artists and Designers**

[🎮 Play Paper Universe](https://sd5913.github.io/paper-universe/) · [📖 Development Process](./PROCESS.md) · [🧪 Testing & Feedback](./PLAYTESTING.md) · [🛠 Technical Agreement](./TECHNICAL_AGREEMENT.md)

![Paper Universe — The Restored Storybook](assets/screenshots/home.webp)

---

## 📖 Project Overview

Paper Universe is an interactive browser-based experience inspired by traditional pop-up books, origami, and handcrafted paper-cut illustrations.

The experience begins in a magical world that has lost its vitality. Players open an enchanted storybook and explore three interconnected worlds, discovering hidden combinations, nurturing nature, and collecting magical energy.

Rather than focusing on competition or time pressure, Paper Universe encourages curiosity, experimentation, gentle interaction, and playful discovery.

By completing all three worlds, players restore the magic of the storybook and transform the damaged landscape into a vibrant paper universe.


### Intended Audience

Paper Universe is designed for casual players, students, and audiences interested in interactive art, handcrafted aesthetics, and relaxed digital exploration. It encourages creative experimentation and discovery without competitive pressure or strict time limits.

---

## 🌍 Explore Three Magical Worlds

### 🌱 Chapter 1 — Living World: The Origami Meadow

![Living World](assets/screenshots/living.webp)

A peaceful paper meadow where players nurture plants, awaken a Flower Fairy, and discover the relationship between nature and magical energy.

**Key interactions:**

- Awaken the Flower Fairy.
- Collect water from the pond and nurture plants.
- Switch between daytime and dusk.
- Discover nocturnal creatures and collect fireflies.
- Craft magical objects through environmental exploration.

**Discovery goal:** 3 discoveries.

---

### 🌈 Chapter 2 — Weather World

![Weather World](assets/screenshots/weather.webp)

An open-ended interactive sky where players experiment with weather elements and discover unexpected atmospheric reactions.

Players can freely add, drag, move, and combine the Sun, Cloud, Rain, Snow, and Wind.

**Key interactions:**

- Create weather elements using the interactive toolbar.
- Drag and combine elements to discover new weather conditions.
- Bring the Sun near Rain to create a rainbow.
- Discover animated weather events, including blizzards and tornadoes.
- Experience procedural sound effects and continuous environmental animations.

**Discovery goal:** 6 discoveries.

---

### 💎 Chapter 3 — Crystal World

![Crystal World](assets/screenshots/crystal.webp)

A mysterious paper-cut cavern where natural elements can be combined to awaken hidden magical objects.

Players explore relationships between sunlight, spring rain, rocks, wildflowers, and crystals through drag-and-drop interactions.

**Key interactions:**

- Drag natural elements together to discover hidden recipes.
- Create new objects through successful combinations.
- Explore the recipe book and interactive guidance.
- Awaken the final Origami Heart.
- Experience magical particles, sound effects, and visual feedback.

The Origami Heart remains hidden until the required fusion is successfully completed.

**Discovery goal:** 3 discoveries.

---

## ✨ Narrative Progression

The three worlds form a connected narrative rather than three isolated interactive demonstrations.

The experience follows this progression:

1. Enter the damaged magical landscape.
2. Open the enchanted storybook.
3. Discover the three magical worlds.
4. Collect all 12 discoveries.
5. Restore the magic of the storybook.
6. Return to the restored paper universe.

Progress is saved locally in the browser, allowing players to return to the storybook without losing their discoveries.

The Start Over option allows players to restart the narrative after confirmation.

---

## 🎨 Visual and Experience Design

Paper Universe adopts a consistent handcrafted aesthetic inspired by physical paper art.

The visual design combines:

- Layered paper-cut illustrations.
- Soft pastel colours and tactile paper textures.
- Origami-inspired interactive objects.
- Gentle shadows and environmental animations.
- Illustrated guidance and storybook transitions.
- A magical fairy companion across the worlds.
- Contrasting visual states before and after magical restoration.

Each world has its own atmosphere while remaining part of the same visual universe.

---

## 🎵 Audio Design

The final experience includes procedural background music and interactive sound effects.

- Homepage: a gentle storybook-inspired melody.
- Living World: light and peaceful background music.
- Weather World: playful music and weather fusion feedback.
- Crystal World: slower, mysterious ambient music.

Music is generated through original procedural note sequences using the Web Audio API rather than licensed music recordings.

Browser audio may require an initial click or other user interaction before playback begins.

---

## 🎮 How to Play

| Interaction | Input |
| --- | --- |
| Open the storybook | Click the book or Open the Book button |
| Explore chapters | Use the storybook navigation |
| Enter a world | Click its chapter entrance |
| Interact with objects | Click, drag, or hold depending on the object |
| Discover combinations | Bring compatible elements together |
| View instructions | Click Guide |
| Return to the storybook | Click Return to Book |
| Control background music | Use the Sound control |
| Restart the adventure | Click Start Over and confirm |

The experience is designed primarily for desktop mouse and trackpad interaction.

For the best visual experience, use a modern desktop browser in fullscreen mode with a 16:9 display.

---

## 🚀 Getting Started

### Option A — Play Online (Recommended)

No installation is required.

**[Launch Paper Universe 2.0](https://sd5913.github.io/paper-universe/)**

The complete experience is hosted through GitHub Pages.

### Option B — Run Locally

Requirements:

- Python 3
- Git
- A modern web browser
- Internet access for cloning the repository, online deployment, and any remaining external resources

Clone the official project repository:

```bash
git clone https://github.com/sd5913/paper-universe.git
cd paper-universe
```

Start a local HTTP server:

```bash
python3 -m http.server 8012
```

Alternatively, if uv is installed:

```bash
uv run python -m http.server 8012
```

Open the following address in your browser:

http://127.0.0.1:8012/

The final integrated experience starts from `index.html`.

Streamlit is not required to launch the final browser-based version.

Living World uses a locally bundled copy of p5.js 1.9.0, introduced in [PR #16](https://github.com/sd5913/paper-universe/pull/16), to remove its reliance on the previous external CDN. No API keys or additional secret configuration are required for the final static experience.

---

## 🛠 Technical Architecture

The final integrated experience uses a static web architecture with shared JavaScript systems connecting the three interactive worlds.

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure and world interfaces |
| CSS3 | Responsive layouts, visual styling, and transitions |
| JavaScript | Interaction logic, state management, and narrative progression |
| p5.js | Creative coding, canvas rendering, and animations |
| Web Audio API | Procedural music and interactive audio feedback |
| LocalStorage | Persistent discoveries and narrative progress |
| Python | Local development server and earlier prototypes |
| Streamlit | Earlier modular application prototypes |
| Git / GitHub | Version control and team collaboration |
| GitHub Pages | Online deployment |

---

## 🗂 Repository Structure

```text
paper-universe/
├── index.html
├── book.html
├── assets/
│   ├── screenshots/
│   └── vendor/  # Local p5.js and licence
├── css/
├── js/
│   ├── homepage.js
│   ├── book.js
│   ├── progress.js
│   ├── spirit.js
│   ├── story.js
│   ├── world-turn.js
│   └── experience-polish.js
├── living-world/
│   └── index.html
├── weather_world/
│   └── index.html
├── secret_world/
│   ├── index.html
│   ├── assets/
│   └── js/
├── modules/
├── app.py
├── living_world_standalone.html
├── README.md
├── PROCESS.md
├── PLAYTESTING.md
├── TECHNICAL_AGREEMENT.md
├── pyproject.toml
└── uv.lock
```

The root HTML files and the three world directories form the final playable experience.

Earlier Python and Streamlit modules are retained as part of the project's development history.

---

## 👥 Team Members and Contributions

Paper Universe was developed collaboratively by four students, with individual responsibilities and shared integration work.

| Team Member | Primary Responsibility | Contributions |
| --- | --- | --- |
| **Guo Zijun** | Weather World, Project Coordination and Final Integration | Weather interaction design, combination mechanics, visual assets, animations, narrative progression, magical restoration, shared interface improvements, audiovisual polish, Crystal World refinement, homepage refinement, integration and deployment. |
| **Zhou Xuantong** | Living World | Meadow interaction design, botanical nurturing, fairy interactions, day/dusk system, firefly collection, crafting mechanics, and Living World implementation. |
| **Meng Wenxuan** | Crystal World | Initial Crystal World design, element combination mechanics, recipe system, and original cavern implementation. |
| **Zhao Xiuwei** | Homepage and Storybook Interface | Initial homepage design, storybook interface, visual presentation, and world navigation implementation. |

### Final Integration and Refinement

Following the initial development of the individual modules, Guo Zijun led the final integration and experience refinement.

This included:

- Connecting the three worlds through a unified narrative.
- Redesigning the homepage's narrative and magical restoration states.
- Refining the Crystal World interface and interactive assets.
- Introducing shared discovery feedback and completion indicators.
- Adding procedural background music across the experience.
- Improving Weather World sound effects.
- Fixing the premature appearance of the Origami Heart.
- Coordinating final integration, browser testing, and GitHub Pages deployment.

The final experience builds upon the original contributions of all four team members.

---

## 🔄 Development Process

The project evolved through multiple stages of collaborative development:

1. Initial concept exploration and interaction experiments.
2. Development of the Weather World prototype.
3. Expansion into a multi-world paper universe.
4. Parallel development of individual modules.
5. Integration of three playable worlds.
6. Storybook navigation and narrative progression.
7. Final audiovisual refinement and online deployment.

Git commits, branches, pull requests, issues, and project documentation record the development process.

For further details, see [PROCESS.md](./PROCESS.md).

---

## 🧪 Testing and Known Limitations

The integrated experience has undergone local browser testing and an online smoke test following GitHub Pages deployment.

The final refinement includes improvements to navigation, discovery feedback, visual consistency, audio, and the Crystal World ending interaction.

Current limitations include:

- Browser audio requires user interaction before playback.
- Page transitions may behave differently across browsers.
- Living World contains large embedded visual assets and may briefly display a blank screen during initial loading.
- Restricted-network operation and loading-error recovery have not been comprehensively validated.
- The experience is primarily designed for desktop pointer interaction.
- Full mobile, touch, keyboard accessibility, and cross-browser compatibility have not been comprehensively validated.

Tutor reviews and informal peer feedback informed the narrative, onboarding and interaction refinements. Formal independent participant playtesting has not been documented. See [PLAYTESTING.md](./PLAYTESTING.md) and [PROCESS.md](./PROCESS.md) for evaluation evidence and limitations.

---

## 🤖 AI-Assisted Development

AI tools were used during development to support creative exploration, visual asset production, coding assistance, debugging, and documentation.

The team directed the design decisions, evaluated generated outputs, selected and refined assets, tested interactions, and integrated the individual modules.

AI-assisted outputs were treated as development materials requiring human review and refinement.

---

## 📜 Credits and Third-Party Resources

- **Design and development:** Paper Universe project team.
- **Visual assets:** Team-created and AI-assisted paper-cut illustrations and interactive objects.
- **AI assistance:** ChatGPT supported concept development, asset generation, coding, debugging and documentation; outputs were reviewed and refined by the team.
- **Creative coding:** [p5.js](https://p5js.org/), version 1.9.0, with its accompanying [licence](./assets/vendor/p5-LICENSE.txt) included in the repository.
- **Audio:** Procedural melodies and interaction sounds generated through the Web Audio API.
- **Development tools:** Visual Studio Code, Python, Streamlit, uv, Git and GitHub.
- **Hosting:** GitHub Pages.

---

## 📚 Project Documentation

- [PROCESS.md](./PROCESS.md) — Design development, iteration, and reflection.
- [PLAYTESTING.md](./PLAYTESTING.md) — Tutor and peer feedback, testing, design responses and evaluation limitations.
- [Repository Projects](https://github.com/sd5913/paper-universe/projects) — Entry point for linked project planning boards.
- [Release History](https://github.com/sd5913/paper-universe/releases) — Published versions and release notes.
- [TECHNICAL_AGREEMENT.md](./TECHNICAL_AGREEMENT.md) — Team collaboration and technical conventions.
- [GitHub Issues](https://github.com/sd5913/paper-universe/issues) — Task tracking and development feedback.
- [Pull Requests](https://github.com/sd5913/paper-universe/pulls?q=is%3Apr) — Integration history and code changes.

---

## 🎓 Academic Context

**Course:** SD5913 — Programming for Artists and Designers

**Programme:** MSc Innovative Multimedia Entertainment

**Institution:** School of Design, The Hong Kong Polytechnic University

**Academic Year:** 2026–2027

**Project:** Group Final Project

---

*Made of paper, imagination & little wonders.*
