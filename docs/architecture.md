# Architecture and API

Lite puts professional GM judgment at the center. The mechanical core provides continuity, not a simulator of a world or a complete rulebook. A host may use any model or a human GM.

## State and storage

A campaign consists of four root files: state.json ({nextRecord,game}), pending.json ({raw,dice,candidates,sideRecords}), memory.md (GM-only continuity), and campaign.json (source and recovery navigation). Confirmed game and side messages are appended in 40-record JSONL segments history/0001.jsonl, history/0002.jsonl, etc. Each record contains n, kind, raw and reply; game records additionally preserve dice, changes, sideRecords and optional memory. Side records can refer to a pending input. Append order reflects actual persistence, so linked side conversations may precede their eventual accepted game record; use the links and actual conversation to recover chronology. Active state is authoritative for current mechanical values, subject to correction from actual evidence. Original transcripts remain the historical authority.

The store contract is asynchronous:

| Method | Result |
| --- | --- |
| head() | Current revision string |
| read(ref,path) | {content,id?} exact UTF-8 text at revision |
| list(ref) | Array of {path,bytes,id?} |
| commit(expected,files,message) | New revision, or throws on stale revision/failure |

commit must preserve unrelated files and atomically apply the supplied path-to-text mapping. GitHub adapter uses fixed head, tree, commit and a non-force expected-head ref update. It has no independent acceptance evidence or permission isolation beyond the actual host and connector. Its private-repository check protects ordinary writes from accidental public storage. Source reading is not limited to this adapter; binary originals require an appropriate viewer. In-memory store is a demo/reference adapter, not durable storage.

## Transactions

```js
const k = require('../index.cjs'); // from a local script
const store = k.memoryStore(k.seed({
  world: {location: "Market"},
  actors: {traveler: {hp: 8, maxHp: 8}}
}, {}));
const gm = k.createCampaign(store, {validate:k.validateResources});
const r = await gm.run({roll:{raw:"I climb.",key:"climb",count:1,sides:20}});
// Use r.dice[0] with the already established difficulty and modifiers.
// The following text is illustrative; a real GM must adjudicate it.
await gm.run({stage:{
  raw:"I climb.",reply:"<actual proposed reply>",changes:[],memory:""
}});
await gm.run({
  confirm:{raw:"I climb.",reply:"<actual accepted reply>"},
  stage:{raw:"I look around.",reply:"<next proposed reply>",changes:[]}
});
```

- load(ref?) returns exact state/pending at the requested or current revision.
- run takes expectedRef, confirm, roll, stage, side, discard. Use only needed fields. side is processed before confirm to associate accepted side conversations during the unresolved candidate; confirm then precedes new roll/stage. For multiple separate side records call separately. Do not include an unresolved staged side reply.
- A roll is persisted before its result is used. Repeating its key with the same dice parameters reuses the result; changed parameters and late dice after staging are rejected. For multiple required rolls before a candidate, make separate roll calls using distinct keys. Do not choose a branch of the fiction based on an unaccepted candidate.
- Stage can have empty changes; all real game dialogue still belongs in history. Different staged replies remain isolated. A matching accepted reply is required; use the real visible text, not automatically the latest version. Unresolved locked dice require a faithful resolution before discarding. A nonempty discard reason is required, but a discard without dice removes the pending data rather than making a canonical event.
- changes are arrays of {path:[keys or indices],value} or {path:[...],remove:true}; the patch root is game, not the state envelope. Array additions replace the whole array. Prototype keys and invalid parent paths are rejected. validateResources is optional and checks basic HP and resource bounds only. No rules interpreter, hidden-information validator or position engine is implied.
- plan(state,pending,cmd) is pure with respect to persistence, except for the injected random source; use it for isolated mechanical tests. It is not a substitute for committing a real locked roll. patch(game,changes) permits targeted correction under the validator.

## Reading and recovery

recovery(store).open() pins the revision, reads the profile/state/pending, discovers new segments and required-source paths, reports missing and unexpected paths. It does not prove that the GM actually read them. readPart(ref,path,offset,maxChars,expectedBytes?) returns an original text slice plus nextOffset/done; start at 0 and continue without gaps. maxChars is a transport chunk size, not a reading quota. Optional bytes match the file tree; a UTF-8 mismatch needs investigation. A single helper instance caches one text file; no cross-tool caching guarantee.

sources(store,ref).lookup(title,paths) returns matching exact Markdown heading sections and nested subsections with original text and location. Multiple matches remain ambiguous. find(query,paths,{limit}) returns literal matching lines and explicit errors or truncation; batch([{title,paths}]) shares per-file reads within the instance. It scans selected texts, not every file or a semantic corpus. Read full surrounding sections when needed. A missing match does not establish absence. Source tools may internally fetch large files; the GM can directly read precise ranges in its connector, or use its own index if that materially improves efficiency.

## Trust and limitations

The current framework relies on the agent to understand the game and provide actual accepted text. Randomness defaults to Math.random; injected deterministic randomness is for tests. It has no cryptographic independent randomness, automatic UI acceptance, autonomous world simulation, source-signing, historical replay engine or semantic memory isolation. Tools protect selected mechanical invariants and atomic persistence, not complete rules legality or narrative quality. Actual integration and future changes should be tested against the real host.
