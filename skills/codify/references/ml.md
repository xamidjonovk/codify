# Machine learning and deep learning

## Choose and verify

1. Identify the decision, prediction time, available inputs and cost of a miss
   versus a false alarm. Inspect the actual schema, samples, existing models,
   runtime, memory, latency, privacy and budget. Honor explicit choices and
   preserve compatible deployments. Resolve open technical choices yourself.
2. Choose the feasible path below. For build requests, implement it in the
   product and run a representative input through the full path. A shortlist
   alone is insufficient. Avoid adding training infrastructure for inference.
3. Compare with the current system or a simple baseline on the same cases and
   hardware. Add a more complex candidate only for a specific gap. Select on
   validation quality subject to resource limits. Prefer the simpler option
   when the difference is within noise.
4. Report the choice, data used, measured result, limitations and fallback.
   Separate a working smoke test from evidence of accuracy. If verification
   is blocked, say which input or permission would enable it.

| Available evidence | Feasible next step |
| --- | --- |
| No usable inputs or history | Implement known rules, manual review or an explicit insufficient-data result. Wire the input contract and test it with fixtures. Collect only the minimum missing evidence. |
| Live inputs or documents, no training set | Use deterministic processing or a permitted pretrained model with the right classes, language and input format. Check real examples when available. |
| Unlabeled observations | Use clustering, retrieval or anomaly scoring only if that answers the question. Route uncertain results for review. A score alone cannot establish fraud, churn or failure. |
| Few reliable labels | Reserve independent examples for evaluation. Try frozen features or a regularized baseline. Review informative errors before fine-tuning. |
| Representative labeled history | Check coverage, duplicates, class balance and label delay. Train a baseline and compare a suitable challenger within budget. |

Never turn synthetic fixtures, unreviewed predictions or missing outcomes into
ground truth. If no method can infer the requested target, preserve the useful
workflow and expose the gap. Do not substitute an unrelated public dataset.

## Validate and deploy

- [Split before fitting](https://scikit-learn.org/stable/common_pitfalls.html).
  Match deployment with time cutoffs, grouped entities or independent sites.
  Keep near duplicates together. Fit preprocessing, resampling and feature
  selection inside training folds. Use only information available at decision
  time. Tune thresholds and early stopping on validation, then evaluate once
  on an untouched test set where feasible.
- For neural models, start from compatible weights. Fine-tune only when reviewed
  examples cover the failure modes. Recheck quality after export or quantization.
  Measure end-to-end p95, throughput, peak memory and cost per useful result.
- Check code, data and weight licenses separately before use. Keep sensitive
  inputs inside approved boundaries. Version the data snapshot, split, seed,
  dependencies, preprocessing, weights and thresholds together. Test reload,
  invalid inputs and fallback. Monitor drift and delayed outcomes by slice.
  Roll back the full pipeline on regression.

## Tables and business decisions

Use these December 2026 examples as candidates. Recheck model cards, versions
and terms before adopting a new release. For images, see [vision](vision.md).

- **Prices and other numeric targets.** Start with a median or linear prediction.
  For nonlinear tabular relationships try XGBoost or LightGBM. Compare
  [CatBoost](https://catboost.ai/docs/en/features/categorical-features) for
  category-heavy data. Report MAE in business units by segment. On small labeled
  tables [TabPFN-3.5](https://github.com/PriorLabs/TabPFN) can use labeled
  context without gradient training. Its public weights have noncommercial terms.
- **Credit and insurance risk.** Compare an interpretable scorecard or logistic
  regression against boosting. Check calibration, subgroup errors and actual
  decision reasons with the responsible reviewer. [SHAP](https://shap.readthedocs.io/en/stable/)
  describes model contributions. It establishes neither causation nor compliance.
  Verify applicable requirements before automating consequential decisions.
- **Fraud.** With confirmed outcomes, compare rules and boosting using
  precision-recall, recall at review capacity and loss after false positives.
  With transaction history alone, try [Isolation Forest](https://scikit-learn.org/stable/modules/outlier_detection.html)
  for triage. Benchmark feature lookups as well as scoring under peak load.
- **Churn and leads.** Define the event and outcome window. Exclude incomplete
  windows and post-event fields. Compare logistic regression and boosting on
  future cohorts using lift at contact capacity and calibration. Estimate the
  benefit of outreach separately from churn probability.
- **Customer segments.** Scale features and choose a meaningful distance.
  Try [K-Means or HDBSCAN](https://scikit-learn.org/stable/modules/clustering.html)
  for compact groups or irregular groups with noise, respectively. Check
  stability and usefulness in the original features. [UMAP](https://umap-learn.readthedocs.io/en/latest/clustering.html)
  reduces dimensions and can introduce apparent gaps.

## Forecasts and sensors

- **Demand and inventory.** With history, compare seasonal naive forecasts
  against [StatsForecast](https://github.com/Nixtla/statsforecast) ETS or
  lagged boosting. For multiple related series or useful covariates, test
  pretrained [Chronos-3](https://github.com/amazon-science/chronos-forecasting)
  or [TimesFM 3.0](https://github.com/google-research/timesfm) without retraining.
  They still need observations. For CPU inference, try Chronos-3 Tiny or Mini.
  Both beat Chronos-2 on the authors' [forecast benchmarks](https://huggingface.co/amazon/chronos-3-small).
  Backtest at rolling cutoffs over the requested
  horizon. Measure MAE and interval coverage. Use only known future covariates.
- **Dynamic pricing.** A sales forecast under past prices cannot establish
  [price sensitivity](https://shap.readthedocs.io/en/latest/example_notebooks/overviews/Be%20careful%20when%20interpreting%20predictive%20models%20in%20search%20of%20causal%20insights.html).
  Require credible causal evidence or an authorized experiment before optimizing
  price. Keep business limits in code.
- **Equipment.** Start with engineering limits or rolling deviations. With
  normal history, test forecast residuals or an autoencoder. For labeled failure
  windows, compare feature-based boosting with a 1D CNN if waveform shape matters.
  Split by machine and time. Measure warning lead time, missed events and false
  alarms per machine-day. An unusual value alone cannot time a breakdown.

## Recommendations and search

- **Cold start.** Use eligible popular items if counts exist, otherwise curated
  or content-based results. With enough interactions, compare collaborative
  filtering with [two-tower retrieval](https://www.tensorflow.org/recommenders/examples/basic_retrieval).
  Train a [ranker](https://xgboost.readthedocs.io/en/stable/tutorials/learning_to_rank.html)
  only with meaningful relevance signals grouped by query or session. Check
  temporal Recall@K for retrieval and NDCG@K for ranking, including new users.
- **Semantic search and RAG.** Follow [access checks and lexical search](ai.md#evidence-and-limits)
  first. For vocabulary mismatch, compare hybrid retrieval using BGE-M3 or
  [Qwen3-Embedding](https://github.com/QwenLM/Qwen3-Embedding). Test reranking
  on the shortlist only if ordering is weak. Tune K against judged queries,
  language, latency and context budget. Check Uzbek Latin, Cyrillic and spelling
  variants when relevant. Without an authorized corpus, return no evidence.
