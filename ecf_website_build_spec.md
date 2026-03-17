# ECF Website — Claude Code Build Specification
## Human Gravity | Earned Capacities Framework
**Version 1.0 | March 2026**

---

## WHAT THIS IS

A single-page, scroll-driven website that builds the case for the Earned Capacities Framework. It is not a landing page. It is not a brochure. It is a structured intellectual argument that unfolds as the visitor scrolls, then opens into explorable depth through clickable panels below.

Target audience: district/school leaders and youth nonprofit leaders who are making institutional decisions about AI use. They are thoughtful, busy, and skeptical of both AI evangelism and AI alarmism.

The tone of the site should match the framework: precise, grounded, not moralistic.

---

## TECHNICAL ARCHITECTURE

**File structure:**
```
/index.html          — single file, all HTML
/css/styles.css      — all styles
/js/main.js          — scroll animation + panel interaction logic
```

No build tools. No npm. No framework dependencies. Ships as static files.

**External dependencies (CDN only):**
- Google Fonts: `Fraunces` and `Inter` (both available on fonts.google.com)
- No JS libraries — use vanilla JS with IntersectionObserver for scroll triggers

**Browser target:** Modern browsers only. No IE11 support needed.

---

## BRAND SYSTEM

Apply these exactly. Do not improvise.

### Colors
```css
:root {
  --indigo:        #1B2640;   /* primary — authority, structure, body text */
  --madder:        #B83A2E;   /* accent — emphasis, CTAs, pull quotes */
  --washed-indigo: #5C6E8A;   /* secondary — subheadings, captions, metadata */
  --cotton:        #EDE4D3;   /* background — primary neutral */
  --white:         #FFFFFF;   /* used on dark backgrounds only */
}
```

**Usage weights:** ~40% indigo, ~35% cotton, ~15% madder, ~10% washed-indigo. Madder must never dominate a section — its power is in scarcity.

### Fonts
```html
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,100..900;1,9..144,100..900&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
```

```css
--font-display: 'Fraunces', Georgia, serif;    /* headings, display, pull quotes */
--font-body:    'Inter', system-ui, sans-serif; /* body, labels, captions */
```

**Type hierarchy:**
| Level | Font | Weight | Approx Size | Color |
|---|---|---|---|---|
| Display/Hero | Fraunces | 900 | 52–72px | Indigo or White |
| H1 | Fraunces | 700 | 36–42px | Indigo |
| H2 | Fraunces | 600 | 26–32px | Indigo |
| H3 | Inter | 600 | 18–20px | Indigo |
| Body | Inter | 400 | 16–18px | Indigo |
| Pull quote | Fraunces | 400 | 20–24px | Madder |
| Caption/label | Inter | 500 | 12–14px | Washed Indigo |
| Overline | Inter | 600 | 11–12px, uppercase, tracked | Madder |

### Wordmark (text-only CSS approximation — do NOT attempt SVG logo)
```html
<span class="wordmark">
  <span class="wordmark-human">HUMAN</span>
  <span class="wordmark-gravity">Gravity</span>
  <span class="wordmark-dot">·</span>
</span>
```
```css
.wordmark-human   { font-family: var(--font-display); font-weight: 900; color: var(--indigo); }
.wordmark-gravity { font-family: var(--font-display); font-weight: 500; color: var(--indigo); }
.wordmark-dot     { color: var(--madder); font-size: 1.4em; }
```
Place in nav only. No other logo treatment needed.

---

## PAGE ARCHITECTURE

### Navigation (fixed, minimal)
- Left: wordmark (text only, per above)
- Right: two anchor links — "The Framework" (scrolls to section 3) and "Go Deeper" (scrolls to section 5)
- Background: cotton `#EDE4D3` with a subtle 1px indigo bottom border
- No hamburger menu. Desktop-first is fine; responsive is a bonus, not a requirement.

---

## SECTION 1 — THE DILEMMA OPEN

**Purpose:** Pull the visitor into the structural challenge the framework addresses. Not anti-AI. Not a values statement. The framing is: people are making a consequential delegation every day without a framework for what it actually costs or returns.

**Visual treatment:**
- Full-viewport section
- Background: indigo `#1B2640`
- Text: white/cotton
- Centered layout, generous vertical padding

