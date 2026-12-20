# Topic and paper note agent instructions

This file is the operating guide for any agent adding or editing content under `docs/topics/`.
Read it before creating or changing a page. The canonical worked example is
[Attention Is All You Need](llm-fundamentals/attention-is-all-you-need.md); match its depth,
tone, and honesty for deep-dive notes.

## 1. Purpose, scope, and folder routing

The `Topics` section is a reference library for applied AI and machine learning engineering. A
topic hub collects a curated path of **videos, courses, papers, documentation, and site notes**,
then links to longer original deep dives and lists the questions a reader should be able to
answer.

Content is grouped by **topic**, not by source type, year, venue, or popularity. Every page lives
in exactly one topic folder:

| Folder | Topic | Use for | Core question |
| --- | --- | --- | --- |
| `math-foundations/` | Math Foundations | Linear algebra, calculus, probability, statistics, optimization math | What mathematical ideas explain how a model learns? |
| `llm-fundamentals/` | LLM Fundamentals | Transformer architecture, attention, tokenization, context, sampling | How does the mechanism work, and what does it cost? |
| `retrieval-agents/` | Retrieval & Agents | Embeddings, search, chunking, reranking, long context, tool use, planning, memory | How do you retrieve the right context and keep an agent contained? |
| `training-adaptation/` | Training & Adaptation | Pretraining, scaling, fine-tuning, LoRA, distillation, alignment | When do you prompt, use RAG, or fine-tune? |
| `inference-systems/` | Inference & Systems | Serving, KV cache, quantization, batching, latency, cost, observability | How do you estimate and reduce cost and latency safely? |
| `evaluation-safety/` | Evaluation & Safety | Metrics, LLM-as-judge, gold sets, regression gates, prompt injection, privacy, guardrails | How do you know a system works and limit its blast radius? |
| `modeling-classical-ml/` | Modeling & Classical ML | Classical supervised/unsupervised ML, metrics, leakage, ranking | When does a simpler model beat an LLM? |

Do not add new topics without an explicit request. If a page touches two topics, choose the topic
whose core question it mainly answers and cross-link the other topic hub. Do not duplicate pages.

- **Notes live here:** topic hubs, original explanations, paper deep dives, diagrams,
  visualizations, worked math, and curated resource links.
- **Runnable labs live in `monitus_code`:** notebooks, training scripts, and larger experiments
  belong in the code-notes repo and are linked from the page.
- **Source of truth:** for a paper, the official PDF/HTML and its published tables, figures, and
  equations. For courses and videos, the official course or video page. Secondary summaries may
  help orientation but must not be cited for exact numbers.

## 2. Audience and explanation rules

Write for an undergraduate Data Science reader with high-school statistics and basic calculus.
Do **not** assume prior knowledge of deep learning, linear algebra, or probability notation.

- Define a symbol the first time it appears, including its shape or role (`d_k` is the length of
  each key vector; `n` is the number of tokens).
- Before the formal equation, explain the mechanism in plain words and, where useful, with an
  analogy. Then translate each piece of the equation.
- Include a small worked numeric example for core equations. Check every arithmetic step with a
  script before committing; show enough intermediate values that a reader can follow by hand.
- Keep calculus and statistics light. When using variance, derivatives, or probability, state
  the one fact needed in plain language. For example: if independent per-dimension terms each
  have variance 1, a sum of `d_k` terms has variance `d_k`, so dividing by `sqrt(d_k)` brings the
  standard deviation back to about 1.
- Explain acronyms and metrics on first use (BLEU, FLOPs, BPE, FFN, etc.), including what they
  measure and what they miss.
- Prefer concrete terms over jargon, but keep the standard technical term in parentheses so the
  reader can recognise it in an interview.

## 3. Topic hub structure

Every topic folder has an `index.md` topic hub. Keep it objective, scannable, and useful without
requiring every deep dive to exist yet. A hub must include, in roughly this order:

1. **Overview:** two or three sentences on what the topic covers and why it matters in applied
   systems.
