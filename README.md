# MythKernel Lite · AI TRPG Framework

[![CI](https://github.com/Eladriel777/MythKernel-Lite-AI-TRPG-Framework/actions/workflows/test.yml/badge.svg)](https://github.com/Eladriel777/MythKernel-Lite-AI-TRPG-Framework/actions/workflows/test.yml) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue.svg)](LICENSE) ![Node.js 20+](https://img.shields.io/badge/Node.js-20%2B-43853d) ![Experimental](https://img.shields.io/badge/status-experimental-d4a45a)

**Deep recovery. Persistent worlds. More time at the table.**

A lightweight, model-agnostic AI Game Master (GM / DM) framework for long-running tabletop RPGs. It preserves adventure comprehension, rules knowledge, persistent memory and professional GM craft while reducing frequent orchestration, verification and retrieval work.

MythKernel Lite is a sibling of [MythKernel](https://github.com/Eladriel777/MythKernel-AI-TRPG-Framework), the more comprehensive reliability-oriented architecture. Both grow out of research and experience in long-running AI-hosted campaigns. Lite deliberately accepts the limitations of current LLMs and prioritizes the value of actual play relative to the time, attention, context and maintenance invested.

[中文介绍](docs/README.zh-CN.md) · [Architecture](docs/architecture.md) · [Start a campaign](docs/quick-start.md) · [Recovery](docs/recovery.md) · [GM practice](docs/game-mastering.md) · [Decisions](docs/decisions.md) · [Case studies](docs/case-studies.md)

## Why Lite?

An AI GM needs more than a memory database. It needs to understand the adventure, apply the rules, remember what happened, and host a compelling tabletop experience. Expensive safeguards can help, but they also consume the very context and time the game needs.

| Foundation | Lite approach |
| --- | --- |
| Adventure and world | Full legally usable source material; deep understanding and context-sensitive rereading |
| Rules and character abilities | Actual rules, versions and compatible supplements, available on demand |
| Persistent memory | Accepted dialogue, current state, independent character knowledge and significant GM-only continuity |
| Professional GM craft | Study and apply professional hosting, adjudication, characterization and literary technique |
| New sessions | Substantial independent recovery; full relevant original history and sources |
| Ordinary turns | Minimal candidate, dice and storage transactions; optional source lookup |

## Quick start

Run a completely synthetic example, without external models, API keys or dependency installation:

```sh
git clone https://github.com/Eladriel777/MythKernel-Lite-AI-TRPG-Framework.git
cd MythKernel-Lite-AI-TRPG-Framework
npm test
npm run demo
```

Node.js 20+ is recommended. The demo uses an in-memory store, exercises an actual random check and accepted reply, then recovers the resulting state. It does not upload anything or run an AI model.

To use Lite in a real campaign, create a separate **private** campaign repository, supply your own legally usable source material, and follow the [campaign setup guide](docs/quick-start.md). The GitHub connector adapter is designed for a tool-enabled chat environment; ordinary local chat without repository tools cannot automatically persist files. A generic store interface permits other integrations.

## Architecture

```mermaid
flowchart TD
    S[Full adventure, rules and GM study] --> R[Deep session recovery]
    H[(Accepted dialogue and current state)] --> R
    R --> G[GM understanding and professional judgment]
    P[Player input] --> G
    G --> D[Locked dice when needed]
    D --> G
    G --> C[Isolated proposed reply]
    C --> A[Actual accepted reply]
    A --> H
    G --> F[Learning and targeted correction]
    F --> S
    F --> H
```

The core is a dependency-free CommonJS module. It does not claim to enforce semantic truth, a full game ruleset, independent authorization or optimal literary judgment.

## Implemented components

- Exact-reply candidate selection and delayed confirmation; locked random dice; simple state patches and optional resource validation.
- Accepted game and side conversations with cross-references; segmented raw history; durable-memory notes committed with state.
- Fixed-revision recovery discovery, missing history/source reporting, continuous original-text delivery with optional byte verification.
- Optional exact Markdown section lookup and selected-file literal search; no vector infrastructure.
- In-memory test/demo store and GitHub connector adapter with private-repository default for writes.
- Complete design rationale, anonymized cases, professional GM practice, and a reusable campaign entry template.

## Which MythKernel?

| | [MythKernel](https://github.com/Eladriel777/MythKernel-AI-TRPG-Framework) | MythKernel Lite |
| --- | --- | --- |
| Main emphasis | Verifiable infrastructure and structured guarantees | Practical play and low frequent overhead |
| Storage | Event-sourced runtime with replay | Accepted raw history plus active state |
| Host | Independent host contracts | Ordinary tool-enabled agent, or custom store |
| Retrieval | Hybrid, perspective, temporal and dependency-aware | Direct source reading and optional narrow lookup |
| Rules | Partial deterministic adapters | GM adjudication, optional elementary validation |
| Recovery | Structured evidence and contracts | Deep independent learning and original history |
| Best fit | Developers researching and integrating rigorous agent systems | Players and builders who want a simple, adaptable AI GM |

Neither architecture guarantees excellent hosting merely through tests. Lite does not claim a measured order-of-magnitude improvement in token cost or real play latency.

## Documentation

[Agent entry](AGENTS.md) · [Setup](docs/quick-start.md) · [Architecture and API](docs/architecture.md) · [Recovery](docs/recovery.md) · [GM practice](docs/game-mastering.md) · [Long-term development](docs/maintenance.md) · [24 design decisions](docs/decisions.md) · [15 anonymized cases](docs/case-studies.md) · [Research transfer](docs/research.md) · [Contributing](CONTRIBUTING.md)

## Status and license

0.1.0 experimental. The mechanical implementation has been exercised with synthetic regressions; independent fresh-session comprehension, real provider integration, long-running play quality and token/latency improvements are not established by those tests. The GitHub adapter requires the documented connector methods and actual permissions. No private campaign data, actual player transcripts, commercial module text or third-party game assets are shipped. Apache-2.0 covers project-authored material, not external reference works. Bring your own legally usable sources.