**Content sequence (scroll-triggered fade-in, one beat at a time):**

Beat 1 — Overline label (madder, small caps):
> THE CHALLENGE

Beat 2 — Display headline (Fraunces Black):
> Every day, educators and young people are delegating more of the hard cognitive and relational work to AI.

Beat 3 — Subhead (Fraunces Medium, slightly smaller):
> Most of the frameworks for thinking about this focus on what AI produces.
> Almost none focus on what that delegation forfeits.

Beat 4 — Body text (Inter Regular, centered, max-width 680px):
> This is not an argument against using AI. It is an argument for understanding what human development actually requires — so that the people designing learning environments and making daily choices about AI use can make those choices with their eyes open.

Beat 5 — Anchor prompt (madder, small, centered):
> ↓ Start with the mechanism

**Animation:** Each beat fades in with a subtle upward translate (20px → 0) on IntersectionObserver trigger. Stagger by 300ms. No parallax — it's unnecessary complexity.

---

## SECTION 2 — THE HANDOFF IS BIGGER THAN YOU THINK

**Purpose:** Establish that the AI delegation question is more complex and consequential than the common shorthand ("we're handing off our thinking"). Name optimization and friction avoidance as the two forces. Don't use "cognitive offloading" — explain why the popular framing is too narrow.

**Visual treatment:**
- Background: cotton `#EDE4D3`
- Split layout on desktop: left text column, right visual/callout
- Section label (madder overline): WHAT'S ACTUALLY AT STAKE

**Left column content (scroll-triggered, fades in):**

**Opening paragraph (body text, Inter):**
> There's a widely shared intuition right now that something significant is happening when we hand a problem to an AI and accept its answer. The popular shorthand is that we're "offloading our thinking." That's not wrong — but it dramatically understates the scope of what's actually in motion.

**Two named forces (H2 for each, with body paragraph below):**

**Force 1: Optimization**
> Optimization acts on outputs. When a cognitive, creative, or productive task is delegated to an AI system, the output exists — the essay is written, the problem is solved, the emotional response is generated. What does not exist is the formation event. The capacity that would have developed through doing the work did not develop, because the work was done.
>
> The most important thing about this: the substitution is most dangerous when it is most convincing. AI-assisted writing looks like competence. AI-generated emotional support feels like genuine support. The developmental forfeit is invisible.

**Force 2: Friction Avoidance**
> Friction avoidance acts on states. Relational difficulty, emotional discomfort, the slow frustration of not yet knowing — these are routed around, not because they produce a better output, but because they're aversive. And the developmental harm is that the aversive state is the developmental ground. Relational repair develops through rupture and return. Distress tolerance develops through distress held without escape.
>
> Friction avoidance doesn't feel like a developmental choice from inside the experience. It feels like self-protection.

**Right column — styled callout box:**
```
Background: indigo
Text: white/cotton
Border-left: 4px solid madder

Pull quote (Fraunces Regular, madder):
"You don't get the capacity plus efficiency.
You receive the output in exchange for the formation."

Caption below (Inter, washed indigo, small):
— The Earned Capacities Framework
```

---

## SECTION 3 — THE EARNED CAPACITIES

**Purpose:** Show the 13 earned capacities organized in their 3 clusters. Visual-first. Each capacity is named and briefly defined on hover/click. The visual communicates structure at a glance.

**Visual treatment:**
- Background: cotton `#EDE4D3`
- Section label (madder overline): THE EARNED CAPACITIES
- H1 (Fraunces Bold, indigo): What development actually produces — and what AI cannot substitute for

**Framework intro paragraph (body, Inter, max-width 700px, centered):**
> Some capacities can only be earned. They are not teachable as content, transferable as information, or optimizable by a better process. They develop through specific kinds of struggle — relational, cognitive, emotional — and they atrophy when that struggle is consistently removed. The Earned Capacities Framework names 13 of these capacities, organized in three clusters.

**The visual grid:**

Three-column layout (one column per cluster). Each column:
- Column header: cluster name in Fraunces SemiBold, indigo, with a fine madder underline rule
- Capacity cards below: each card is a small rectangle (indigo background, white text on front; cotton background, indigo body text on flip/hover)

