# Research transfer

Lite inherits professional GM research and the reliability/memory research tradition of [MythKernel](https://github.com/Eladriel777/MythKernel-AI-TRPG-Framework/blob/main/docs/research-transfer.md). The following links are retained research starting points from that project's prior review; this release does not claim to have independently re-read or reproduced all papers or practitioner methods. Study original material in the appropriate scope, and distinguish ideas, experiments, and transfer to the current model.

## Professional GM craft

- Official [2024 Basic Rules](https://www.dndbeyond.com/sources/dnd/br-2024) are one example for tables using that ruleset. Use the actual applicable rules and editions.
- The Alexandrian: [Fiction–Mechanics Cycle](https://thealexandrian.net/wordpress/37976/roleplaying-games/art-of-rulings-part-3-the-fiction-mechanics-cycle), [Don't Prep Plots](https://thealexandrian.net/wordpress/4147/roleplaying-games/dont-prep-plots), [Pacing](https://thealexandrian.net/wordpress/31509/roleplaying-games/the-art-of-pacing), [Description Formulas](https://thealexandrian.net/wordpress/47328/roleplaying-games/random-gm-tip-description-formulas), [Roleplaying for the Beginning GM](https://thealexandrian.net/wordpress/52707/roleplaying-games/roleplaying-for-the-beginning-gm), [Narrating Outcome](https://thealexandrian.net/wordpress/38466/roleplaying-games/art-of-rulings-part-9-narrating-outcome), [Status Quo Design](https://thealexandrian.net/wordpress/42933/roleplaying-games/smart-prep-part-3-status-quo-design).
- Sly Flourish: [Building Situations](https://slyflourish.com/building_situations.html), [Narrative Combat](https://slyflourish.com/guide_to_narrative_combat.html).

Transfer: understand situations, not fixed plots; integrate fiction and mechanics; maintain clear meaningful choices, believable people, independent world causality, natural prose and pacing. Human practitioner advice is useful expertise, not a model benchmark.

## LLM reliability, memory and evaluation

- [Lost in the Middle](https://aclanthology.org/2024.tacl-1.9/): long context is not equivalent to reliable use of information.
- [When Can LLMs Actually Correct Their Own Mistakes?](https://aclanthology.org/2024.tacl-1.78/): distinguish correction with actual evidence from unaided self-evaluation.
- [AgentDojo](https://proceedings.neurips.cc/paper_files/paper/2024/hash/97091a5177d8dc64b1da8bf3e1f6fb54-Abstract-Datasets_and_Benchmarks_Track.html), [Effective harnesses](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents), [Harness engineering](https://openai.com/index/harness-engineering/): agent tools and constraints require real-world evaluation.
- [LongMemEval](https://proceedings.iclr.cc/paper_files/paper/2025/hash/d813d324dbf0598bbdc9c8e79740ed01-Abstract-Conference.html), [RAGChecker](https://proceedings.neurips.cc/paper_files/paper/2024/hash/27245589131d17368cccdfa990cbf16e-Abstract.html), [ARES](https://aclanthology.org/2024.naacl-long.20/): measure actual memory/retrieval behavior rather than infer it from architecture.
- [Human–AI interaction guidelines](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/), [Architecture Decision Records](https://martinfowler.com/bliki/ArchitectureDecisionRecord.html), [Idempotent APIs](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/): interaction cost, explicit rationale, and repeatable mechanical operations.

Transfer: use actual source text, preserve reliable state, lock repeated outcomes, make honest scoped claims, and validate actual player experience. Do not infer that every technique or published benchmark should be installed as a runtime mechanism. Only pursue additions when their actual benefits outweigh costs in the intended model and host environment.
