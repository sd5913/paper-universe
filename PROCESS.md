
# 🌸 Paper Universe 2.0 — Design & Development Process

**Project:** Paper Universe — A Little World to Grow  
**Course:** SD5913 — Programming for Artists and Designers  
**Programme:** MSc Innovative Multimedia Entertainment  
**Institution:** The Hong Kong Polytechnic University, School of Design  
**Academic Year:** 2026–2027  

**Team Members:** Guo Zijun, Zhou Xuantong, Meng Wenxuan, Zhao Xiuwei

[Play the Final Experience](https://sd5913.github.io/paper-universe/) | [Project Repository](https://github.com/sd5913/paper-universe)

![Paper Universe — Restored Magical World](assets/screenshots/home.webp)

---

## 1. Project Origins

### 1.1 Initial Concept — The Perfect Garden

The project initially began with a concept called The Perfect Garden, which explored the relationship between control, freedom, and environmental interaction.

Rather than creating a conventional game with strict objectives and competitive mechanics, we wanted to develop an interactive environment where users could experiment freely and discover unexpected outcomes.

The initial design focused on three principles:

- Encouraging curiosity through experimentation.
- Allowing users to influence their surroundings.
- Creating surprising outcomes through simple interactions.

We wanted the experience to remain accessible while providing enough depth to encourage repeated exploration.

### 1.2 From Garden to Weather World

During early concept development, the project shifted towards weather as its primary interactive system.

Weather provided a familiar visual language and a natural opportunity to explore relationships between environmental elements.

For example, users could combine sunlight and rain to discover a rainbow or combine snow and wind to create a blizzard.

This direction allowed us to communicate cause and effect through visual interaction rather than lengthy written explanations.

The Weather World prototype subsequently became one of the foundations of Paper Universe.

---

## 2. Concept Evolution — Paper Universe

As development progressed, we expanded the original weather-based experience into a larger interactive paper universe.

The new concept introduced three complementary worlds:

- Living World — nurturing and ecological growth.
- Weather World — experimentation and atmospheric discovery.
- Crystal World — combination, transformation, and magical crafting.

Each world explores a different form of environmental interaction while sharing a consistent handcrafted visual identity.

### 2.1 Visual Direction

We adopted a paper-cut and origami-inspired aesthetic influenced by physical pop-up books and miniature dioramas.

The visual language includes:

- Layered paper illustrations.
- Soft shadows and visible paper textures.
- Rounded organic silhouettes.
- Gentle environmental animations.
- Pastel colours and handcrafted decorative elements.

This visual direction helped connect the individual modules despite their different interaction systems.

### 2.2 Experience Design Principles

Our design prioritised:

1. Curiosity rather than competition.
2. Discovery rather than memorisation.
3. Visual feedback rather than excessive instructions.
4. Environmental storytelling rather than complex menus.
5. A coherent experience rather than isolated technical demonstrations.

---

## 3. Team Collaboration and Project Management

The project was developed by four team members with individual module responsibilities.

| Team Member | Primary Responsibility |
| --- | --- |
| Guo Zijun | Weather World, project coordination, final integration and experience refinement |
| Zhou Xuantong | Living World |
| Meng Wenxuan | Initial Crystal World development |
| Zhao Xiuwei | Initial homepage and storybook interface |

### 3.1 Task Distribution

During the early development stage, we identified the importance of ensuring that each team member had an independent and meaningful contribution.

Instead of allowing one person to develop the entire experience, we divided the project into individual modules with clear responsibilities.

Tasks were reviewed and adjusted as the project developed.

### 3.2 GitHub Collaboration

The team used GitHub to manage development and maintain a shared project repository.

Our collaboration workflow included:

- Individual development branches.
- GitHub Issues for task allocation.
- Project boards for progress tracking.
- Milestones for development targets.
- Pull requests for module integration.
- Commit history for documenting changes.
- GitHub Pages for online deployment.

Guo Zijun coordinated the repository setup, task organisation, integration workflow, and final deployment.

### 3.3 Final Integration Responsibilities

Following the initial development of individual modules, Guo Zijun undertook the final integration and substantial refinement of the homepage and Crystal World.

This included narrative design, interface consistency, visual asset refinement, audio integration, progress tracking, and technical problem-solving.

The final experience builds upon the initial contributions of all four team members.

---

## 4. Weather World — Development and Iteration

**Primary Developer: Guo Zijun**

![Weather World](assets/screenshots/weather.webp)

Weather World is an open-ended interactive environment where users can create and combine atmospheric elements.

### 4.1 Early Interaction Prototype

The initial prototype focused on draggable weather elements.

Users could place objects within the browser canvas and move them freely.

Early development established:

- Object creation.
- Drag-and-drop interaction.
- Element positioning.
- Basic collision detection.
- Combination-based reactions.

Although the initial prototype demonstrated the core concept, its interaction feedback was limited and combinations could sometimes trigger unintentionally.

### 4.2 Improving Interaction Reliability

Later iterations introduced more deliberate interaction rules.

Two different triggering methods were developed:

- Proximity-based interaction.
- Overlap-and-release fusion.

For example, sunlight and rain can produce a rainbow when brought close together, while other combinations require users to overlap and release compatible elements.

This distinction was introduced to make interactions feel more intentional and reduce accidental reactions.

### 4.3 Visual Asset Development

The original weather elements were gradually replaced with a consistent paper-cut visual library.

The asset collection included:

- Sun.
- Cloud.
- Rain cloud.
- Snowflake.
- Wind.
- Water droplets.
- Lightning.
- Rainbow.

Assets were developed as transparent images and adjusted to maintain consistent visual proportions.

Several iterations were required to refine the size of snowflakes, water droplets, and other atmospheric elements.

### 4.4 Environmental Animation

Static objects were enhanced with continuous procedural animation.

These included:

- Rotating and drifting weather elements.
- Falling rain and snow.
- Animated wind movement.
- Lightning effects.
- Blizzard particles.
- Tornado movement.

Layering was also adjusted so that rain, snow, lightning, and connecting visual elements appeared naturally behind or around their associated clouds.

These refinements helped create a more convincing layered paper environment.

### 4.5 Combination Mechanics

Weather World gradually developed six discoverable atmospheric reactions.

Important examples include:

| Combination | Result |
| --- | --- |
| Sun + Rain | Rainbow |
| Snow + Wind | Blizzard |
| Wind + Wind | Tornado |

The tornado was designed as a particularly surprising interaction because it could influence other objects in the environment.

Rather than simply displaying a new image, it creates movement and changes the existing composition.

This supported our original design goal of rewarding experimentation with unexpected environmental behaviour.

### 4.6 Problem Solving

Several issues emerged during iterative development:

- Weather reactions triggering unintentionally.
- Snowflakes and water droplets appearing too large.
- Incorrect visual layering.
- Restrictions on adding new elements during a blizzard.
- Inconsistent interaction feedback.

These problems were addressed through adjustments to interaction thresholds, animation logic, visual scale, and state management.

Some minor visual behaviours were accepted when they did not prevent the core interaction loop from functioning.

### 4.7 Final Weather World Refinement

The final version introduced:

- A clearer discovery counter.
- Sky energy progression.
- Illustrated guidance.
- Procedural weather sound effects.
- Background music.
- Chapter completion feedback.
- Shared storybook navigation.

Weather World evolved from an experimental drag-and-drop prototype into a complete chapter within the larger narrative experience.

---

## 5. Living World — The Origami Meadow

**Primary Developer: Zhou Xuantong**

![Living World](assets/screenshots/living.webp)

Living World explores ecological nurturing through gentle environmental interactions.

Its design encourages users to care for plants, discover creatures, and interact with a miniature paper meadow.

### 5.1 Core Gameplay Loop

The original Living World development established four main interaction stages:

1. Awakening the Flower Fairy.
2. Collecting water and nurturing plants.
3. Switching between Day and Dusk and gathering fireflies.
4. Crafting ecological objects through the workbench.

The illustrated Origami Meadow Guide introduces these interactions through a four-page onboarding sequence.

### 5.2 Visual Asset Pipeline

Living World uses a collection of transparent paper-cut sprites, including:

- Flower Fairy.
- Frog.
- Owl.
- Fireflies.
- Watering can.
- Lantern.
- Flowers and mushrooms.
- Moon and stars.

During the earlier Streamlit development stage, image assets were embedded through Base64 Data URIs.

The Python function `load_asset_data_uri()` was introduced to resolve image paths and reduce asset-loading problems inside embedded HTML components.

This approach improved asset portability, although it also increased the size of the generated HTML.

### 5.3 Procedural Animation

The module uses p5.js to animate environmental elements.

Examples include:

- Water ripples.
- Grass movement.
- Falling leaves.
- Fairy movement.
- Firefly trajectories.
- Day and Dusk lighting transitions.
- Harvest particles and energy orbs.

Web Audio API feedback was also incorporated into the interaction system.

### 5.4 Five Development Phases

#### Phase 1 — Core Canvas and Asset Integration

Established the original p5.js meadow canvas, transparent sprite library, fairy interactions, watering system, and plant growth mechanics.

#### Phase 2 — Dusk Lighting and Firefly Mechanics

Introduced nighttime visual assets, lighting transitions, lantern charging, firefly collection, and particle feedback.

#### Phase 3 — Spatial Calibration

Adjusted sprite positioning, interactive hitboxes, animation speeds, notification sizing, and state cleanup.

#### Phase 4 — Guide Readability

Refined the illustrated onboarding guide and removed unnecessary external interface elements to improve immersion.

#### Phase 5 — Fullscreen Exhibition Adaptation

Adapted the original canvas towards a 16:9 full-bleed presentation.

The earlier implementation used Streamlit viewport overrides and p5.js `pixelDensity(2)` to improve presentation quality.

### 5.5 Technical Challenges

The original Living World development addressed several technical problems:

| Challenge | Solution |
| --- | --- |
| Broken relative asset paths inside Streamlit | Base64 Data URI embedding |
| White margins and unwanted scrolling | Full-viewport CSS adjustments |
| Soft visual edges on high-density displays | Increased canvas pixel density |
| JavaScript escaping inside Python templates | Corrected string escaping |
| Integration conflicts | Git merge reconciliation and local server restarts |

These solutions formed an important part of the project's earlier technical development.

### 5.6 Final Integration

Living World was subsequently incorporated into the standalone browser-based Paper Universe architecture.

Shared navigation, discovery tracking, background music, and narrative progression connect the meadow to the other two worlds.

---

## 6. Crystal World — Development and Refinement

**Initial Developer: Meng Wenxuan**  
**Final Refinement: Guo Zijun**

![Crystal World](assets/screenshots/crystal.webp)

Crystal World introduces a darker and more mysterious environment focused on magical combinations.

### 6.1 Initial Development

The initial Crystal World implementation established:

- An interactive cavern environment.
- Draggable natural elements.
- Combination-based crafting.
- A recipe system.
- Magical transformation effects.
- A final Origami Heart interaction.

The original combination mechanics provided the foundation for the final chapter.

### 6.2 Visual Consistency

During final integration, we identified a need to improve the visual relationship between Crystal World and the other chapters.

Guo Zijun refined the interactive assets using the shared paper-cut aesthetic.

Seven individual WebP sprites were introduced:

- Sun.
- Spring Rain.
- Rock.
- Wildflowers.
- Raw Stone.
- Crystal.
- Origami Heart.

These assets replaced earlier procedural element drawings while retaining the existing recipe logic.

### 6.3 Interface Refinement

The final refinement included:

- English interface labels and instructions.
- More consistent paper-cut visual assets.
- Shared navigation controls.
- Discovery feedback.
- Background music.
- Improved presentation of magical combinations.

The original crafting system was retained to preserve the module's core contribution.

### 6.4 Origami Heart Reveal

During local testing, Guo Zijun identified that the final Origami Heart was visible before the player had completed the required combination.

This weakened the sense of discovery because the final reward was already present in the environment.

The interaction was revised so that the heart remains hidden until the required fusion is completed.

The final reveal uses local animation and magical particles rather than disruptive camera movement.

Screen zooming and shaking were removed to maintain the calm visual character of Paper Universe.

---

## 7. Homepage, Storybook and Narrative Design

**Initial Interface Developer: Zhao Xiuwei**  
**Narrative Redesign and Final Refinement: Guo Zijun**

### 7.1 Initial Homepage

The initial homepage introduced the visual identity of Paper Universe and provided access to the interactive worlds.

The book-inspired interface became an important part of the project's overall presentation.

### 7.2 Storybook Navigation

We developed the homepage into a more immersive storybook-based experience.

The book allows users to browse chapters and enter individual worlds.

Page-turning animations were introduced to strengthen the relationship between the digital interface and physical pop-up books.

### 7.3 Identified Narrative Problem

During development, the three worlds contained individual interaction systems, but the overall experience lacked a sufficiently clear shared motivation.

Users could explore each chapter without necessarily understanding why the discoveries were important.

Following tutor feedback, Guo Zijun developed a unified narrative centred on restoring lost magic.

### 7.4 Magical Restoration

The final experience begins with a damaged magical landscape and a faded storybook.

Players explore the three worlds and complete their discoveries to restore the universe.

The progression consists of:

- Living World: 3 discoveries.
- Weather World: 6 discoveries.
- Crystal World: 3 discoveries.

Completing all 12 discoveries restores the magical landscape and storybook.

The restored homepage provides a visual conclusion to the player's journey.

![Restored Paper Universe](assets/screenshots/home.webp)

### 7.5 Fairy Companion

A shared fairy companion was incorporated into the experience to connect the individual worlds.

The fairy provides visual continuity and reinforces the impression that the player is travelling through one connected universe.

### 7.6 Navigation Improvements

Several navigation problems were identified during integration:

- Delayed page-turn animations.
- Brief visual flashes between pages.
- Inconsistent fullscreen presentation.
- Returning to an incorrect storybook chapter.
- Inconsistent fairy sizing.
- Differences in guide presentation.

These issues informed successive interface and navigation refinements.

The objective was to make the three modules feel like chapters of the same experience rather than separate websites.

---

## 8. Technical Architecture and System Integration

### 8.1 Earlier Architecture

The earlier project used Python and Streamlit as its application shell.

Individual modules were organised within the `modules/` directory:

- `living.py`
- `weather.py`
- `secret.py`
- `experience.py`

This modular structure supported early experimentation and independent development.

However, embedded HTML components introduced additional complexity when managing viewport sizing, asset paths, navigation, and shared interaction states.

### 8.2 Final Static Web Architecture

The final integrated experience uses standalone HTML, CSS, and JavaScript pages.

The main entry point is `index.html`, with `book.html` providing chapter navigation.

The three worlds are organised into separate directories:

- `living-world/`
- `weather_world/`
- `secret_world/`

Shared JavaScript systems support narrative progression, discovery tracking, fairy behaviour, page transitions, and audiovisual feedback.

### 8.3 Shared Progress System

Browser LocalStorage is used to retain discovery progress between chapters.

The shared system records discoveries and determines whether all three worlds have been completed.

This allows players to leave a world and return to the storybook without losing their overall narrative progress.

A confirmed Start Over action allows players to reset their progress and experience the narrative again.

### 8.4 Deployment

The final architecture supports deployment through GitHub Pages.

This allows users and tutors to access the experience directly through a browser without installing Python or Streamlit.

For local development, the experience can be launched using:

`python3 -m http.server 8012`

The local browser address is:

http://127.0.0.1:8012/

---

## 9. Tutor Feedback and Design Responses

Tutor feedback played an important role in shaping the final experience.

### 9.1 Demonstrating Playable Interactions

During the earlier development stage, feedback highlighted the need to demonstrate functioning interactions rather than relying on placeholder modules.

The Weather World development therefore prioritised demonstrating:

- Drag-and-drop interaction.
- Element combinations.
- Rainbow creation.
- Blizzard reactions.
- Tornado behaviour.

The team subsequently integrated three playable worlds into the shared repository.

### 9.2 Improving Onboarding

Tutor feedback also encouraged clearer guidance for first-time users.

In response, illustrated guides and interaction instructions were incorporated into the individual worlds.

The intention was to help players understand the basic controls without removing the opportunity for independent discovery.

### 9.3 Establishing Player Motivation

Later feedback raised questions about:

- What the player should do.
- How the player should interact.
- Why the player should complete these actions.

This directly informed the development of the magical restoration narrative.

The final story provides a shared purpose for the individual discovery systems.

### 9.4 Documenting Iteration

The project maintained multiple development stages, commits, pull requests, and release records.

This approach demonstrates how the experience evolved through technical experimentation, feedback, integration, and refinement.

---

## 10. Final Audiovisual Polish

The December 4 refinement focused on improving the experience without unnecessarily expanding its scope.

### 10.1 Background Music

Original procedural background music was introduced across the homepage and three interactive worlds.

Each world received a different musical character:

- Homepage: gentle storybook melody.
- Living World: peaceful and light.
- Weather World: playful and rhythmic.
- Crystal World: slower and mysterious.

Music is generated using the Web Audio API rather than external licensed recordings.

### 10.2 Interactive Sound Effects

Weather reactions received synthesized sound feedback.

The rainbow sound was designed to trigger when the relevant elements enter proximity rather than continuously repeating while they remain together.

This helps prevent repetitive audio and reinforces successful interactions.

### 10.3 Discovery Feedback

The final experience introduced clearer feedback when users discover new combinations or complete chapters.

The storybook also communicates chapter progress, connecting individual interactions to the overall narrative goal.

### 10.4 Replayability

A Start Over confirmation was introduced to reduce accidental loss of progress.

This allows the experience to be replayed while protecting existing discoveries from unintended resets.

---

## 11. Technical Challenges and Design Decisions

| Challenge | Design or Technical Response |
| --- | --- |
| Accidental weather combinations | Refined proximity and release-based interaction rules |
| Inconsistent visual asset sizes | Adjusted sprite scale and visual proportions |
| Incorrect weather layering | Refined rendering order |
| Blizzard interaction restrictions | Revised interaction state management |
| Streamlit asset-loading difficulties | Introduced Base64 embedding during early development |
| Inconsistent viewport presentation | Refined fullscreen layouts |
| Page-transition delays and flashes | Adjusted transition implementation |
| Disconnected individual worlds | Introduced shared storybook navigation |
| Unclear player motivation | Developed the magical restoration narrative |
| Premature Origami Heart appearance | Delayed the heart reveal until successful fusion |
| Disruptive camera effects | Removed screen shaking and zooming |
| Browser audio autoplay restrictions | Enabled audio through user interaction |

Not every design decision involved adding complexity.

In several cases, simplifying an interaction or removing an unnecessary visual effect produced a more coherent experience.

---

## 12. Testing and Quality Assurance

### 12.1 Iterative Development Testing

Testing was conducted throughout development to identify interaction, visual, and integration problems.

Development observations included:

| Observation | Response |
| --- | --- |
| Weather combinations could trigger unintentionally | Adjusted combination logic |
| Snowflakes and droplets appeared oversized | Refined asset scaling |
| Blizzard behaviour restricted further interactions | Revised the interaction system |
| Storybook transitions could feel delayed | Refined navigation and animation |
| Crystal World visuals differed from other chapters | Introduced consistent paper-cut assets |
| The final heart was visible too early | Hid the heart until successful fusion |
| Individual worlds lacked a shared narrative purpose | Introduced magical restoration |

These observations informed successive development iterations.

### 12.2 Final Local Testing

The integrated version was tested locally in a desktop browser.

The December 4 refinement was also tested after applying the final patch containing the revised Origami Heart behaviour and world background music.

JavaScript syntax checks were performed on the modified scripts.

The final local version was accepted for integration following developer testing.

### 12.3 Online Deployment Testing

On December 4, the final narrative and audiovisual changes were merged into the main branch through Pull Request #15.

GitHub Pages successfully completed its deployment workflow.

Guo Zijun subsequently opened and tested the online experience and reported no major issues during the initial check.

This represents an online smoke test rather than comprehensive compatibility testing.

### 12.4 External User Testing

Developer testing and external user testing are treated as separate forms of evaluation.

External participant observations should document:

- Whether first-time users understand the narrative.
- Whether the guides communicate the controls effectively.
- Whether users can discover combinations independently.
- Whether navigation between worlds is understandable.
- Whether the final restoration provides a satisfying conclusion.

Confirmed participant observations and resulting changes should be recorded separately.

No participant numbers or external feedback are claimed here without supporting evidence.

### 12.5 Known Limitations

The current version has several limitations:

- Audio playback depends on browser autoplay policies.
- Page transitions may vary between browsers.
- Living World contains large embedded visual assets.
- External p5.js dependencies require internet access.
- Mobile and touchscreen interactions have not been comprehensively validated.
- Full keyboard accessibility remains an area for future development.
- Formal performance benchmarks have not been conducted across multiple devices.

---

## 13. Version History and Deployment

The project evolved through multiple internal development iterations before being published online.

| Development Stage | Main Outcome |
| --- | --- |
| Initial Concept | The Perfect Garden |
| Early Prototype | Draggable Weather World |
| Weather Iterations | Combination mechanics and animated weather |
| Concept Expansion | Three interconnected paper worlds |
| Parallel Development | Individual module implementation |
| Integrated V8 | Three playable worlds and shared navigation |
| Narrative Refinement | Storybook progression and magical restoration |
| Final Audiovisual Polish | Music, sound effects, asset refinement and discovery feedback |

### 13.1 Public Release v0.1.0

The first public release established the initial integrated playable experience.

It provided a foundation for subsequent narrative and audiovisual improvements.

### 13.2 Final Integration — December 4

Pull Request #15 integrated two major development commits:

- `0f18791` — Add narrative progression and magical world restoration.
- `6dfdb8f` — Polish final experience with world music, papercraft assets and discovery feedback.

The changes were merged into the main branch through merge commit `753cfdf`.

The updated experience was successfully deployed through GitHub Pages.

### 13.3 Final Documentation

Commit `cfc7a6d` updated the README with:

- Final project overview.
- Screenshots of all three worlds.
- Restored homepage screenshot.
- Updated launch instructions.
- Team responsibilities.
- Final integration contributions.
- Technical architecture and known limitations.

These records provide evidence of the project's development and final presentation.

---

## 14. AI-Assisted Development

AI tools were used to support selected stages of the project.

### 14.1 Areas of AI Assistance

AI assistance included:

- Early concept exploration.
- Visual asset generation and refinement.
- JavaScript coding assistance.
- Debugging and technical troubleshooting.
- Procedural audio implementation.
- Interface refinement.
- Documentation organisation.

### 14.2 Human Design Decisions

AI-generated outputs were not treated as automatically complete or suitable.

The team remained responsible for:

- Establishing the creative direction.
- Selecting and evaluating visual outputs.
- Defining interaction rules.
- Identifying design and technical problems.
- Testing the experience.
- Refining unsuitable results.
- Integrating individual contributions.

For example, several weather assets required repeated scale adjustments, and the Crystal World heart interaction required additional refinement following local testing.

### 14.3 Critical Evaluation of AI Assistance

AI accelerated prototyping and supported technical problem-solving, but generated outputs still required evaluation within the context of the complete experience.

Code that functioned independently did not necessarily integrate correctly with other modules.

Similarly, visually attractive assets were not always appropriate in terms of scale, interaction readability, or stylistic consistency.

The development process therefore combined AI assistance with iterative human judgement and testing.

---

## 15. Critical Reflection

### 15.1 From Technical Prototype to Interactive Experience

One of the most significant developments was the transition from individual technical experiments to a coherent interactive experience.

The early Weather World prototype demonstrated environmental combinations, while the later Paper Universe introduced a broader relationship between interaction, storytelling, and visual design.

The final narrative gives meaning to discoveries that might otherwise function as isolated technical demonstrations.

### 15.2 Balancing Freedom and Guidance

The project initially emphasised free experimentation.

However, development and tutor feedback demonstrated that complete freedom without sufficient guidance could make the experience difficult to understand.

The final design balances illustrated instructions, discovery counters, and narrative objectives with open-ended interaction.

### 15.3 Collaborative Development

Working with independently developed modules introduced challenges in visual consistency, navigation, technical architecture, and interaction design.

The project demonstrated that successful collaboration requires more than combining individual contributions.

Integration also involves reviewing the relationships between modules, establishing shared conventions, and refining the overall experience.

### 15.4 Scope Management

As the project developed, numerous additional features were considered.

However, maintaining a stable and complete experience became more important than continuously expanding functionality.

The final development stage therefore prioritised:

- Fixing interaction problems.
- Improving narrative clarity.
- Strengthening visual consistency.
- Refining audiovisual feedback.
- Completing deployment and documentation.

### 15.5 Future Development

Potential future improvements include:

- More structured external user testing.
- Improved mobile and touchscreen support.
- Keyboard accessibility.
- Adaptive layouts for different display ratios.
- Optimisation of large embedded assets.
- More advanced procedural audio.
- Additional environmental discoveries.
- Expanded interactions between the three worlds.

These improvements could extend the experience without changing its central design philosophy.

---

## 16. Conclusion

Paper Universe evolved from a small environmental interaction prototype into a multi-world interactive digital storybook.

Through iterative development, team collaboration, tutor feedback, and creative coding, the project combines handcrafted visual aesthetics with procedural animation, environmental interaction, audio feedback, and narrative progression.

The final experience demonstrates how simple interactions can become meaningful when they are connected through a consistent visual language and a shared narrative purpose.

Rather than asking players to compete or achieve the highest score, Paper Universe invites them to explore, experiment, nurture, and restore a little magical world.

---

## Project Links

- [Play Paper Universe](https://sd5913.github.io/paper-universe/)
- [GitHub Repository](https://github.com/sd5913/paper-universe)
- [README](./README.md)
- [Technical Agreement](./TECHNICAL_AGREEMENT.md)
- [GitHub Issues](https://github.com/sd5913/paper-universe/issues)
- [Pull Requests](https://github.com/sd5913/paper-universe/pulls?q=is%3Apr)
- [Release History](https://github.com/sd5913/paper-universe/releases)

---

*Made of paper, imagination & little wonders.*