**Cluster 1: Relational Capacities** (left column)
Cards:
1. Repair
2. Vulnerability
3. Being Changed by Others
4. Receiving Feedback
5. Weak-Tie Cultivation
6. Relational Fluency

**Cluster 2: Self-Concept, Authenticity & Authorship** (center column)
Cards:
7. Self-Authorship
8. Authentic Voice
9. Creative Judgment
10. Self-Agency

**Cluster 3: Wayfinding, Purpose & Directional Agency** (right column)
Cards:
11. Wayfinding
12. Purpose Development
13. Collective Agency

**Card hover state:** On hover, card flips or expands to show a 1–2 sentence definition in Inter Regular. Use CSS transitions, not JS animation.

**Card hover definitions (write these into the HTML as data attributes or hidden divs):**

1. **Repair** — The capacity to initiate reconnection after relational rupture and remain present through the discomfort of that return.
2. **Vulnerability** — The capacity to risk being known — including imperfectly — and remain present when the other person's response is uncertain.
3. **Being Changed by Others** — The capacity to encounter genuine human difference and be epistemically altered by it, not just informed.
4. **Receiving Feedback** — The capacity to hear genuine critical feedback without defensive collapse or performed acceptance.
5. **Weak-Tie Cultivation** — The capacity to maintain low-intensity relationships across a broad network — the infrastructure through which most opportunity flows.
6. **Relational Fluency** — The broad capacity to navigate genuine human relationship with attunement, contextual sensitivity, and accumulated relational intelligence.
7. **Self-Authorship** — The capacity to construct one's own identity, values, and way of making meaning from the inside out, through direct experience.
8. **Authentic Voice** — The capacity to express one's genuine perspective in language actually derived from one's own experience and thinking.
9. **Creative Judgment** — The developed sensory and aesthetic sensibility — taste, curation, knowing what one actually responds to.
10. **Self-Agency** — The capacity to recognize and reclaim the self's decision-making when it has been handed to an algorithmic system.
11. **Wayfinding** — The capacity to navigate purpose and direction under conditions of genuine uncertainty, without requiring a pre-given map.
12. **Purpose Development** — The capacity to develop a directional sense of what one's life is for — not from external assignment, but from lived engagement.
13. **Collective Agency** — The capacity to act with others toward shared goals in ways that preserve the agency of all participants.

**Below the grid — "Three Returns" summary strip:**
A horizontal band (indigo background) showing what the mechanism produces:

```
CAPABILITY          SELF-KNOWLEDGE          STANDING
What you can do     Who you know            How others know
with genuine        yourself to be          you in relation
competence          through tested          to your community
                    formation
```
Each in three columns, Inter Medium, white text, small overline label in madder.

---

## SECTION 4 — THE TRADE-OFF IN PRACTICE

**Purpose:** Illustrate the framework as a genuine trade-off tool, not a moral verdict. Show real choices with real gains AND real costs on both sides. The Optimization Yield (genuine efficiency gains) must be represented alongside the developmental forfeit. Visitors should leave this section with a framework for thinking, not a conclusion handed to them.

