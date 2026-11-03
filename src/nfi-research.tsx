import { ImageFigure, ArrowUpRight } from "./design-components";
import { sitePath } from "./site-path";

const evidence = (file: string) => sitePath(`/nfi-research/${file}`);

export function NfiResearch() {
  return <>
    <section className="implementation-note nfi-evaluation" id="rag-testing" aria-labelledby="rag-testing-heading">
      <p className="eyebrow">Research update · November 2026</p>
      <h2 id="rag-testing-heading">Better answers start before the prompt.</h2>
      <p>Testing exposed scrambled PDF reading order and incorrect section labels. I directed fixes to extraction, headings and table handling, then compared recursive and semantic chunking. In a single-paper pilot, recursive retrieval ranked evidence better on several measures; semantic retrieval covered slightly more.</p>
      <p className="nfi-evaluation-method">Single-paper research pilot · 18 answerable questions · assistant-checked labels awaiting human review. Retrieval coverage is not answer accuracy.</p>
      <details className="nfi-research-details"><summary>Inspect the retrieval pipeline, benchmark and sources</summary>
      <div className="nfi-research-flow" aria-label="Evidence pipeline">
        {["Read the PDF in order", "Preserve sections + pages", "Retrieve prose + tables", "Measure evidence coverage"].map((step, i) => <div key={step}><span>0{i + 1}</span><strong>{step}</strong></div>)}
      </div>
      <div className="nfi-research-columns">
        <div><h3>What changed</h3><p>Content-stream extraction, repeated-margin cleanup and scientific heading breadcrumbs preserve the paper’s structure. Page-bounded parent passages retain context around small searchable chunks. A separate, guarded table channel adds numeric evidence without rewriting the prose chunks.</p></div>
        <div><h3>What the tests showed</h3><p>The parser matched all 41 reference headings in this pilot. Recursive chunking ranked evidence better on several metrics; semantic chunking covered slightly more evidence after parent expansion. Neither configuration won on every measure.</p></div>
      </div>
      <div className="nfi-evaluation-table-wrap"><table className="nfi-evaluation-table">
        <caption>Single-paper pilot · 18 answerable questions · same extraction pipeline</caption>
        <thead><tr><th scope="col">Measure</th><th scope="col">Recursive</th><th scope="col">Semantic</th></tr></thead>
        <tbody>
          <tr><th scope="row">Child evidence Recall@5</th><td>0.653</td><td>0.662</td></tr>
          <tr><th scope="row">Ranking quality · nDCG@5</th><td>0.583</td><td>0.540</td></tr>
          <tr><th scope="row">Parent-context evidence Recall@5</th><td>0.723</td><td>0.751</td></tr>
          <tr><th scope="row">Texts embedded</th><td>119</td><td>643</td></tr>
          <tr><th scope="row">Embedding time in this run</th><td>0.780 s</td><td>3.875 s</td></tr>
        </tbody>
      </table></div>
      <div className="nfi-evaluation-scope"><strong>One paper, with explicit limits.</strong><p>24 assistant-checked questions: 18 answerable and 6 unsupported controls. Human label review is pending. This run measures retrieval, not refusal or answer accuracy. It uses a local index; the production database was not accessed. Earlier-run deltas are withheld because labels or metric definitions changed.</p></div>
      <details className="nfi-research-details"><summary>A separate evidence-search service</summary><p>I also directed an AI-assisted workbook-to-RAG implementation that preserves findings, caveats and source links across 1,264 evidence rows in 69 sections. REST and MCP interfaces support search, evidence dossiers and verification queues. Optional generated answers are withheld when citations are missing or unknown.</p><p>On its separate 30-query, section-labelled regression set, recorded hit@1 was 90% and hit@5 was 100%. These corpus-derived checks measure relevant-section retrieval, not scientific correctness. The documented suite contains 98 tests; live paid generation and downloaded dense embeddings were not tested in that revision.</p></details>
      <div className="nfi-evaluation-links"><a className="text-link" href={evidence("rag-benchmark.txt")}>Read the retrieval benchmark <ArrowUpRight size={18}/></a><a className="text-link" href={evidence("rag-case-study.txt")}>Read the parser decisions <ArrowUpRight size={18}/></a></div>
      </details>
    </section>

    <section className="implementation-note nfi-evaluation" id="model-training" aria-labelledby="model-training-heading">
      <p className="eyebrow">Model training · Research prototype</p>
      <h2 id="model-training-heading">Can aroma predict preference?</h2>
      <p>I framed the product question and directed AI-assisted data discovery, implementation and evaluation. The latest experiment trains a regularised multinomial logistic-regression model on six published aroma measurements to classify Cheddar products as Dislike, General or Favorite.</p>
      <div className="nfi-model-score">
        <div><span className="eyebrow">Nested product holdouts</span><strong>24 <small>/ 27</small></strong><p>correct classifications · 88.9%</p></div>
        <div><span className="eyebrow">Class-prior baseline</span><strong>14 <small>/ 27</small></strong><p>correct classifications · 51.9%</p></div>
      </div>
      <p className="nfi-evaluation-method">Recorded 3 November 2026. Same 27-product development study; no new products were added. This follow-up correctly classified one more product than the original fixed-penalty model.</p>
      <p className="nfi-evaluation-method">Exploratory research on one published study, without independent validation or production scoring. Whole-product holdouts keep the test product out of fitting and preprocessing.</p>
      <details className="nfi-research-details"><summary>Inspect the training method, limitations and earlier experiments</summary>
      <div className="nfi-research-columns">
        <div><h3>Six measured inputs</h3><p>Fruity, nutty, acidity aroma, caramel, milky and rancid panel means. These are sensory intensities, not consumer-liking scores. The model learns product categories; its probabilities do not estimate the percentage of people who will like a cheese.</p></div>
        <div><h3>Keep the test product unseen</h3><p>Each outer fold holds out a whole product. Standardisation and penalty selection use only the training products. An inner holdout loop selects among three penalties using log loss. Tests check gradients, probabilities and exclusion of held-out data.</p></div>
      </div>
      <div className="nfi-evaluation-table-wrap"><table className="nfi-evaluation-table">
        <caption>Saved evaluations · higher is better except log loss</caption>
        <thead><tr><th scope="col">Configuration</th><th scope="col">Correct</th><th scope="col">Balanced accuracy</th><th scope="col">Log loss ↓</th></tr></thead>
        <tbody><tr><th scope="row">Class-prior baseline</th><td>14 / 27</td><td>33.3%</td><td>1.106</td></tr><tr><th scope="row">Original fixed penalty</th><td>23 / 27</td><td>79.4%</td><td>0.391</td></tr><tr><th scope="row">Nested penalty selection</th><td>24 / 27</td><td>84.9%</td><td>0.281</td></tr></tbody>
      </table></div>
      <div className="nfi-evaluation-scope"><strong>Promising within one study. External validation is next.</strong><p>The source contains 27 Cheddar products and consumer evidence from 152 young adults in China. Rounded product means and a shared study population limit generalisation. Further development followed inspection of the original results. No independent validation, production scoring or recipe optimisation is claimed.</p></div>
      <p className="nfi-evaluation-method">Data: Wang et al., <a href="https://doi.org/10.3168/jds.2025-27504" target="_blank" rel="noreferrer">Cheddar sensory analysis and consumer preference</a>, Table 3 (CC BY 4.0); labels cross-checked against supplement S2. Scores above are our recorded evaluations, not the paper’s reported model accuracy.</p>
      <div className="nfi-evaluation-links"><a className="text-link" href={evidence("aroma-original.txt")}>Original experiment <ArrowUpRight size={18}/></a><a className="text-link" href={evidence("aroma-continued.txt")}>Nested training report <ArrowUpRight size={18}/></a><a className="text-link" href={evidence("aroma-metrics.json")}>Inspect recorded metrics <ArrowUpRight size={18}/></a></div>
      <details className="nfi-research-details"><summary>What earlier experiments taught me</summary><p>The first mozzarella experiment had 1,284 ratings but only eight distinct products. The mean baseline outperformed ridge and ordinal regression on whole-product holdouts. More ratings did not substitute for more independent products.</p><p>A separate 30-sample Cheddar chemistry experiment achieved mean absolute error of 8.60 versus 13.73 for its baseline. Its aggregate taste-score units and dataset are different from the aroma classifier above; the results are not combined.</p><ImageFigure src="/images/nfi/cheddar-benchmark-report.jpg" alt="Original Cheddar chemistry report comparing mean baseline, ordinary linear regression and nested ridge on 30 sample holdouts." caption="Actual local research report. This earlier chemistry regression is a separate experiment from the 27-product aroma classifier."/></details>
      <div className="nfi-research-columns"><div><h3>From research to a usable workflow</h3><p>Reusable tasting workbooks connect formulations, batches, sensory measurements and anonymous ratings. Validation catches broken joins, duplicates and out-of-range scores. Training exports require reviewed provenance and measurements taken before outcomes.</p></div><div><h3>The deployment decision</h3><p>The app’s informational panel remains “Awaiting validated model.” Existing scoring stays unchanged. The next step is independently evaluated Cheddar products with compatible measurements, followed by a frozen-model evaluation before integration.</p></div></div>
      </details>
    </section>
  </>;
}
