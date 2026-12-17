# Paper summarization agent instructions

This file is the operating guide for any agent adding or editing a paper note under
`docs/papers/`. Read it before creating a page. The canonical worked example is
[Attention Is All You Need](llm-fundamentals/attention-is-all-you-need.md); match its depth,
tone, and honesty.

## 1. Purpose, scope, and folder routing

The `Papers` section is a study aid for interview preparation and applied AI engineering. It
covers AI, ML, and LLM papers that are widely cited, directly relevant to the interview domains,
or useful for explaining decisions in the flagship projects.

The site keeps six categories, chosen to match the interview domains for applied AI, ML, and LLM
engineering roles. Every paper must live in exactly one category folder:

| Folder | Category | Use for | Interview focus |
| --- | --- | --- | --- |
| `llm-fundamentals/` | LLM Fundamentals | Transformer architecture, attention, tokenization, context, sampling | Mechanism → production consequence |
| `retrieval-agents/` | Retrieval & Agents | Embeddings, search, chunking, reranking, long context, tool use, planning, memory | Debug retrieval; pack context; control agent blast radius |
| `training-adaptation/` | Training & Adaptation | Pretraining, scaling, fine-tuning, LoRA, distillation, alignment | Prompt vs RAG vs fine-tune trade-offs |
| `inference-systems/` | Inference & Systems | Serving, KV cache, quantization, batching, latency, cost, observability | Estimate and reduce cost/latency safely |
| `evaluation-safety/` | Evaluation & Safety | Metrics, LLM-as-judge, gold sets, regression gates, prompt injection, privacy, guardrails | Choose metrics and release gates; contain untrusted input |
| `modeling-classical-ml/` | Modeling & Classical ML | Classical supervised/unsupervised ML, metrics, leakage, ranking | When a simpler model beats an LLM |

Do not add new categories without an explicit request. If a paper touches two categories, choose
the category of the **decision it should change in an interview** and cross-link the related
category page. Do not duplicate the page.

**Navigation visibility:** empty categories stay hidden from the sidebar (`hide: true` in their
`.pages` file and omitted from `docs/papers/.pages`) while remaining reachable from
`docs/papers/index.md`. When adding the first paper to a hidden category, remove `hide: true`
from that category's `.pages` and add the category entry to `docs/papers/.pages`.

- **Notes live here:** concepts, intuition, math, diagrams, visualizations, interview questions,
  limitations, and short inline snippets.
- **Runnable labs live in `monitus_code`:** notebooks, training scripts, and larger experiments
  belong in the code-notes repo and are linked from the paper page.
- **Source of truth is the paper:** the official paper PDF/HTML and its published tables,
  figures, and equations. Blog posts and secondary summaries can help orientation, but numbers
  and definitions must be checked against the paper.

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

## 3. Required page structure

Every paper page lives at `docs/papers/<category>/<slug>.md` and must include, in roughly this
order:

1. **Metadata table** with source link, type, authors, date/venue, themes, **category link**
   (`[Category Name](index.md)`), prerequisites, and review status (`processed` or `reviewed`).
2. **One-sentence summary** and a short "why it matters for interviews" section.
3. **Minimal math toolkit** (only the concepts this paper needs), unless the paper is purely
   conceptual.
4. **The problem** the paper addresses and why the previous approach was inadequate.
5. **Core mechanism** with an architecture/flow diagram (Mermaid is preferred), equations in
   LaTeX, and a worked numeric example.
6. **Visualization** as described in section 4.
7. **Training setup and results** with exact numbers, baselines, and citations to tables or
   sections. Include one or two sentences interpreting what the numbers do and do not prove.
8. **Limitations and open questions**, including scope of experiments and later developments.
9. **Interview questions and answers** (at least 6), including common misconceptions.
10. **Related notes and sources**, linking to related pages on this site, the paper, and any
    code labs in `monitus_code`. Use relative links with the extra folder depth, e.g.
    `../../notes/interview-preparation.md` and `../retrieval-agents/index.md`.

Aim for depth over length, but do not omit a required section to keep a page short.

## 4. Visualizations, diagrams, and math

- **Use the simplest tool that makes the idea clear.**
  - Use Mermaid for architecture and data-flow diagrams.
  - Use vanilla JavaScript, SVG, or Canvas for lightweight interactive visuals with no external
    dependency. Preferred for heatmaps, small simulations, and hover/click explanations.
  - Use Plotly (CDN) only when zoom, panning, or rich chart interactions materially help. Do not
    add a charting library for a static chart that a small table or SVG explains better.