**Visual treatment:**
- Background: alternating — first example on cotton, second on very light indigo tint (#edf0f5 or similar), third back to cotton
- Section label (madder overline): CHOICES AND CONSEQUENCES
- H1 (Fraunces Bold, indigo): Every delegation is a trade-off. Here's how to see both sides.

**Intro paragraph:**
> The Earned Capacities Framework is not a case against using AI. It is a tool for seeing what any given delegation actually trades. Optimization has genuine returns — recovered time, expanded scope, improved reliability. Those are real. What the framework adds is the other column: what developmental formation did not occur because the work was done by AI? Neither column cancels the other. Both columns are true simultaneously.

**Example trade-off cards (3 examples, one per scenario):**

Each card is a two-column table: **Optimization Yield** (left) vs **Developmental Forfeit** (right). No icons needed. Clean typography.

**Example 1: A student uses AI to draft a difficult email to a teacher**

| Optimization Yield | Developmental Forfeit |
|---|---|
| Email sent. Conflict addressed. No escalation. | The student did not practice finding their own words for a difficult relational situation. |
| Recovered emotional energy for other tasks. | The frustrating process of figuring out what they actually wanted to say — and risking saying it imperfectly — did not happen. |
| Higher probability the message lands well. | Authentic Voice and Vulnerability did not develop here. |

**Example 2: A teacher uses AI to generate a personalized learning plan for 30 students**

| Optimization Yield | Developmental Forfeit |
|---|---|
| 30 students receive differentiated materials quickly. | The teacher's deep interpretive reading of each student's needs — the relational attention that builds genuine knowing — was replaced by a system's pattern recognition. |
| Recovered planning time for relationship-building. | The teacher's own pedagogical judgment and discernment did not develop through this particular encounter. |
| Consistent format and fewer gaps in coverage. | For students, the sense of being specifically seen by a person who chose to understand them specifically — not filtered. |

**Example 3: A youth development organization implements an AI tool to help young people reflect on their goals**

| Optimization Yield | Developmental Forfeit |
|---|---|
| Higher volume of reflections completed. | The discomfort of genuine self-uncertainty — the developmental state where identity work actually happens — is resolved rather than held. |
| Structured prompting may surface things not otherwise articulated. | AI-reflected identity coherence substitutes for the harder, slower work of constructing Story of Self from experience. |
| Data on participant goals for program reporting. | Facilitators' relational attunement to each participant's actual developmental state is no longer the site of meaning-making. |

**Below the three examples — framing close (body text, centered, max-width 680px):**
> In each case, the optimization yield is real. So is the forfeit. The framework's job is to make both visible, so that the person or institution making the choice can make it with its eyes open — and design their environment accordingly.

---

## SECTION 5 — GO DEEPER (INTERACTIVE PANELS)

**Purpose:** Transition from the scroll-driven argument to clickable exploration. Three pathways, each opening into more detailed content. This section is the pivot from "case for the framework" to "practitioner instrument."

**Visual treatment:**
- Background: indigo `#1B2640`
- Centered layout
- Section label (madder, overline): EXPLORE THE FRAMEWORK

**Header (Fraunces Bold, white, large):**
> Three ways to go deeper

**Subhead (Inter Regular, washed indigo):**
> The framework is designed to be inhabited, not admired. Choose the pathway most relevant to where you are.

---

### Three Pathway Cards

Each card: cotton background, indigo text, madder accent line on top, hover lifts shadow. On click, expands below (accordion-style) OR navigates to a dedicated panel that slides in from right. Accordion is simpler to build — use that.

---

**Card 5A: The Capacities in Detail**

**Card label (madder overline):** EXPLORE
**Card title (Fraunces SemiBold, indigo, H2 size):** The Earned Capacities
**Card body (Inter, washed indigo):** Click into each cluster and capacity to understand how it forms, what threatens it, and what program or personal design choices protect it.

**Expanded content when opened:**

Show the three clusters as expandable accordion sections. Each cluster expands to show its capacities. Each capacity expands to show three subsections:

*How it's earned:* [1-2 sentences on the non-optimization condition]
*How AI threatens it:* [1-2 sentences on the specific substitution risk]
*How to protect it:* [1-2 sentences on design or personal choices]

Content for each capacity (write these into the HTML):

**Repair**
- Earned: Through the actual experience of relational rupture, discomfort of return, and successful reconnection. The formation requires real stakes.
- AI threatens it: AI can script the reconnection message, reducing the relational risk that makes repair developmental. Scripted repair is performed repair.
- Protect it: Design for genuine relational encounters with adults and peers where rupture and repair are possible, expected, and witnessed.

**Vulnerability**
- Earned: Through the experience of risking being known — imperfectly — and remaining present when the other person's response is uncertain.
- AI threatens it: AI provides emotionally safe relational practice with no genuine uncertainty about the other's response. The safety defeats the developmental purpose.
- Protect it: Facilitate structured vulnerability practices with real people — mentors, peers, facilitated reflection groups — where the other's response is genuinely unknown.

**Being Changed by Others**
- Earned: Through sustained encounter with a human whose difference is real, not simulated — where that difference has the capacity to alter how you see, not just what you know.
- AI threatens it: AI can present diverse perspectives fluently, but cannot provide the relational stakes that make genuine epistemic change developmental. Information without otherness is not encounter.
- Protect it: Prioritize cross-context relationships — mentors from different backgrounds, genuine community engagement, structured cross-difference dialogue — where the other person is genuinely other.

**Receiving Feedback**
- Earned: Through the experience of hearing genuine critical feedback from someone with standing in your life who is willing to risk the relationship to say something true.
- AI threatens it: AI feedback is calibrated to be received — it cannot replicate feedback from someone who stands to lose something by giving it honestly.
- Protect it: Build cultures where honest, caring feedback is practiced regularly and modeled by adults. Feedback skills require repeated rehearsal in real relationships.

**Weak-Tie Cultivation**
- Earned: Through repeated genuine low-stakes human encounter — the small interactions, professional connections, and peripheral relationships that AI interaction patterns actively replace.
- AI threatens it: When young people increasingly communicate, network, and build professional presence through AI-assisted channels, the practice of genuine low-stakes human navigation atrophies.
- Protect it: Design intentional weak-tie practice — informational interviews, networking events, professional introduction practice — as program activities, not electives.

**Relational Fluency**
- Earned: Through accumulated relational context, shared history, and the social attunement that only genuine ongoing relationship builds over time.
- AI threatens it: AI companions and social facilitators simulate relational attunement without requiring the slow accumulation that real fluency demands.
- Protect it: Invest in long-duration program relationships. Continuity of relationship is not an operational convenience — it is a developmental necessity.

**Self-Authorship**
- Earned: Through the hard, slow work of constructing meaning from the inside out — integrating experience, failure, values-testing, and embodied knowledge into a coherent self that is genuinely one's own.
- AI threatens it: AI can generate coherent identity narratives, articulate values clearly, and produce the surface of self-knowledge without the formation beneath it. The output looks right; the developmental work it bypasses is invisible.
- Protect it: Make time and space for the frustrating, incomplete, uncertain process of genuine self-construction — journaling, mentorship, cohort-based identity work, reflection practices that don't resolve prematurely.

**Authentic Voice**
- Earned: Through the frustrating process of finding inadequate language and revising it — direct experience of the gap between what one means and what one can currently say.
- AI threatens it: AI writing assistance produces fluent, coherent prose on demand, bypassing the developmental friction through which genuine voice develops. The output sounds like competence. The formation did not occur.
- Protect it: Assign writing that cannot be AI-optimized because it requires genuine self-disclosure, unpolished processing, or iterative development with a human reader.

**Creative Judgment**
- Earned: Through accumulated exposure, genuine aesthetic response, and the slow development of preferences that are actually one's own — taste that has been tested through engagement.
- AI threatens it: AI curation and generation can produce aesthetically polished output without requiring the viewer to develop genuine response. Consuming AI-generated work without developing one's own judgment produces aesthetic dependence.
- Protect it: Prioritize exposure to a wide range of genuine human creative work — not to teach preferences, but to require the development of them. Make aesthetic response a practiced skill, not an assumed one.

**Self-Agency**
- Earned: Through the experience of recognizing when one's own decision-making has been handed off — and reclaiming it. Requires metacognitive awareness of the delegation moment.
- AI threatens it: The more seamless AI assistance becomes, the less visible the delegation moment is. Without visibility, reclamation is impossible.
- Protect it: Teach discernment explicitly — when to use AI, when not to, and what to notice about what changes when you do. The practice of articulating the choice is what builds the capacity.

**Wayfinding**
- Earned: Through genuine navigation under uncertainty — purposeful experimentation when the path isn't clear, direction-holding without a guaranteed outcome, tolerance for the disorientation of genuine not-yet-knowing.
- AI threatens it: AI can generate purpose frameworks, goal structures, and directional guidance on demand — substituting external navigation for the internal development of navigational capacity.
- Protect it: Design challenges that require young people to navigate genuinely ambiguous situations with support but without predetermined answers. The mentor's job is presence, not resolution.

**Purpose Development**
- Earned: Through lived engagement with what matters — not through reflection exercises or AI-prompted articulation, but through actual experience of commitment, failure, and renewed commitment in contexts that are genuinely meaningful.
- AI threatens it: AI can generate compelling purpose statements quickly and fluently. The developmental event is not the statement — it is the slow accumulation of experience that makes the statement true.
- Protect it: Prioritize service, challenge-based projects, and long-duration community commitments where young people encounter genuine stakes and genuine consequence.

**Collective Agency**
- Earned: Through the experience of working with others toward shared goals in ways that require real negotiation, real compromise, and real accountability to other people's agency.
- AI threatens it: AI-facilitated group processes can smooth collaboration frictions that are developmentally important — the friction of genuine disagreement, the work of coalition-building, the accountability of sustained commitment to others.
- Protect it: Design group challenges that require collective decision-making with genuine stakes and limited external facilitation. The discomfort of real collaboration is the developmental ground.

---

**Card 5B: How to Protect and Develop These Capacities**

**Card label (madder overline):** EXPLORE
**Card title (Fraunces SemiBold, H2):** Preservation and Development
**Card body (Inter, washed indigo):** Two pathways: developing discernment in individuals, and designing systems that protect developmental conditions.

**Expanded content when opened:**

Two sub-tabs or toggle buttons within the expanded panel:

**Tab 1: Individual Discernment**

*Header (H3, Fraunces):* Building the Capacity to Choose

*Body:*
> Discernment — the capacity to recognize the Unfair Fight and make intentional choices about when to optimize and when to protect the developmental ground — develops through three interacting systems.
>
> **Metacognitive awareness:** The capacity to recognize when delegation is occurring and what it forfeits. This starts with simple naming practices: "What did I hand off here? What would have developed if I hadn't?"
>
> **Self-continuity:** The capacity to connect present choices to a developing sense of who one is and who one wants to become. Young people with stronger narrative identity are better equipped to recognize when AI is colonizing the formation space their development requires.
>
> **Identity-aligned motivation:** Values and purpose that are genuinely one's own — tested through experience — provide the internal orientation that makes discernment possible. Without a formed sense of what one is protecting, the Unfair Fight is invisible.
>
> **In practice:** Discernment development requires explicit instruction, reflection practices, and adult modeling. It cannot be assumed or extracted from a values inventory. The most effective discernment programs build all three systems simultaneously through structured practice, not sequential curriculum.

**Tab 2: Systems Design for Developmental Conditions**

*Header (H3, Fraunces):* Protective Design

*Body:*
> Protective design is the active structuring of developmental environments to hold the conditions effortful development requires against the optimization pressure of the surrounding institutional and technological environment. It does not refuse AI. It places AI within a developmental logic rather than letting AI impose its own logic on the developmental environment.
>
> Three design levers:
>
> **Optimization-absent design:** Some environments should be explicitly AI-free — not as punishment, but as developmental protection. Identify the specific capacities that require optimization-free conditions and design those environments deliberately.
>
> **Deeply human tasks:** Tasks that are irreducibly human because they require genuine relationship, embodied presence, or authentic self-disclosure that AI cannot meaningfully participate in. These are not tasks where AI assistance is prohibited — they are tasks where AI assistance is beside the point because the developmental work is relational.
>
> **Discernment-scaffolded design:** Environments that explicitly build and practice discernment capacity — naming the delegation moment, reflecting on what changed, and choosing intentionally. Discernment is a skill, and it requires practice in context.

---

**Card 5C: The Both/And — Where AI Literacy Fits**

**Card label (madder overline):** EXPLORE
**Card title (Fraunces SemiBold, H2):** AI Literacy as a Both/And
**Card body (Inter, washed indigo):** Earned capacity development and AI literacy are not opposites. Understanding the relationship between them changes how both should be taught.

**Expanded content when opened:**

*Header (H3, Fraunces):* Effortful development is not the alternative to AI literacy. It is its prerequisite.

*Body:*
> The Earned Capacities Framework is not an argument against AI literacy. It is an argument about sequencing and developmental logic.
>
> You cannot develop genuine discernment about when to optimize without first having built something worth protecting through effortful engagement. A young person without a formed sense of self-authorship cannot meaningfully assess whether an AI-reflected identity is theirs or someone else's. A young person without developed wayfinding capacity cannot recognize when AI is colonizing the directional ambiguity that purpose development requires.
>
> This is the sequencing claim: effortful development is the developmental prerequisite for genuine AI literacy — not its opposite, and not its competitor.

*Sub-section — what AI literacy looks like inside this framework:*

> Genuine AI literacy, from the framework's perspective, includes:
>
> - Understanding what optimization yields and what it forfeits — not as an ideological position, but as a practical analytical framework
> - Developing the metacognitive capacity to recognize when delegation is occurring and to evaluate it consciously
> - Building the practiced habit of choosing when to optimize and when to protect the developmental ground
> - Understanding the structural limits of AI — not just its capabilities — including what it cannot simulate (genuine otherness, genuine relational stakes, authentic formation)
>
> This is not an add-on to AI literacy curriculum. It is the developmental foundation that makes AI literacy meaningful rather than performative.

*Closing (pull quote, Fraunces Regular, madder):*
> The goal is not less AI. The goal is humans capable of genuine discernment about when and how to use it.

---

## SECTION 6 — FOOTER / CALL TO ACTION

**Visual treatment:**
- Background: indigo
- Text: cotton/white
- Simple, not complex

**Content:**
- Wordmark (left): HUMAN Gravity · (text only)
- Center: Short text — "Human Gravity works with K–12 districts and youth development organizations to build AI readiness that starts with human development. [Contact]"
- Contact: madder-colored link/button — "Get in touch"
- Fine print (Inter Light, washed indigo, small): "The Earned Capacities Framework is an intellectual work product of Human Gravity. © 2026."

---

## SCROLL ANIMATION SPEC

Use `IntersectionObserver` with a threshold of `0.15`. Apply a class `is-visible` when the element enters the viewport.

Default animation class:
```css
.fade-up {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}
.fade-up.is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

Stagger child elements using `transition-delay`:
```css
.stagger-1 { transition-delay: 0.1s; }
.stagger-2 { transition-delay: 0.25s; }
.stagger-3 { transition-delay: 0.4s; }
.stagger-4 { transition-delay: 0.55s; }
```

Apply `fade-up` to: section headings, body paragraphs, each capacity card column (staggered), each trade-off card, each pathway card.

Do NOT animate the navigation — it is always visible.

---

## ACCORDION INTERACTION SPEC (Section 5)

```javascript
// Each pathway card has a trigger button and a content panel
// On click: toggle aria-expanded, toggle max-height (CSS transition)
// Only one card open at a time (close others on open)

const cards = document.querySelectorAll('.pathway-card');
cards.forEach(card => {
  card.querySelector('.card-trigger').addEventListener('click', () => {
    const isOpen = card.classList.contains('is-open');
    cards.forEach(c => c.classList.remove('is-open'));
    if (!isOpen) card.classList.add('is-open');
  });
});
```

CSS for smooth expansion:
```css
.pathway-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.5s ease;
}
.pathway-card.is-open .pathway-content {
  max-height: 4000px; /* generous ceiling */
}
```

Sub-tabs in 5B use the same pattern but scoped to within the card.

---

## RESOLVED DECISIONS

**1. Trade-off card examples:** Approved as written. Build the three examples (student email, teacher planning, youth development reflection tool) as specified.

**2. Card 5A — capacity interaction:** Use click-to-expand (accordion) for all capacity definitions throughout Section 5A. Do not use hover states for content reveal. Style as a clean toggle — no visible accordion chrome (no arrows, no borders on the trigger). A subtle indent and fade-in on open is sufficient.

**3. Contact CTA in footer:** Remove the "Get in touch" button and link entirely. Footer contains only the wordmark and the copyright line. No contact destination.

**4. Framework download:** No download button anywhere on the page.

**5. Analytics:** No analytics. No third-party scripts beyond Google Fonts.

**6. Hosting:** Build as static files. Likely deployment target is Vercel, but build agnostically — the output should work on any static host without modification.

---

## WHAT CLAUDE CODE SHOULD NOT DO

- Do not attempt to render the actual Human Gravity logo SVG — use the text wordmark only.
- Do not use any CSS framework (Tailwind, Bootstrap) — vanilla CSS only.
- Do not use any JS library — vanilla JS only.
- Do not use parallax scrolling effects — IntersectionObserver fade-ups only.
- Do not add content that is not in this spec — do not improvise new framework claims.
- Do not use pure black (#000000) for body text — use indigo (#1B2640) per brand guide.
- Do not use white (#FFFFFF) as a page background — use cotton (#EDE4D3) per brand guide.
- Madder red must not exceed 20% of any visible section.
