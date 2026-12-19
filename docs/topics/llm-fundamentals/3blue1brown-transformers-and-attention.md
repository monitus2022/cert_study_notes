# 3Blue1Brown — Transformers and Attention

| Field | Value |
| --- | --- |
| **Source** | [Transformers, the tech behind LLMs (Ch. 5)](https://www.youtube.com/watch?v=wjZofJX0v4M) · [Attention in transformers, step-by-step (Ch. 6)](https://www.youtube.com/watch?v=eMlx5fFNoYc) |
| **Type** | Video series |
| **Provider** | 3Blue1Brown |
| **Length** | ~50 minutes total |
| **Topic** | [LLM Fundamentals](index.md) |
| **Status** | processed |

## Why this pair is useful

These two chapters give the visual model of a Transformer that is hard to get from equations alone.
Chapter 5 explains what the whole network is doing: turn text into tokens, turn tokens into vectors,
pass those vectors through repeated attention and MLP blocks, then turn the final vector back into
next-token probabilities. Chapter 6 zooms into attention and shows how a token gathers context from
other tokens.

The videos are conceptual, not a complete implementation. Use them to build intuition, then use
the [Attention Is All You Need deep dive](attention-is-all-you-need.md) for the exact equations,
shapes, and a worked numeric example.

## The whole model in one diagram

```mermaid
flowchart TB
    A["Text"] --> B["Tokens"]
    B --> C["Embedding matrix"]
    C --> D["Add positional information"]
    D --> E["Multi-head attention"]
    E --> F["Add & LayerNorm"]
    F --> G["MLP / feed-forward"]
    G --> H["Add & LayerNorm"]
    H --> I["Repeat for N blocks"]
    I --> J["Unembedding matrix"]
    J --> K["Logits over vocabulary"]
    K --> L["Softmax with temperature"]
    L --> M["Next-token probabilities"]
```

The important structural point is that attention and the MLP are **inside a repeated block**, and
each block adds its result back to a running vector rather than replacing it.

### Follow the shapes

The equations are easier to trust when you track what each tensor holds. The numbers below are a toy
example: 6 tokens, `d_model = 8`, 2 attention heads, `d_k = 4`, and an MLP hidden width of 32. Real
models use much larger values, but the shape pattern is the same.

| Stage | What it holds | Shape | Toy example |
| --- | --- | --- | --- |
| Token IDs | One integer per token | `[n]` | `[6]` |
| Token embeddings | One vector per token | `[n, d_model]` | `[6, 8]` |
| Q, K, V per head | One projected vector per token per head | `[n, d_k]` | `[6, 4]` |
| Attention scores | Every query–key pair | `[n, n]` | `[6, 6]` |
| Attention weights | Softmax over each row | `[n, n]` | `[6, 6]` |
| One head output | Weighted values per token | `[n, d_k]` | `[6, 4]` |
| Concatenated heads | Head outputs joined | `[n, h · d_k]` | `[6, 8]` |
| Block output | Added back to the residual stream | `[n, d_model]` | `[6, 8]` |
| MLP hidden layer | Wider per-token transform | `[n, d_ff]` | `[6, 32]` |
| Next-token logits | One score per vocabulary token | `[V]` | `V ≈ 50,000` |

The key shape change is the attention matrix: it grows as $n^2$ because every token is compared with
every other token. The embedding and block outputs stay at width `d_model`; the MLP temporarily
widens each token's vector and projects it back.

## Chapter 5 — from text to next-token probabilities

### The only training objective: predict the next token

A GPT-style model takes a sequence of tokens and outputs a probability for every token in the
vocabulary being the next one. Generation is a loop:

1. Feed the current text into the model.
2. Get a probability distribution over the next token.
3. Sample one token from that distribution.
4. Append it to the text and repeat.

This is why the model can produce a whole paragraph even though each forward pass predicts only one
token. The model is not retrieving a stored paragraph; it is repeatedly choosing a next token from
a learned distribution.

```mermaid
flowchart LR
    P["Current text"] --> F["Forward pass"]
    F --> D["Next-token distribution"]
    D --> S["Sample one token"]
    S --> A["Append token to text"]
    A --> P
```

The loop is the whole generation algorithm. A longer answer is not planned in one pass; it is the
accumulated result of many small next-token decisions.

### Tokens are not the same as words

Text is split into **tokens**, which may be whole words, parts of words, punctuation, or spaces.
A tokenizer maps each token to an integer ID. Common words are often one token; rare words are split
into several pieces.

This matters in practice because:

- Token counts, not word counts, determine context limits and API cost.
- The same text can produce different token counts in different languages or with different
  tokenizers.
- A model can struggle with a word that is split into unfamiliar pieces.

The example below uses the GPT-2 byte-pair tokenizer. It shows the same word with two different
token boundaries, depending on the surrounding text. The symbol `␣` marks a leading space.

<div class="token-demo" role="group" aria-label="GPT-2 tokenization examples for the sentence The unbelievable cat sat and for the word unbelievable on its own.">
  <div class="token-demo-row">
    <span class="token-demo-label">Text</span>
    <span><code>The unbelievable cat sat.</code></span>
  </div>
  <div class="token-demo-row">
    <span class="token-demo-label">GPT-2 tokens</span>
    <div class="token-chips">
      <span class="token-chip"><span class="token-chip-text">The</span><span class="token-chip-id">464</span></span>
      <span class="token-chip is-space"><span class="token-chip-text">␣unbelievable</span><span class="token-chip-id">24479</span></span>
      <span class="token-chip is-space"><span class="token-chip-text">␣cat</span><span class="token-chip-id">3797</span></span>
      <span class="token-chip is-space"><span class="token-chip-text">␣sat</span><span class="token-chip-id">3332</span></span>
      <span class="token-chip"><span class="token-chip-text">.</span><span class="token-chip-id">13</span></span>
    </div>
  </div>
  <div class="token-demo-row">
    <span class="token-demo-label">Word alone</span>
    <div class="token-chips">
      <span class="token-chip"><span class="token-chip-text">un</span><span class="token-chip-id">403</span></span>
      <span class="token-chip"><span class="token-chip-text">bel</span><span class="token-chip-id">6667</span></span>
      <span class="token-chip"><span class="token-chip-text">iev</span><span class="token-chip-id">11203</span></span>
      <span class="token-chip"><span class="token-chip-text">able</span><span class="token-chip-id">540</span></span>
    </div>
  </div>
</div>

<p class="token-demo-note">The same word is one token inside the sentence but four tokens on its
own. Token boundaries and IDs are tokenizer-specific; another model can split the same text
differently.</p>

### Embeddings turn token IDs into vectors

The embedding matrix is a lookup table with one vector per vocabulary token. If the model has
`d_model` dimensions, each token becomes a vector of length `d_model`.

```mermaid
flowchart LR
    ID["token ID<br/>e.g. 24479"] --> E["embedding matrix E<br/>vocab × d_model"]
    E --> V["one row = one vector<br/>length d_model"]
    V --> P["add positional information<br/>then enter the first block"]
```

The token ID is a row index, not a meaning. The embedding matrix is learned, so the same ID always
retrieves the same starting vector; context is added later by attention.

The video's geometric picture is that training arranges these vectors so that useful semantic
relationships become directions in the space. A classic illustration is:

$$
\text{embedding}(\text{king}) - \text{embedding}(\text{man}) +
\text{embedding}(\text{woman})
\approx \text{embedding}(\text{queen})
$$

That example is illustrative, not a guarantee. The useful idea is that **directions can encode
features**, and the dot product measures how aligned two vectors are.

### The residual stream

A Transformer does not overwrite a token's vector at every layer. Attention and the MLP compute
updates, and those updates are added back:

$$
x_{\text{next}} = x + \text{block}(x)
$$

The running vector is often called the **residual stream**. You can think of it as a shared
workspace:

- **Attention** moves information between token positions.
- **The MLP** transforms the vector at each position independently.
- **Residual connections** let information survive across many blocks and make deep networks easier
  to train.
- **LayerNorm** keeps the scale of the stream under control.

```mermaid
flowchart BT
    X1["x₁"] --> A["attention<br/>mixes information across positions"]
    X2["x₂"] --> A
    A -->|a₁| R1["x₁ + a₁<br/>residual add"]
    A -->|a₂| R2["x₂ + a₂<br/>residual add"]
    R1 --> M1["MLP<br/>same weights at every position"]
    R2 --> M2["MLP<br/>same weights at every position"]
    M1 --> Y1["x₁′"]
    M2 --> Y2["x₂′"]
```

<p class="viz-caption">Two token positions through one block. Attention mixes information across
positions; the MLP transforms each position independently; both updates are added back to the
stream rather than replacing it.</p>

### Attention and the MLP do different jobs

A useful first approximation:

| Component | What it does | Scope |
| --- | --- | --- |
| **Attention** | Lets a token read information from other tokens | Across positions |
| **MLP / feed-forward** | Transforms each token's vector with a small neural network | One position at a time |
| **Residual connection** | Adds the update back to the stream | Preserves information |
| **LayerNorm** | Normalises the vector before or after a sublayer | Stabilises training |

The MLP is where much of the model's parameter count and factual association capacity lives. The
attention layers decide which context is relevant; the MLP transforms what was gathered.

### Unembedding, logits, and temperature

After the final block, the last token's vector is multiplied by an **unembedding matrix** to produce
one raw score, or **logit**, for every vocabulary token. Softmax turns those logits into
probabilities:

$$
p_i = \operatorname{softmax}(z)_i = \frac{e^{z_i}}{\sum_j e^{z_j}}
$$

Temperature changes the shape of the distribution:

$$
p_i = \frac{e^{z_i / T}}{\sum_j e^{z_j / T}}
$$

- **Low temperature** makes the distribution sharper and the output more deterministic.
- **High temperature** flattens the distribution and makes sampling more random.
- Temperature changes sampling, not the model's learned knowledge.

<div class="temp-lab" data-temperature-lab>
  <div class="temp-controls">
    <label for="temperature-range">Temperature <output data-temp-value for="temperature-range">1.0</output></label>
    <input id="temperature-range" data-temp-range type="range" min="0.2" max="2" step="0.1" value="1" aria-describedby="temperature-help">
  </div>
  <p class="viz-caption" id="temperature-help">Illustrative logits for “The cat sat on the ___”:
  <code>mat 3.2</code>, <code>floor 2.1</code>, <code>sofa 1.4</code>, <code>roof 0.2</code>,
  <code>banana −1.1</code>. The logits stay fixed; only the temperature changes.</p>
  <div class="temp-bars" data-temp-bars role="img" aria-label="Next-token probability bar chart at temperature 1.0."></div>
  <div class="temp-legend">
    <span>sharper (T &lt; 1)</span>
    <span>model distribution (T = 1)</span>
    <span>flatter (T &gt; 1)</span>
  </div>
  <p class="temp-note" data-temp-note></p>
  <details class="temp-fallback">
    <summary>Read the values as a table</summary>
    <table>
      <thead>
        <tr><th>Token</th><th>T = 0.5</th><th>T = 1.0</th><th>T = 2.0</th></tr>
      </thead>
      <tbody>
        <tr><td>mat</td><td>87.7%</td><td>64.0%</td><td>43.0%</td></tr>
        <tr><td>floor</td><td>9.7%</td><td>21.3%</td><td>24.8%</td></tr>
        <tr><td>sofa</td><td>2.4%</td><td>10.6%</td><td>17.5%</td></tr>
        <tr><td>roof</td><td>0.2%</td><td>3.2%</td><td>9.6%</td></tr>
        <tr><td>banana</td><td>0.0%</td><td>0.9%</td><td>5.0%</td></tr>
      </tbody>
    </table>
  </details>
</div>

Move the slider and watch the bars. The logits are unchanged, so the ranking of tokens stays the
same; temperature only changes how much probability mass the leader receives. At very low
temperature the model almost always picks the top token; at high temperature it is more willing to
sample a less likely one.

### How training fits in

During pretraining, the model predicts the next token on a very large text corpus. The loss compares
the predicted distribution with the actual next token, and gradient descent adjusts the embedding,
attention, MLP, and unembedding weights. Over many examples, the model learns statistical patterns
that let it predict useful next tokens.

The videos focus on the forward pass and intuition. They do not derive backpropagation or cover
the full training pipeline.

## Chapter 6 — attention step by step

### The problem: an embedding is context-free

The token "mole" has one embedding regardless of whether the sentence is about an animal, a
chemistry unit, or a skin lesion. Attention solves this by letting each token look at the other
tokens and update its vector with context.

### Queries, keys, and values

Each token's vector is projected into three roles using learned matrices:

| Vector | Plain-language role | Question it answers |
| --- | --- | --- |
| **Query ($q$)** | What this token is looking for | "What information do I need?" |
| **Key ($k$)** | What this token offers as a match | "What kind of information am I?" |
| **Value ($v$)** | The content this token passes on | "What should I contribute if selected?" |

For token $i$:

$$
q_i = W^Q x_i, \qquad k_i = W^K x_i, \qquad v_i = W^V x_i
$$

The matrices $W^Q$, $W^K$, and $W^V$ are learned. In a real model, they project into a smaller
head dimension, not the full embedding dimension.

```mermaid
flowchart LR
    Q["Query q_i<br/>What am I looking for?"] --> S["Compare with every key<br/>s_ij = q_i · k_j"]
    K["Keys k_j<br/>What does each token offer?"] --> S
    S --> W["Softmax over keys<br/>α_ij sum to 1"]
    V["Values v_j<br/>What content is passed?"] --> O["Weighted sum<br/>Σ α_ij v_j"]
    W --> O
    O --> U["Update for token i<br/>added to the residual stream"]
```

<p class="viz-caption">Attention is a learned lookup. The query decides what to search for, the
keys compete for the query's weight, and the values are the content that gets mixed into the
update.</p>

### The attention pattern

To score how much token $i$ should attend to token $j$, take the dot product of $q_i$ and $k_j$:

$$
s_{ij} = q_i \cdot k_j
$$

Stacking these scores for every pair of tokens gives an $n \times n$ matrix, where $n$ is the number
of tokens. A softmax over each row turns the scores into weights that sum to 1:

$$
\alpha_{ij} = \operatorname{softmax}_j(s_{ij})
$$

The result is the **attention pattern**: for each query token, a distribution over which tokens it
reads from.

### From weights to an updated vector

The output for token $i$ is the weighted sum of the value vectors:

$$
\text{output}_i = \sum_j \alpha_{ij} v_j
$$

That output is added back to the residual stream. The token keeps its original vector and gains a
context-dependent update.

In matrix form, for a sequence of $n$ tokens:

$$
\operatorname{Attention}(Q, K, V)
= \operatorname{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

The video emphasises the intuition. The standard implementation also divides by $\sqrt{d_k}$ to
keep dot products from growing with the head dimension; that detail is covered in the
[paper deep dive](attention-is-all-you-need.md).

### Multi-head attention

One attention pattern may capture one kind of relationship. Transformers therefore run several
attention heads in parallel:

- Each head has its own $W^Q$, $W^K$, and $W^V$.
- Each head produces its own attention pattern and output.
- The head outputs are concatenated and projected back to the model dimension.

Different heads can specialise in different patterns, such as nearby tokens, syntactic links, or
coreference. The video visualises several attention patterns to make this concrete. Real models
have many heads per layer; the exact number is an architecture choice.

### Causal masking

A decoder-only language model predicts the next token and must not see future tokens during
training. Before the softmax, scores for future positions are set to $-\infty$:

$$
s_{ij} = -\infty \quad \text{when } j > i
$$

After softmax, those positions receive probability 0. Token $i$ can attend only to positions up to
and including itself. This is why the attention pattern of a decoder is lower triangular.

<div class="causal-mask">
<table>
  <thead>
    <tr><th>Query ↓ / key →</th><th>The</th><th>cat</th><th>sat</th><th>on</th></tr>
  </thead>
  <tbody>
    <tr><th>The</th><td class="is-allowed">✓</td><td class="is-blocked">–</td><td class="is-blocked">–</td><td class="is-blocked">–</td></tr>
    <tr><th>cat</th><td class="is-allowed">✓</td><td class="is-allowed">✓</td><td class="is-blocked">–</td><td class="is-blocked">–</td></tr>
    <tr><th>sat</th><td class="is-allowed">✓</td><td class="is-allowed">✓</td><td class="is-allowed">✓</td><td class="is-blocked">–</td></tr>
    <tr><th>on</th><td class="is-allowed">✓</td><td class="is-allowed">✓</td><td class="is-allowed">✓</td><td class="is-allowed">✓</td></tr>
  </tbody>
</table>
</div>

<p class="viz-caption">A decoder reads only the past. Cells marked – are set to −∞ before softmax,
so their weight becomes 0. The allowed cells are renormalised to sum to 1 across each row.</p>

### Where position information enters

Attention by itself compares token content; it has no built-in notion of order. Positional
information is added to the token embeddings before the blocks, either through learned positional
embeddings or a fixed encoding. Without it, "dog bites man" and "man bites dog" would contain the
same set of token vectors and the same attention ingredients, just in a different order.

## What these videos simplify

The visual model is excellent, but it deliberately leaves out details you should know for an
interview or an implementation:

- The exact scaled dot-product formula and the reason for $\sqrt{d_k}$.
- The shapes of $Q$, $K$, $V$, and the per-head projections.
- How multi-head outputs are concatenated and projected.
- LayerNorm placement and the exact residual block order.
- Positional encoding mechanics.
- The training loss, backpropagation, and optimisation details.
- Inference costs: prefill versus decode, the KV cache, and why long context is expensive.

Use the [Attention Is All You Need deep dive](attention-is-all-you-need.md) for the equations and
worked example, [MIT 6.S191 Lecture 2](mit-6s191-lecture-2.md) for a structured lecture pass, and
[Karpathy's Let's Build GPT](karpathy-lets-build-gpt.md) to see the mechanism in code.

## Check yourself

After watching both chapters, try to answer these without notes:

1. Why does a language model need a tokenizer instead of processing raw characters?
2. What is the difference between an embedding and an unembedding?
3. Why is the residual stream described as a running workspace?
4. What does a query represent, and what does a key represent?
5. Why does the attention pattern need a softmax?
6. What does causal masking prevent, and at which step is it applied?
7. Why use multiple heads instead of one attention pattern?
8. Why is attention alone insufficient without positional information?
9. What does temperature change, and what does it not change?
10. Which parts of the Transformer are not covered by these two videos?

## Related notes

- [Attention Is All You Need](attention-is-all-you-need.md) — equations, shapes, worked example,
  architecture, and training results.
- [MIT 6.S191 — Lecture 2](mit-6s191-lecture-2.md) — a structured course lecture on RNNs,
  attention, and Transformers.
- [Karpathy — Let's Build GPT from Scratch](karpathy-lets-build-gpt.md) — implementation walkthrough.
- [AI Engineering: Understanding Foundation Models](../../notes/ai-engineering/03_2-understanding-foundation-models.md)
- [Interview preparation](../../notes/interview-preparation.md)