2. **What to be able to explain:** a short list of concrete outcomes.
3. **Core path:** an ordered Markdown table with columns:
   `Order | Resource | Type | Time | Use it for`.
   - Start with the minimal core set; add more resources only when justified.
   - `Resource` links to the resource's page in the topic folder, or directly to an existing site
     note when one already covers the resource. Do not duplicate existing site notes.
   - `Type` is one of `Video`, `Video series`, `Course`, `Course lecture`, `Short course`,
     `Paper`, `Paper deep dive`, `Site notes`, `Documentation`, `Guide`, `Article`, `Talks`, etc.
   - `Time` is a rough estimate (`~25 min`, `~2 h`, `Several hours`, `Reference`, `Varies`).
   - `Use it for` states the exact idea or output, not generic praise.
4. **Core questions:** 6–12 questions a reader should be able to answer without notes.
5. **Related preparation:** links to existing notes, practice, projects, and tools using relative
   paths, e.g. `../../notes/interview-preparation.md`.

The Math Foundations hub is intentionally minimal: keep only its overview and core path table
unless asked to add more.

## 4. Resource pages and deep dives

Every external core resource has its own page at `docs/topics/<topic>/<slug>.md`.

### Multi-part video series

When one series is too long for a single page, keep the series page as a short **landing page** and
split the notes into one page per coherent part:

- The landing page keeps the series metadata, a big-picture diagram, a part map with chapter ranges
  and lengths, series-level limitations, and links to every part.
- Each part page starts with a metadata table that links back to the series page and lists its
  chapters, length, topic, and status. Then it covers one coherent idea, includes its own worked
  example or visual, and ends with a short self-check and a link to the next part.
- Name part files with a stable series prefix and a part number, for example
  `3blue1brown-linear-algebra-2-transformations.md`.
- List the landing page and every part in `docs/topics/<topic>/.pages` in order, ideally as a nested
  navigation section.
- The topic hub's **Core path** row still links to the series landing page, not to each part.

### Resource page (stub)

Until detailed notes are written, a resource page contains only:

1. A title.
2. A metadata table with **Source**, **Type**, **Provider**, **Topic** (`[Topic Name](index.md)`),
   and **Status** (`stub`).
3. A short admonition saying notes are not written yet and pointing to the source link.

Do not add explanations, summaries, or study notes to a stub page until that work is explicitly
requested. Pages that are also deep dives use the full structure below and a status of `processed`
or `reviewed`.

### Deep-dive and paper page

Longer original notes (especially paper deep dives) live as sibling pages under the topic folder
at `docs/topics/<topic>/<slug>.md` and must include, in roughly this order:

1. **Metadata table** with source link, type, authors, date/venue, themes, **topic link**
   (`[Topic Name](index.md)`), prerequisites, and review status (`processed` or `reviewed`).
2. **One-sentence summary** and a short "why it matters" section.
3. **Minimal math toolkit** (only the concepts this paper needs), unless the paper is purely
   conceptual.
4. **The problem** the paper addresses and why the previous approach was inadequate.
5. **Core mechanism** with an architecture/flow diagram (Mermaid is preferred), equations in
   LaTeX, and a worked numeric example.
6. **Visualization** as described in section 5.
7. **Training setup and results** with exact numbers, baselines, and citations to tables or
   sections. Include one or two sentences interpreting what the numbers do and do not prove.
8. **Limitations and open questions**, including scope of experiments and later developments.
9. **Questions and answers** (at least 6), including common misconceptions.
10. **Related notes and sources**, linking to related pages on this site, the paper, and any
    code labs in `monitus_code`. Use relative links with the extra folder depth, e.g.
    `../../notes/interview-preparation.md` and `../retrieval-agents/index.md`.

Aim for depth over length, but do not omit a required section to keep a page short.

## 5. Visualizations, diagrams, and math