- **Every paper page needs at least one visualization** that teaches a core mechanism. A second
  visualization is optional; do not add decoration.
- **Label illustrative data.** If weights, scores, or sentences are hand-crafted to demonstrate a
  concept (rather than extracted from the paper's released model or data), say so in the caption
  and in the chart itself if possible.
- **Make it accessible:** include a caption, text fallback or readable data table, accessible
  labels/ARIA attributes, keyboard-operable controls, and do not rely on colour alone. Support
  light and dark colour schemes using Material theme CSS variables.
- **No build step.** Put reusable scripts under `docs/javascripts/paper-*.js` (or a
  paper-specific file), styles under `docs/stylesheets/papers.css`, and register them in
  `mkdocs.yml` under `extra_javascript` / `extra_css`.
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

## 5. Accuracy and citation rules

- Download or open the paper before writing. Prefer the official proceedings page or arXiv
  version linked in the metadata table.
- Cite section, equation, table, or figure references inline, for example: "Table 2 reports
  28.4 BLEU" or "Equation (1)".
- **Never invent numbers, author names, dates, benchmarks, or claims.** If a detail is uncertain,
  omit it or mark it clearly as an open question.
- Separate **paper claims** from **interpretation or later context**. Use phrasing such as "The
  paper reports..." and "In practice, this matters because...".
- Check that the abstract, tables, and conclusion agree. Prefer the table number when the text
  rounds or summarises it.
- Do not call an interactive illustration "interpretability" or claim it shows how a trained
  model behaves unless it uses real extracted outputs.
- State status honestly: `processed` means the draft exists and arithmetic/code has been checked;
  `reviewed` means a human has read the page and confirmed the claims.

## 6. Workflow for a new paper

1. **Select and bound the scope.** Choose the category from section 1. One page per paper (split
   a very long paper into linked pages only if necessary). Choose a concise title, slug, and
   themes.
2. **Collect the source.** Save the official URL, authors, venue/date, and notes on the key
   sections/tables. Identify the 1–3 ideas an interviewer would ask about.
3. **Extract with citations.** Draft notes with section/table anchors before polishing prose.
   Mark gaps that need checking.
4. **Write the explanation.** Intuition → symbols → worked example → visualization → results →
   limitations → interview questions.
5. **Build the visual.** Put data in the script, include a caption and fallback description, and
   check both light and dark modes and narrow screens.
6. **Verify.** Run arithmetic checks for worked examples and quick tests for any code examples.
   Check JS syntax (`node --check docs/javascripts/*.js` if Node is available).
7. **Update navigation.**
   - Add the page to `docs/papers/<category>/.pages` under that category.
   - Add the page to the list in `docs/papers/<category>/index.md`.
   - Add a row to **All paper notes** in `docs/papers/index.md`.
   - If this is the category's first paper, remove `hide: true` from the category `.pages` and
     add the category to `docs/papers/.pages` in the category order shown in section 1.
   - Keep the six-category structure and top-level `Papers` entry in `docs/.pages` unchanged
     unless a new category is explicitly requested.
8. **Build and review.** Run `venv/bin/mkdocs build -d /tmp/notes_build_check` and confirm there
   are no new errors or broken anchors. If the page uses MathJax, Mermaid, or JS, verify the
   rendered page in a browser.
9. **Mark status.** Leave as `processed` until human review; change to `reviewed` only after
   review.

## 7. Quality checklist

Before considering a paper page done:

- [ ] The paper is in the correct category folder and its metadata Category link resolves.
- [ ] Metadata, source URL, authors, date, and status are correct.
- [ ] A reader with the stated background can follow every symbol and equation.
- [ ] Core formula has a plain-language explanation, a symbol table, and a checked worked example.
- [ ] Architecture/flow is covered by a valid Mermaid diagram.
- [ ] At least one visualization works with keyboard/mouse, has a caption, and is labelled as
      illustrative if hand-crafted.
- [ ] Numbers match the paper tables; citations point to sections/tables/equations.
- [ ] Results include baselines and honest limitations.
- [ ] At least 6 interview questions include trade-offs and misconceptions.
- [ ] The category `.pages` and `index.md`, plus `docs/papers/index.md`, are updated.
- [ ] MkDocs build passes with no new warnings; JS syntax is checked.
- [ ] Runnable code lives in `monitus_code` and is linked, or the inline snippet is self-contained.
