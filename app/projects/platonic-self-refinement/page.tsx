import Latex from "react-latex-next"

import { DistillArticle } from "@/components/distill-article"

import {
  AccuracyByFamily,
  Examples,
  IclGapClosed,
  InstructVsBase,
  LayerSweep,
  MlpReadout,
  OverallImprovement,
  PatchPositions,
  RankSweep,
  ReadoutAlignment,
  RescuedVsCorrupted,
} from "./charts"
import { LayerReadoutFigure } from "./layer-readout"
import { TransformsFigure } from "./transforms"
import { postMetadata } from "@/lib/seo"

export const metadata = postMetadata({
  slug: "platonic-self-refinement",
  title: "Platonic Self-Refinement",
  description: "What do in-context learning and a rotation have in common?",
  image: "/og/platonic-self-refinement.jpg",
  imageAlt: "Watercolor illustration of two lightbulb characters facing each other, one glowing and tangled in wire, the other dim and calm",
})

const toc = [
  { id: "introduction", title: "Background" },
  { id: "platos-key", title: "Plato's Key and multi-view nuisance", depth: 3 as const },
  { id: "dropping-the-second-model", title: "Dropping the second model", depth: 3 as const },
  { id: "methods", title: "Methods" },
  { id: "results", title: "Results" },
  { id: "final-remarks", title: "Final remarks" },
]