- **Use the simplest tool that makes the idea clear.**
  - Use Mermaid for architecture and data-flow diagrams.
  - Use vanilla JavaScript, SVG, or Canvas for lightweight interactive visuals with no external
    dependency. Preferred for heatmaps, small simulations, and hover/click explanations.
  - Use Plotly (CDN) only when zoom, panning, or rich chart interactions materially help. Do not
    add a charting library for a static chart that a small table or SVG explains better.
- **Every deep-dive page needs at least one visualization** that teaches a core mechanism. A
  second visualization is optional; do not add decoration.
- **Label illustrative data.** If weights, scores, or sentences are hand-crafted to demonstrate a
  concept (rather than extracted from the paper's released model or data), say so in the caption
  and in the chart itself if possible.
- **Make it accessible:** include a caption, text fallback or readable data table, accessible
  labels/ARIA attributes, keyboard-operable controls, and do not rely on colour alone. Support
  light and dark colour schemes using Material theme CSS variables.
- **No build step.** Put reusable scripts under `docs/javascripts/` (or a paper-specific file),
  styles under `docs/stylesheets/topics.css`, and register them in `mkdocs.yml` under
  `extra_javascript` / `extra_css`.
- **Instant-navigation safe.** Initialise scripts once per page and support Material's
  `document$` observable when present:
  ```js
  function init() { /* idempotent setup guarded by a data attribute */ }
  if (typeof document$ !== "undefined") {
    document$.subscribe(init);
  } else {
    document.addEventListener("DOMContentLoaded", init);
  }
  ```
- **LaTeX via MathJax.** Use `$...$` for inline math and `$$...$$` for display math. Define custom
  operators with `\operatorname{...}`. Avoid raw `<` in math inside HTML containers; write
  `\lt` if needed. Do not put math inside Markdown tables unless short and unambiguous.
- **Mermaid** must render without errors. Quote labels that contain punctuation or parentheses,
  and avoid HTML tags unsupported by the installed Material/Mermaid version.

## 6. Resource curation rules

Topic hubs are curated paths, not link dumps. Before adding a resource:

1. **Open it and verify the URL.** Prefer official course, video, paper, or documentation pages.
   Never guess a URL. Remove or replace dead links instead of leaving them.
2. **Prefer free and openly accessible resources.** Note when something is paid, requires an
   account, or is only free to audit. Paid certificates are optional and must not be presented as
   required.
3. **Record what to use it for.** Every learning-path row must explain the outcome. For longer
   courses or videos, note which sections to use or skip when that is important.
4. **Check the source type and owner.** Name the author, channel, institution, or provider and
   label the type accurately (`Video`, `Course`, `Paper`, `Documentation`, etc.).
5. **Avoid duplication.** If a concept is already covered by a site note or deep dive, link that
   first and use external resources for gaps or alternative explanations.
6. **Keep the path finite.** A hub should have a small ordered core path (roughly 4–7 items) plus
   a short supplementary list. Do not list every promising video or course.
7. **Be neutral and objective.** Describe what a resource covers and what it is useful for. Avoid
   hype, affiliate framing, or claims that a resource guarantees interview success.

## 7. Accuracy and citation rules

- Download or open a paper before writing a deep dive. Prefer the official proceedings page or
  arXiv version linked in the metadata table.
- Cite section, equation, table, or figure references inline, for example: "Table 2 reports
  28.4 BLEU" or "Equation (1)".
- **Never invent numbers, author names, dates, benchmarks, or claims.** If a detail is uncertain,
  omit it or mark it clearly as an open question.
- Separate **source claims** from **interpretation or later context**. Use phrasing such as "The
  paper reports..." and "In practice, this matters because...".
- Check that the abstract, tables, and conclusion agree. Prefer the table number when the text
  rounds or summarises it.
- Do not call an interactive illustration "interpretability" or claim it shows how a trained
  model behaves unless it uses real extracted outputs.
- State status honestly: `processed` means the draft exists and arithmetic/code has been checked;
  `reviewed` means a human has read the page and confirmed the claims.

## 8. Workflow for adding or updating content

### A. Add or update a resource

1. Confirm which topic answers the resource's core question.
2. Verify the URL, author/provider, type, rough time, access terms, and the exact outcome the
   resource serves.
3. Check for broken or duplicate links and whether an existing site note should be linked instead.
4. If the resource is new and external, create a stub page in `docs/topics/<topic>/` with the
   metadata table from section 4 and add it to `docs/topics/<topic>/.pages`.
5. Add or update the row in the topic hub's **Core path** table, linking to the new resource page
   or the existing site note.
6. If the resource changes what the topic covers, update **What to be able to explain** and
   **Core questions** so they stay consistent.
7. Run the build and review the rendered page.

### B. Add a deep-dive note

1. **Select and bound the scope.** Choose the topic from section 1. Choose a concise title, slug,
   and themes.
2. **Collect the source.** Save the official URL, authors, venue/date, and notes on the key
   sections/tables. Identify the 1–3 ideas a reader would ask about.
3. **Extract with citations.** Draft notes with section/table anchors before polishing prose.
   Mark gaps that need checking.
4. **Write the explanation.** Intuition → symbols → worked example → visualization → results →
   limitations → questions and answers.
5. **Build the visual.** Put data in the script, include a caption and fallback description, and
   check both light and dark modes and narrow screens.
6. **Verify.** Run arithmetic checks for worked examples and quick tests for any code examples.
   Check JS syntax (`node --check docs/javascripts/*.js` if Node is available).
7. **Update navigation and links.**
   - Add the page to `docs/topics/<topic>/.pages` if it is not already there.
   - Link it from the topic hub's **Core path** table.
   - Do not list individual deep dives on `docs/topics/index.md`; its table only lists topics.
   - Keep the topic order in `docs/topics/.pages` and the top-level `Topics` entry in
     `docs/.pages` unchanged unless explicitly requested.
8. **Build and review.** Run `venv/bin/mkdocs build -d /tmp/notes_build_check` and confirm there
   are no new errors or broken anchors. If the page uses MathJax, Mermaid, or JS, verify the
   rendered page in a browser.
9. **Mark status.** Leave a deep dive as `processed` until human review; change to `reviewed`
   only after review.

### C. Move or rename a published page

- Update all relative links and `.pages` entries.
- Leave a lightweight redirect stub at the old path so published URLs keep working, and confirm
  the stub is excluded from navigation.
- Do not leave duplicate full copies of the same page.

## 9. Quality checklist

Before considering a topic hub change done:

- [ ] The topic hub has an objective overview, outcomes, ordered core path, core questions, and
      related preparation.
- [ ] Core-path rows include resource, type, rough time, and specific use.
- [ ] Every external core resource has its own page, listed in `.pages`, and linked from the hub.
- [ ] Long series use a landing page plus part pages, all listed in `.pages` in order.
- [ ] Resource stub pages contain metadata and a source link only, with status `stub`.
- [ ] Links are verified, official where possible, and free unless marked.
- [ ] Existing site notes are linked directly rather than duplicated.
- [ ] Topic order and top-level `Topics` navigation remain consistent.

Before considering a deep dive done:

- [ ] The page is in the correct topic folder and its metadata Topic link resolves.
- [ ] Metadata, source URL, authors, date, and status are correct.
- [ ] A reader with the stated background can follow every symbol and equation.
- [ ] Core formula has a plain-language explanation, a symbol table, and a checked worked example.
- [ ] Architecture/flow is covered by a valid Mermaid diagram.
- [ ] At least one visualization works with keyboard/mouse, has a caption, and is labelled as
      illustrative if hand-crafted.
- [ ] Numbers match the paper tables; citations point to sections/tables/equations.
- [ ] Results include baselines and honest limitations.
- [ ] At least 6 questions include trade-offs and misconceptions.
- [ ] The topic `.pages` and `index.md`, plus `docs/topics/index.md` where appropriate, are updated.
- [ ] MkDocs build passes with no new warnings; JS syntax is checked.
- [ ] Runnable code lives in `monitus_code` and is linked, or the inline snippet is self-contained.
