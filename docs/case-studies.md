# Case studies: experience behind Lite

The following is an anonymized synthesis of observed issues and prior engineering experiments. No actual personal names, campaign dialogue, character details, adventure text, private URLs or record identifiers are included. The sibling framework's [15 published anonymized cases](https://github.com/Eladriel777/MythKernel-AI-TRPG-Framework/blob/main/docs/case-studies.md) provide deeper historical evidence. This selection explains why Lite makes different trade-offs, not measured fault rates or proof of improved behavior.

| Case | Observed issue or experiment | Lite response and residual limitation |
| --- | --- | --- |
| 01 Incomplete delivery | A long original history range was truncated and initially counted as completely read. | Continuous chunks, actual delivery and independent comprehension (L03–04). Transport checks cannot prove understanding. |
| 02 Stale directions | Navigation descriptions and historical instructions diverged from actual paths and present policy. | Simple navigation, historical scope labels, direct correction (L20, L24). |
| 03 Regenerated history | Repeated reply generation needed to select an earlier version without keeping later effects. | Isolated candidates, exact confirmation, locked dice (L10–11). Synthetic A/B tests demonstrate mechanics, not UI detection. |
| 04 Forgotten conversation | Early creative and rule decisions remained important after the visible context changed. | Complete original game and relevant side conversation; persistent memory, chronology (L03, L13). |
| 05 Authored opportunities | An adventure's optional clues and conditions were overlooked. | Complete source study and natural source-grounded correction (L05, L15). |
| 06 Incorrect rule version | Modern and older rules or creature entries could be conflated; full commercial text was not always available. | Explicit versions and source gaps, independent research (L06, L12). |
| 07 Full-text search failure | Search returned no matches for terms actually present in known files. | Selected-file search and direct reading, no assumption that zero means absent (L07–08). |
| 08 Temporal retrieval | Historical filtering and context budgets admitted invalid time provenance or understated serialized overhead in prior experiments. | Retain chronological source and facts; accept model judgment instead of default temporal retrieval engine (L21). |
| 09 Independent trust | A valid-looking self-reported gate was not evidence of independent execution. | Modest mechanical claims, no mandatory receipt or trusted host assumption (L02, L04, L22). |
| 10 Host cost | Repeated extensive work and calls interrupted even brief interactions; one observed set of twelve historical responses had a median around 165 seconds, including generation, tools and correction. | Reduce frequent work, retain full startup. Historical latency is not a controlled comparison or a measured Lite speedup (L18). |
| 11 Characters as functions | Play became excessively goal-directed and companions appeared primarily useful for completing tasks. | Human GM craft, individual perspective and natural interaction (L14, L16). |
| 12 Repetition and salience | Local feedback and specific recurring details risked becoming global templates or opposite restrictions. | Separate historical diagnostic cases from current positive guidance (L17). |
| 13 Restraint and richness | Attempts to restrain forced autonomy risked suppressing natural literary detail. | Distinguish artistic value and actual context from performative compliance (L16). |
| 14 Maintenance recursion | Additional maintenance, tests and checks were introduced to repair the maintenance machinery itself. | Direct local repair, high evidentiary threshold for complex frequent mechanisms (L20, L24). |
| 15 Recovery and actual play | Long startup work and heavy repeated context reconstruction reduced practical opportunities to play. | Keep necessary complete startup learning and remove unnecessary repeated machinery. The independent new-session and long-run effectiveness remain to be observed (L01, L03, L18). |

The 0.1.0 public implementation contains new synthetic regression tests for the supported mechanics. It has not replayed any private transcripts, measured a comparative token budget, or conducted a complete live model campaign evaluation. Cases are selected evidence; they do not supply a denominator for error rates. Use them to understand the rationale and diagnose real problems, not as recurring prompts for gameplay.