export default function PlatonicSelfRefinement() {
  return (
    <DistillArticle
      title="Platonic Self-Refinement"
      published="December 2026"
      subtitle="What do in-context learning and a rotation have in common?"
      hero={{
        src: "/optimized/thumbnails/platonic-self-refinement.webp",
        alt: "Watercolor illustration of two lightbulb characters facing each other, one glowing and tangled in wire, the other dim and calm",
        width: 1024,
        height: 1024,
      }}
      links={[
        {
          href: "https://github.com/ludocomito/platonic-self-refinement",
          label: "GitHub",
          kind: "github",
        },
      ]}
      toc={toc}
    >
      <p>
        If you ask Qwen2.5-7B directly to finish the sentence:
      </p>

      <blockquote>"Ho Chi Minh holds a citizenship from"</blockquote>

      <p>
        It replies: <strong>
          <em>which country?</em>
        </strong>
      </p>

      <p>
        Now show the exact same model three unrelated examples of the same relation first, without touching a single
        weight, and ask again. It answers:{" "}
        <strong>
          <em>Vietnam.</em>
        </strong>
      </p>

      <p>
        Across 2,000 factual prompts from CounterFact, three in-context examples nearly triple Qwen's accuracy, from{" "}
        <strong>16.2%</strong> to <strong>47.4%</strong>. Those three lines teach the model nothing about Ho Chi Minh.
        The facts are already inside its weights (what recent work calls <strong>dark memories</strong>), hidden behind
        a mismatch between how the model encodes a cold 0-shot prompt and how its later layers read facts out.
      </p>

      <p>
        In this post, I show that most of that in-context learning (ICL) jump can be distilled into{" "}
        <strong>a single rigid rotation</strong>, computed with one SVD and patched into one hidden layer during a normal
        0-shot forward pass. You need no second model, no gradient updates, and no examples in the prompt at test time.
      </p>

      <OverallImprovement />

      <h2 id="introduction">Background</h2>

      <h3 id="platos-key">Plato's Key and multi-view nuisance</h3>
      <p>
        The{" "}
        <a href="https://arxiv.org/abs/2405.07987" target="_blank" rel="noopener noreferrer">
          Platonic Representation Hypothesis
        </a>{" "}
        (Huh et al., 2024) showed that neural networks trained on different data and architectures converge toward
        similar internal geometries. <strong>
          <a href="https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key" target="_blank" rel="noopener noreferrer">
            Plato's Key
          </a>
        </strong>{" "}
        (Hazy Research, Nov 2026) turned that observation
        into a working intervention: if a donor model and a recipient model share the same entity geometry up to a
        rotation, you can fit one closed-form Procrustes rotation between them. Patching a rotated key from the donor
        into the recipient's forward pass triggers the recipient to recover dark memories it misses on its own.
      </p>

      <p>
        In parallel, <strong>
          <a href="https://arxiv.org/html/2611.41696v1" target="_blank" rel="noopener noreferrer">
            Platonic JEPAs and Platonic Reasoning
          </a>
        </strong>{" "}
        (Balestriero &amp; LeCun, 2026) gave a
        helpful mental model for <em>why</em> a single forward pass misses what a model knows. Any internal
        representation mixes two things: an invariant <strong>world/entity signal</strong> tied to the underlying fact,
        and <strong>view-dependent nuisance</strong> caused by phrasing, framing, or context. If you observe the same
        underlying fact under multiple views, the invariant signal stays put while the framing nuisance changes.
      </p>

      <h3 id="dropping-the-second-model">Dropping the second model</h3>
      <p>
        Cross-model Plato's Key has an obvious catch: you have to run <strong>two models</strong> at test time. That
        raised a simple question for me: <strong>do you actually need a second model?</strong>
      </p>

      <p>
        Put Balestriero &amp; LeCun's multi-view framing next to Plato's Key, and the answer is clear. In cross-model
        Plato's Key, two different architectures give you two views of the same fact. Inside a <em>single</em> model,
        you can get two views simply by changing the prompt:
      </p>

      <ol className="psd-numbers">
        <li>
          <strong>The noisy view (0-shot):</strong> You ask the model cold (
          <em>"Ho Chi Minh holds a citizenship from"</em>). Trained to continue arbitrary web text, a raw prompt carries
          heavy framing nuisance, so the model hedges (<em>"which country?"</em>) or stalls with filler (
          <em>"the..."</em>).
        </li>
        <li>
          <strong>The clean view (3-shot ICL):</strong> You prepend three examples to the <em>exact same model</em>.
          Those examples strip away the framing nuisance and snap the hidden state into a clean readout frame, nearly
          tripling recall with zero weight changes.
        </li>
      </ol>

      <p>
        Balestriero &amp; LeCun explain <em>what</em> separates those two states (two views of the same fact, one noisy
        and one clean), while Plato's Key supplies the <em>tool</em> to connect them (a single Procrustes rotation).
        Where cross-model Plato's Key aligns <strong>Model A → Model B</strong>,{" "}
        <strong>Platonic Self-Refinement</strong> turns that geometry inward to align{" "}
        <strong>Model A (0-shot) → Model A (3-shot ICL)</strong>. Fit the rotation once on training facts, then apply
        it at test time with zero extra prompt tokens.
      </p>

      <h2 id="methods">Methods</h2>

      <h3 id="setup">Setup and the unseen-relation audit</h3>
      <p>
        All main experiments use <strong>CounterFact</strong> (<code>azhx/counterfact</code>), filtered to relations
        with at least 150 facts (<strong>31 relations</strong>, split strictly by subject: 15,445 train, 1,000 val,
        2,000 test). Accuracy is exact greedy first-token match.
      </p>

      <p>
        If you fit a linear map on all 31 relations and test on those same relations, a high-dimensional map can cheat
        by learning relation-specific answer priors (pushing every citizenship prompt toward common countries). To rule
        that out, I split the 31 relations into <strong>4 disjoint folds</strong>. Every test prompt is evaluated with a
        map fit <em>only</em> on the other three folds, so the map has{" "}
        <strong>never seen the test subject and never seen the test relation</strong>. I also track accuracy on{" "}
        <strong>rare answers</strong> (outside the top-3 per relation) and the count of{" "}
        <strong>unique correct answers</strong>.
      </p>

      <p>I test four open 7B models across three families, plus an instruction-tuned version:</p>
      <ul className="psd-bullets">
        <li>
          <strong>Qwen</strong> (<code>Qwen/Qwen2.5-7B</code>, 28 layers, patched at L18)
        </li>
        <li>
          <strong>Falcon</strong> (<code>tiiuae/Falcon3-7B-Base</code>, 28 layers, patched at L18)
        </li>
        <li>
          <strong>OLMo</strong> (<code>allenai/OLMo-2-1124-7B</code>, 32 layers, patched at L17)
        </li>
        <li>
          <strong>Qwen-Instruct</strong> (<code>Qwen/Qwen2.5-7B-Instruct</code>, 28 layers, patched at L18), tested
          both on raw completion prompts and wrapped in its chat template with a concise factual system prompt.
        </li>
      </ul>

      <h3 id="patching">Patching the final prompt token</h3>
      <p>
        One early surprise was <em>where</em> to patch. Take the running example. There are two natural places in the
        prompt to swap in a hidden state:
      </p>

      <PatchPositions />

      <p>
        The model reads left to right, so at <strong>A</strong> it has seen <em>Ho Chi Minh</em> but not yet{" "}
        <em>holds a citizenship from</em>. That state can encode who Ho Chi Minh is, but not which fact about him is
        being asked. <strong>B</strong> is the first position where the model has read both the subject and the
        relation, and its state is what becomes the next word.
      </p>

      <p>
        To tell the two apart, I ran an oracle test. Run the 3-shot prompt, copy its hidden state at A or at B, and
        paste it into the 0-shot run at the same position. No map is involved, so this is the best any map could do at
        that spot. On Qwen's 2,000 test prompts, each position at the layer that worked best for it:
      </p>

      <div className="psd-scroll">
        <table className="psd-oracle">
          <thead>
            <tr>
              <th>Pasted into the 0-shot run</th>
              <th>Accuracy</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Nothing (plain 0-shot)</td>
              <td>16.2%</td>
            </tr>
            <tr>
              <td>
                3-shot state at <strong>A</strong>, the last subject token (L12)
              </td>
              <td>17.0%</td>
            </tr>
            <tr className="psd-oracle-hit">
              <td>3-shot state at B, the final prompt token (L23)</td>
              <td>48.5%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Pasting at the subject barely moves accuracy. Pasting a single vector at the final token recovers the whole ICL
        gain. So the part of the examples' effect you can transplant lives where the model forms its answer, not in its
        representation of the entity. Every map in this post is therefore fit and applied at the final prompt token. For
        this prompt, the rotated state at <em>from</em> (L18; <a href="#layer">Which layer matters?</a> explains why not deeper)
        is enough: Qwen answers <em>"Vietnam. He is a Vietnamese"</em> instead of <em>"which country?"</em>.
      </p>

      <h3 id="fitting">Fitting the rotation (and three simple controls)</h3>
      <p>
        On training facts where 3-shot ICL answers correctly (7,451 facts for Qwen), I collect paired final-token hidden
        states at the patch layer: one from the 0-shot prompt (<Latex>{`$z_0$`}</Latex>) and one from the 3-shot ICL
        prompt (<Latex>{`$z_{\\text{ICL}}$`}</Latex>).
      </p>

      <ol className="psd-numbers">
        <li>
          <strong>Full orthogonal rotation:</strong> Find the single rigid rotation matrix <Latex>{`$R$`}</Latex>{" "}
          (solved in closed form with one SVD of the cross-covariance between centered 0-shot and 3-shot states) plus a
          single global scale <Latex>{`$s$`}</Latex> matching their overall spread. At test time, given a 0-shot hidden
          state <Latex>{`$h$`}</Latex>, you center it, rotate it, rescale, and shift to the ICL mean:
          <Latex>{`$$\\hat{h} = \\mu_{\\text{ICL}} + s \\cdot (h - \\mu_0) R^\\top$$`}</Latex>
          Drop <Latex>{`$\\hat{h}$`}</Latex> back into the residual stream at that one layer and let the rest of the
          model run normally.
        </li>
        <li>
          <strong>Mean shift (steering baseline):</strong> Skip the rotation and just add the constant difference
          between the two cloud means (<Latex>{`$\\hat{h} = h + \\mu_{\\text{ICL}} - \\mu_0$`}</Latex>). This tests
          standard 1D activation steering. (A <strong>shuffled-pair control</strong> that keeps this mean shift while
          scrambling fact pairings collapses Qwen's accuracy to <strong>1.5%</strong>, confirming exact pairing is doing
          the work.)
        </li>
        <li>
          <strong>
            Rank-<Latex>{`$k$`}</Latex> subspace rotation:
          </strong>{" "}
          To see how many dimensions actually need to move, I restrict the rotation to only the top-
          <Latex>{`$k$`}</Latex> shared principal directions and leave every other direction untouched. At{" "}
          <Latex>{`$k = 0$`}</Latex> this is a pure mean shift; at full rank it is the full rotation.
        </li>
        <li>
          <strong>Downstream block freezing:</strong> Because the patch only touches the final token at L18, every
          earlier token is identical between 0-shot and rotated runs. Freezing any downstream attention or MLP block
          (L19 to L27) back to its cached 0-shot output cleanly measures how much that block contributes to the rescue.
        </li>
      </ol>

      <TransformsFigure />

      <h2 id="results">Results</h2>

      <h3 id="doubles-recall">One rotation roughly doubles 0-shot recall</h3>
      <p>
        Across all three model families, patching the single self-refinement rotation at one mid-to-late layer (L18 for
        Qwen and Falcon, L17 for OLMo) lifts unseen-relation 0-shot recall sharply, with zero examples in the prompt:
      </p>

      <AccuracyByFamily />

      <p>
        Across Qwen, Falcon, OLMo, and raw-prompt Qwen-Instruct, the rotation roughly doubles 0-shot accuracy and brings
        every model much closer to its 3-shot ICL ceiling, with zero in-context examples.
      </p>

      <p>
        To check that the map is retrieving real facts and isn't leaning on popular answers, I also checked rare answers
        and answer diversity. On Qwen, accuracy on rare (non-top-3) answers more than doubles and the count of unique
        facts recalled nearly catches up to 3-shot ICL, with Falcon and raw-prompt Qwen-Instruct showing the same jump.
      </p>

      <h3 id="rotation-vs-mean-shift">Rotation closes twice as much of the gap as a mean shift</h3>
      <p>
        You might wonder if a full rotation is overkill. What if in-context learning simply adds a single "be factual"
        steering vector?
      </p>

      <IclGapClosed />

      <p>
        A pure mean shift gets you roughly a quarter of the way to 3-shot ICL. Adding the orthogonal rotation roughly
        doubles that across every family. A constant shift helps, while rotating the space depending on the input does
        the heavier lifting.
      </p>

      <h3 id="qualitative">What do predictions look like?</h3>
      <p>Looking at actual greedy continuations on Qwen (L18, unseen relations) shows what the rotation fixes:</p>

      <Examples />

      <p>
        Most rescues fix hesitation: the model stops echoing questions or hedging with filler and outputs the entity
        directly. A smaller, more interesting slice flips a genuinely wrong guess (like <em>Pininfarina</em> or{" "}
        <em>Lund</em>) into the right entity (<em>Fiat</em> or <em>Stockholm</em>). When the rotation does break a fact
        the model already knew, it is often a granularity slip, like turning <em>Munich</em> into <em>Germany</em> or{" "}
        <em>Cardiff</em> into <em>Wales</em>.
      </p>

      <RescuedVsCorrupted />

      <p>
        Across all four models, the tradeoff is heavily lopsided: the rotation rescues more than an order of magnitude
        more facts than it breaks.
      </p>

      <h3 id="layer">Which layer matters?</h3>
      <p>If you sweep the patch layer across Qwen, you see why choosing the right depth matters so much:</p>

      <LayerSweep metric="acc" />

      <LayerSweep metric="col" />

      <p>
        Too early (L12 to L15), and the model hasn't finished assembling the factual query yet, so the lift is small.
        Unseen-relation recall peaks right around L18 to L20. If you patch deeper at L23, maps fit on <em>seen</em>{" "}
        relations keep matching 3-shot ICL with low corruption, while <em>unseen-relation</em> maps lose accuracy and
        their corruption climbs sharply. Past that mid-to-late sweet spot, representations specialize into
        relation-specific geometry, so rotating there overfits to the training relations (the same pattern holds on
        Falcon and OLMo). That is why I patch at L18 (L17 on OLMo) everywhere else: deep enough to drive readout, early
        enough to generalize across unseen relations.
      </p>

      <p>Here is what that sweep looks like for a single prompt:</p>

      <LayerReadoutFigure />

      <h3 id="instruction-tuning">Instruction tuning already does most of this rotation</h3>
      <p>
        Testing <strong>Qwen-Instruct</strong> alongside its base twin turned up one of the coolest findings of the
        project:
      </p>

      <InstructVsBase />

      <p>
        Without its chat template, Qwen-Instruct looks almost identical to the base model: weak 0-shot recall, and a
        large lift from the rotation. Wrap the exact same prompts in the chat template, and 0-shot jumps immediately
        past the rotated base model, leaving very little headroom for the rotation to add.
      </p>

      <p>
        That suggests a concrete hypothesis:{" "}
        <strong>
          when triggered by the chat template, instruction tuning already performs much of this mid-layer rotation
          natively.
        </strong>
      </p>

      <p>
        To test that, I compared Qwen and Qwen-Instruct at the downstream{" "}
        <strong>readout layer (~88% depth, L24)</strong> before and after rotating <em>only</em> the base model with its
        own 0-shot → ICL map (never touching Qwen-Instruct during fitting):
      </p>

      <ReadoutAlignment />

      <p>
        All three similarity metrics jump noticeably once you rotate the base model. Rotating a base model toward its own
        3-shot states pulls its readout layer directly toward its instruction-tuned twin.
      </p>

      <h3 id="mechanism">Inside the mechanism</h3>
      <p>Two simple questions help unpack what the rotation is actually doing inside the model.</p>

      <p>
        <strong>1. Does the rotation need to move the whole hidden state, or just a few directions?</strong> Instead of
        rotating the entire hidden vector, I rotate only its top <Latex>{`$k$`}</Latex> directions and leave the rest
        untouched (<Latex>{`$k = 0$`}</Latex> is a plain mean shift; full rank is the full rotation).
      </p>

      <RankSweep />

      <p>
        In all three <strong>base models</strong>, accuracy climbs slowly all the way to full rank. Even rotating 512
        directions recovers only about three-quarters of the gain, showing that the gap between 0-shot and 3-shot is
        spread across the entire hidden state. <strong>Qwen-Instruct (chat)</strong> behaves completely differently: it
        peaks at just 64 directions (45.2% vs. 43.3% for the full rotation), and rotating more directions adds noise.
        That matches the <a href="#instruction-tuning">chat-template result</a> above: instruction tuning has already done the broad
        realignment, leaving only a small, low-dimensional adjustment.
      </p>

      <p>
        <strong>2. After the rotation at L18, which part of the model actually retrieves the answer?</strong> After
        applying the rotation at L18, I test each later block (L19 to L27) by <em>freezing</em> it, forcing that block
        to output whatever it would have output in the plain 0-shot run. If freezing a block wipes out the rotation's
        gain, that block was doing the readout.
      </p>

      <MlpReadout />

      <p>
        The split is stark: freezing all downstream <strong>MLPs</strong> (L19 to L27) destroys <strong>94%</strong> of
        the gain, while freezing all downstream <strong>attention</strong> blocks costs only <strong>5%</strong>. Later
        MLPs (especially L19 through L25) do almost all of the readout. If you picture transformer MLPs as key-value
        memories, rotating the state at L18 simply re-aims the query so those later MLPs fire on the fact already stored
        in their weights.
      </p>

      <h2 id="final-remarks">Final remarks</h2>
      <ul className="psd-bullets">
        <li>
          <strong>Plato's Key works inside a single model.</strong> Aligning a model's 0-shot states to its own 3-shot
          ICL states with one closed-form rotation recovers a large share of the ICL recall gain on completely unseen
          relations and subjects, rescuing far more facts than it breaks.
        </li>
        <li>
          <strong>Rotation beats 1D steering.</strong> Mean shift closes only about a quarter of the gap, rigid rotation
          roughly doubles it, and base models need the full high-dimensional rotation.
        </li>
        <li>
          <strong>Instruction tuning looks partly like a built-in rotation.</strong> Under its chat template,
          Qwen-Instruct gains little from full rotation (and peaks at rank 64), while self-rotating the <em>base</em>{" "}
          model pushes its readout layer measurably closer to Qwen-Instruct.
        </li>
        <li>
          <strong>Downstream MLPs read out the rescued fact</strong>, carrying almost the entire gain while downstream
          attention contributes almost nothing.
        </li>
      </ul>

      <p>
        <strong>Caveats to keep in mind:</strong> Most rescued misses in base models fix hedges or filler alongside a
        smaller set of genuine wrong-entity flips. A map fit on declarative CounterFact completions also helps on PopQA
        exact-prefix recall for base Qwen, yet it does not transfer out of the box to different QA prompt formats like
        TriviaQA unless you fit on matching prompts. Finally, a single static rotation still leaves part of the 3-shot
        ICL gap unclosed, and all runs are single-seed on 7B models (with OLMo and chat-template Qwen-Instruct metrics
        parsed from stdout logs, and the chat sweep stopping at L22).
      </p>

      <p>
        <strong>What I want to test next:</strong> A first interesting direction would be studying how this apporach transfers to other types of tasks and datasets. We've seen it working to improve recall in a QA setting, but it may hold for math or reasoning capabilities. A second compelling direction would be testing this same framework with other modalities, such as the biological domain, where PLMs have already shown ICL capabilities.
      </p>
    </DistillArticle>
  )
}
