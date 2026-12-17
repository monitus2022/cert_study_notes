# Attention Is All You Need

| Field | Value |
| --- | --- |
| **Source** | [NeurIPS 2017 proceedings PDF](https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf) · [arXiv:1706.03762](https://arxiv.org/abs/1706.03762) |
| **Type** | Paper |
| **Authors** | Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Łukasz Kaiser, Illia Polosukhin |
| **Date** | 2017 (NeurIPS / NIPS 2017) |
| **Themes** | Transformers, self-attention, sequence models, machine translation |
| **Category** | [LLM Fundamentals](index.md) |
| **Prerequisites** | Vectors as lists of numbers, weighted averages, basic probability, idea of a derivative |
| **Status** | processed |

## TL;DR

The Transformer replaced recurrent and convolutional sequence models with **attention** as the main
way for tokens to exchange information. Every token can look directly at every other token in one
parallel step, which trains much faster on GPUs and made the modern LLM architecture possible.
On WMT 2014 translation, the "big" model reached **28.4 BLEU** English-to-German and **41.0 BLEU**
English-to-French, while the base model trained in **12 hours on 8 GPUs** (abstract; Table 2; §5.2).

## Why it matters for interviews

- It is the architectural ancestor of BERT, GPT, and almost every LLM you will be asked about.
- Interviewers use it to test whether you understand *mechanisms*, not just API calls: why
  `sqrt(d_k)`? Why multiple heads? Why positional encodings? What is the cost of attention?
- It gives a concrete trade-off story: parallel training and short information paths versus
  quadratic cost in sequence length ([Lost in the Middle](../../notes/lost-in-the-middle.md) is
  about one consequence of long contexts).

## Minimal math toolkit

You only need a few ideas to read the rest of this page.

| Idea | What it means here |
| --- | --- |
| **Vector** | An ordered list of numbers, e.g. `[2, 1]`. An *embedding* is a vector that the model learns to represent a token (a word piece). |
| **Dot product** | For two vectors $a$ and $b$ of the same length, $a \cdot b = \sum_i a_i b_i$. It is one number. Large positive means the vectors point in a similar direction; zero means they are unrelated in this measure; negative means opposite. |
| **Softmax** | Converts a list of arbitrary scores $s_1, \dots, s_n$ into non-negative weights that add to 1: $\operatorname{softmax}(s)_j = \frac{e^{s_j}}{\sum_l e^{s_l}}$. Higher score → higher weight. |
| **Weighted average** | $\sum_j \alpha_j v_j$ with weights $\alpha_j \ge 0$ and $\sum_j \alpha_j = 1$. You already know this from expected values: a weighted mean of values. |
| **Derivative / gradient** | How much a small change in a parameter changes the loss. If the derivative is almost 0, gradient descent barely updates the parameter. |

## The problem: recurrence is a queue

Before 2017, strong translation models used recurrent neural networks (RNNs), often with an
attention add-on. An RNN processes tokens one at a time: to compute the hidden state for word
$t$, it needs the hidden state from word $t-1$:

$$
h_t = f(h_{t-1}, x_t)
$$

This creates two problems:

1. **No parallel work within a sentence.** Word 50 cannot be processed until words 1–49 are done.
   GPUs are good at doing many multiplications at once, so this is expensive.
2. **Long paths between distant tokens.** To connect word 1 and word 50, information must pass
   through 49 intermediate steps. Long-range dependencies are harder to learn, and the maximum
   path length is $O(n)$ for a sequence of $n$ tokens (Table 1).

Earlier convolutional models (ConvS2S, ByteNet) parallelised better, but still needed a stack of
layers to connect distant positions. The Transformer asks: what if every pair of positions could
exchange information **directly in one step**?

## The core idea: attention as a soft lookup

Think of a library. You arrive with a **query**: "I want a book about transformers." Each book
has a **key** (its label or catalog entry) and a **value** (its contents). You compare your query
to every key, give more weight to the keys that match better, and then blend the values in
proportion to those weights. You do not pick only one book; you take a weighted mixture.

Attention does exactly this with vectors:

- **Query ($q$):** what this token is looking for.
- **Key ($k$):** what each token offers as a matching signal.
- **Value ($v$):** the information each token passes along if it is attended to.

In **self-attention**, the queries, keys, and values all come from the same sequence. For a token
at position $i$, the input embedding $x_i$ is multiplied by three learned matrices $W^Q, W^K,
W^V$ to produce $q_i, k_i, v_i$:

$$
q_i = x_i W^Q, \qquad k_i = x_i W^K, \qquad v_i = x_i W^V
$$

The matrices are parameters the model learns during training; the dimensions are explained in
the multi-head section below.

### Scaled dot-product attention

The paper's core equation (Equation 1) packs all queries into a matrix $Q$, all keys into $K$,
and all values into $V$:

$$
\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

It is easier to read it one token at a time. For query token $i$ and key token $j$:

$$
s_{ij} = \frac{q_i \cdot k_j}{\sqrt{d_k}}, \qquad
\alpha_{ij} = \frac{\exp(s_{ij})}{\sum_{l=1}^{n} \exp(s_{il})}, \qquad
\operatorname{out}_i = \sum_{j=1}^{n} \alpha_{ij} v_j
$$

| Symbol | Meaning |
| --- | --- |
| $n$ | Number of tokens in the sequence |
| $d_k$ | Length (number of numbers) of each query/key vector |
| $s_{ij}$ | Scaled match score between query token $i$ and key token $j$ |
| $\alpha_{ij}$ | Attention weight: how much query $i$ uses token $j$ (non-negative, row sums to 1) |
| $\operatorname{out}_i$ | New vector for token $i$: a weighted average of all value vectors |

In words: **dot product → scale → softmax → weighted average of values**. That is the whole
operation.

### Why divide by $\sqrt{d_k}$?

The dot product sums $d_k$ products. If each component of $q$ and $k$ is roughly independent with
mean 0 and variance 1, then each product has variance 1 and their sum has variance $d_k$
(footnote 4 of the paper). So with $d_k = 64$, the dot products have standard deviation around
$\sqrt{64} = 8$, not 1. Large scores make softmax put almost all weight on one token. Where
softmax is saturated, its derivative is tiny, so learning slows down. Dividing by $\sqrt{d_k}$
scales the standard deviation back to about 1 and keeps scores in a healthy range.

### Worked example with three tokens

Suppose $d_k = 2$, the query for token **cat** is $q = [2, 1]$, and the keys are:

| Token $j$ | Key $k_j$ | Value $v_j$ | Raw dot product $q \cdot k_j$ |
| --- | --- | --- | --- |
| cat | $[2, 1]$ | $[1, 0]$ | $2\cdot2 + 1\cdot1 = 5$ |
| sat | $[0, 1]$ | $[0, 1]$ | $2\cdot0 + 1\cdot1 = 1$ |
| mat | $[2, 0]$ | $[1, 1]$ | $2\cdot2 + 1\cdot0 = 4$ |

Now scale by $\sqrt{d_k} = \sqrt{2} \approx 1.414$, exponentiate, and normalise:

| Token $j$ | Scaled score $s_j$ | $\exp(s_j)$ | Weight $\alpha_j$ |
| --- | --- | --- | --- |
| cat | $5 / 1.414 = 3.536$ | 34.313 | 0.644 |
| sat | $1 / 1.414 = 0.707$ | 2.028 | 0.038 |
| mat | $4 / 1.414 = 2.828$ | 16.919 | 0.318 |
| **Total** | | **53.260** | **1.000** |

The output for **cat** is the weighted average of the values:

$$
\operatorname{out}_{\text{cat}}
= 0.644\,[1,0] + 0.038\,[0,1] + 0.318\,[1,1]
= [0.644 + 0.318,\; 0.038 + 0.318]
= [0.962,\; 0.356]
$$

Notice that the output is mostly "cat's own value" plus a contribution from "mat" — the exact
mix comes from the learned query/key vectors. Without the $\sqrt{2}$ scaling, the softmax weights
would be sharper (cat 0.721, sat 0.013, mat 0.265), showing how scaling controls how concentrated
attention is.

## Multi-head attention

A single attention operation produces one weighted blend. **Multi-head attention** runs $h$
attention operations in parallel, each with its own learned projections into smaller vectors:

$$
\operatorname{head}_i = \operatorname{Attention}(Q W_i^Q,\; K W_i^K,\; V W_i^V)
$$

$$
\operatorname{MultiHead}(Q,K,V) = \operatorname{Concat}(\operatorname{head}_1, \dots, \operatorname{head}_h)\, W^O
$$

In the base Transformer, $h = 8$ heads, $d_{\text{model}} = 512$, and each head works in
$d_k = d_v = 512 / 8 = 64$ dimensions (§3.2.2). After the heads are concatenated back to 512
dimensions, $W^O$ mixes them. Because each head is narrower, the total cost stays close to one
full-width attention operation, while different heads can specialise: one may focus on nearby
tokens, another on pronouns and the nouns they refer to, another on subject–verb structure. The
paper's appendix shows real heads with such patterns, but be careful: attention patterns are not
a complete explanation of what a model is doing.

The interactive panel below illustrates the idea with four hand-crafted heads. Use the buttons to
change heads, click a row label or cell to pick a query token, and read the bar chart to see how
that token splits its 100% attention.

<div class="attn-explorer" data-attention-explorer></div>

## Positional encoding: giving tokens an order

Self-attention treats the input as a **set**, not a sequence: if you shuffle the tokens, every
query still sees the same set of keys and gets the same weighted average of values (ignoring ties
in the softmax). "Dog bites man" and "man bites dog" would have the same representation. The
model therefore needs position information.

The paper adds a deterministic **positional encoding** vector to each token embedding. Its
components use sine and cosine waves of different frequencies (§3.5):

$$
PE(\text{pos}, 2i) = \sin\!\left(\frac{\text{pos}}{10000^{2i/d_{\text{model}}}}\right)
$$

$$
PE(\text{pos}, 2i+1) = \cos\!\left(\frac{\text{pos}}{10000^{2i/d_{\text{model}}}}\right)
$$

Here $\text{pos}$ is the token's index in the sentence and $i$ indexes a pair of dimensions. The
formula creates a unique wave pattern for each position: low-index dimensions oscillate quickly,
high-index dimensions oscillate slowly. Because adding a fixed offset $k$ to $\text{pos}$ rotates
these waves in a predictable way, the paper notes that the model can learn to use relative
positions as well as absolute ones. On the development set, learned positional embeddings gave
nearly identical results to the sinusoidal version (Table 3, row E), so the exact method is a
design choice rather than a requirement.

Hover over the grid to inspect individual sine/cosine values for the first 32 dimensions of the
base model's 512-dimensional encoding:

<div class="pe-explorer" data-pe-explorer>
<canvas width="760" height="340" role="img" aria-label="Heatmap of sinusoidal positional encodings for 40 positions and the first 32 of 512 dimensions. Blue shows negative values, pink shows positive values."></canvas>
<p class="pe-readout" data-pe-readout>Hover over the grid to inspect PE(pos, d).</p>
<div class="pe-legend">
  <span><span class="pe-swatch neg"></span>negative value (sin or cos &lt; 0)</span>
  <span><span class="pe-swatch pos"></span>positive value (&gt; 0)</span>
  <span>Rows near 0 oscillate faster; rows near 31 oscillate slower.</span>
</div>
</div>

## The full architecture

The Transformer keeps the classic encoder–decoder shape for translation: the encoder reads the
source sentence; the decoder generates the translation one token at a time.

```mermaid
flowchart TB
    subgraph ENC["Encoder × 6 layers"]
      E0["Source tokens"] --> E1["Token embeddings<br/>+ positional encoding"]
      E1 --> E2["Multi-head self-attention"]
      E2 --> E3["Add & LayerNorm"]
      E3 --> E4["Feed-forward network<br/>512 → 2048 → 512, ReLU"]
      E4 --> E5["Add & LayerNorm"]
    end
    subgraph DEC["Decoder × 6 layers"]
      D0["Output tokens so far<br/>(shifted right)"] --> D1["Token embeddings<br/>+ positional encoding"]
      D1 --> D2["Masked multi-head self-attention"]
      D2 --> D3["Add & LayerNorm"]
      D3 --> D4["Encoder–decoder attention<br/>Q from decoder, K and V from encoder"]
      D4 --> D5["Add & LayerNorm"]
      D5 --> D6["Feed-forward network<br/>512 → 2048 → 512, ReLU"]
      D6 --> D7["Add & LayerNorm"]
    end
    E5 --> D4
    D7 --> L["Linear layer + softmax"]
    L --> O["Probability of next token"]
```

Key pieces to explain in an interview:

| Piece | What it does |
| --- | --- |
| **Self-attention** | Lets each position gather information from all positions in the same sequence. |
| **Masked self-attention** | In the decoder, future positions are set to $-\infty$ before softmax, so their weight becomes 0. This preserves the left-to-right, autoregressive property. |
| **Encoder–decoder (cross) attention** | Queries come from the decoder; keys and values come from the encoder output. This is how the decoder looks at the source sentence. |
| **Add & LayerNorm** | Each sub-layer computes $\text{LayerNorm}(x + \text{Sublayer}(x))$. The residual $x$ gives information and gradients a shortcut; LayerNorm stabilises activation scale. |
| **Position-wise FFN** | A small fully connected network applied to each position separately: $\max(0, xW_1+b_1)W_2+b_2$. ReLU is the $\max(0,\cdot)$ elementwise operation. It adds nonlinearity. |
| **Linear + softmax** | Turns the decoder's final vector into a probability distribution over the vocabulary for the next token. |

The base model has $N = 6$ layers in both encoder and decoder, $d_{\text{model}} = 512$,
$d_{\text{ff}} = 2048$, $h = 8$ heads, and dropout $P_{\text{drop}} = 0.1$ (Table 3). The "big"
model doubles the width to $d_{\text{model}} = 1024$ with $h = 16$ heads, $d_{\text{ff}} = 4096$,
dropout 0.3, and has 213M parameters versus 65M for the base model.

## Training recipe

- **Data:** WMT 2014 English–German with about 4.5 million sentence pairs and a shared
  byte-pair-encoding vocabulary of about 37,000 tokens; WMT 2014 English–French with 36 million
  sentences and a 32,000 word-piece vocabulary (§5.1).
- **Hardware and time:** 8 NVIDIA P100 GPUs. Base model: 100,000 steps at about 0.4 seconds per
  step, about 12 hours. Big model: 300,000 steps at about 1 second per step, about 3.5 days
  (§5.2).
- **Optimiser:** Adam with $\beta_1 = 0.9$, $\beta_2 = 0.98$, $\epsilon = 10^{-9}$. The learning
  rate warms up linearly for the first 4,000 steps, then decays roughly like $1/\sqrt{\text{step}}$
  (§5.3, Equation 3):
  $$
  \text{lrate} = d_{\text{model}}^{-0.5} \cdot \min\!\left(\text{step\_num}^{-0.5},\; \text{step\_num} \cdot \text{warmup\_steps}^{-1.5}\right)
  $$
- **Regularisation:** residual dropout, attention dropout, and label smoothing of 0.1. Label
  smoothing softens the target distribution so the model does not become overconfident; the
  paper notes it worsens perplexity slightly but improves BLEU and accuracy (§5.4).
- **Inference:** average the last checkpoints (5 for base, 20 for big), use beam search with beam
  size 4 and length penalty 0.6, and stop early when possible (§6.1).

## Results: what changed

BLEU is a translation-quality score (roughly 0–100, higher is better) that compares a generated
translation with reference translations using overlapping word sequences and a length penalty.
It is the paper's main metric; it is useful for comparing systems on the same benchmark but does
not measure meaning or fluency perfectly.

| Model | Params | Train steps | EN–DE BLEU | EN–FR BLEU | Reported training cost (FLOPs) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Transformer (base) | 65M | 100K | 27.3 | 38.1 | $3.3 \times 10^{18}$ |
| Transformer (big) | 213M | 300K | **28.4** | **41.0** | $2.3 \times 10^{19}$ |

Sources: Table 2 and Table 3. Context from Table 2:

- On EN–DE, the previous best reported model, ConvS2S Ensemble, scored 26.36 BLEU. Transformer
  big at 28.4 is more than 2 BLEU higher, and even the base model at 27.3 beats all prior single
  models and ensembles in the table.
- On EN–FR, Transformer big at 41.0 was a new **single-model** state of the art. A prior ensemble
  (ConvS2S Ensemble) had reached 41.29, so read the abstract's claim carefully: it is specifically
  about single-model performance.
- "Training cost" in Table 2 is the paper's estimate from hardware time and sustained FLOPs; it
  is not the same thing as wall-clock time or inference cost.

Why this mattered beyond translation: replacing recurrence with attention gave a model that
trains in parallel on modern hardware, connects any two tokens in a constant number of sequential
operations, and scales with data and parameters. BERT (2018) used the encoder; GPT (2018) used
the decoder; both inherited this block.

## Complexity: the trade-off

From Table 1, where $n$ is sequence length, $d$ is representation dimension, $k$ is convolution
kernel size, and $r$ is a restricted-attention neighbourhood:

| Layer type | Complexity per layer | Sequential operations | Maximum path length |
| --- | --- | --- | --- |
| Self-attention | $O(n^2 \cdot d)$ | $O(1)$ | $O(1)$ |
| Recurrent | $O(n \cdot d^2)$ | $O(n)$ | $O(n)$ |
| Convolutional | $O(k \cdot n \cdot d^2)$ | $O(1)$ | $O(\log_k n)$ |
| Restricted self-attention | $O(r \cdot n \cdot d)$ | $O(1)$ | $O(n/r)$ |

What this means in plain language:

- **Parallelism:** self-attention does not wait for previous positions; an RNN does. That is why
  training can use GPUs much more effectively.
- **Short path:** any token reaches any other token in one attention step, whereas an RNN needs
  up to $n$ steps. This helps learning long-range dependencies.
- **Quadratic cost:** comparing every token with every other token means $n^2$ scores. For long
  sequences, $n^2$ grows quickly; self-attention is faster than an RNN when $n < d$, which was
  typical for the paper's machine-translation sequence lengths, not a universal guarantee.
  This quadratic bottleneck later motivated efficient attention and long-context research.

## Interview questions and answers

| Question | A strong answer should cover |
| --- | --- |
| Why replace RNNs with self-attention? | RNNs are sequential and have long information paths ($O(n)$ sequential operations, path length $O(n)$). Self-attention connects any pair in $O(1)$ sequential operations and path length $O(1)$, enabling GPU parallelism. Trade-off: $O(n^2 d)$ work in sequence length. |
| Write scaled dot-product attention and explain each term. | $\operatorname{softmax}(QK^\top/\sqrt{d_k})V$. Dot product scores query–key compatibility, scaling controls magnitude, softmax turns each row into a distribution, and multiplication by $V$ takes a weighted average of value vectors. |
| Why divide by $\sqrt{d_k}$? | If components are roughly independent with variance 1, the dot product of length $d_k$ has variance $d_k$. Large scores saturate softmax, where gradients are tiny; scaling keeps standard deviation around 1. |
| What are Q, K, and V intuitively? | Learned projections of the token embedding. Query is what the token looks for; key is the matching signal offered by each token; value is the content blended in. They are not hand-designed semantics. |
| Why multiple heads instead of one? | Different heads project into different subspaces and can capture different relations (local context, coreference, syntax). Concatenating them and applying $W^O$ lets the model combine those views at roughly the cost of one full-width head. |
| Why do you need positional encoding? | Self-attention is permutation-invariant without it: order is not represented. Sinusoidal encodings add a unique pattern of sin/cos values per position; learned embeddings worked nearly as well in Table 3. |
| How do the encoder and decoder differ? | Both have 6 layers of attention + FFN with residual/LayerNorm. The decoder adds masked self-attention (can't see future tokens) and encoder–decoder attention (queries from decoder, keys/values from encoder). |
| Why the FFN, residual connections, and LayerNorm? | FFN adds a nonlinear per-token transformation; residual connections let information and gradients bypass a sub-layer; LayerNorm stabilises activations for optimisation. |
| Where does the quadratic cost bite in production? | All-pairs attention costs $O(n^2 d)$ memory/time, so long contexts are expensive; this motivates efficient exact attention implementations, sparse/linear approximations, caching (KV cache), and chunking/retrieval instead of stuffing context. |
| What are common misconceptions? | Attention is not the only component (FFN, embeddings, residuals, LayerNorm are essential); "attention weights" are not a faithful explanation of reasoning; BLEU is a narrow metric; the paper is not a general LLM study, it is WMT translation. |

## Limitations and open questions

- **Quadratic attention:** $O(n^2 d)$ becomes expensive for long sequences; the paper itself
  mentions restricted neighbourhood attention as future work (§4).
- **Narrow evaluation:** two WMT 2014 translation benchmarks and a single main metric (BLEU).
  Results may not transfer automatically to other tasks, languages, or long-context settings.
- **Not the final LLM recipe:** modern LLMs often use a decoder-only architecture with changes
  such as pre-normalisation, RMSNorm, rotary position embeddings (RoPE), SwiGLU FFNs, and much
  larger training corpora.
- **Attention maps are not explanations:** the appendix shows interpretable-looking head
  patterns, but weights alone do not establish causal reasoning or trustworthiness.
- **Positional encoding choice:** sinusoidal and learned embeddings were close in the original
  experiments (Table 3, row E); later work explored relative and rotary alternatives.

## Related notes and sources

- [Lost in the Middle](../../notes/lost-in-the-middle.md) — why context position still matters even
  when the relevant text fits in the window.
- [AI Engineering: RAG and Agents](../../notes/ai-engineering/07_6-rag-and-agents.md) — applied
  retrieval and agent patterns that build on these ideas.
- [AI Engineering: Inference Optimization](../../notes/ai-engineering/10_9-inference-optimization.md)
  — where attention cost and KV caching matter in serving.
- [Interview preparation](../../notes/interview-preparation.md) — the broader framework for these
  answers.
- **Paper:** Vaswani et al., "Attention Is All You Need," NeurIPS 2017.
  [Proceedings PDF](https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf)
  · [arXiv](https://arxiv.org/abs/1706.03762)

*Illustrative values in the worked example and both interactive panels are hand-crafted for
teaching. Paper numbers and equations refer to the NeurIPS version: Equation (1), Equations
(2)–(3), §3.2–3.5, §5, and Tables 1–3.*
