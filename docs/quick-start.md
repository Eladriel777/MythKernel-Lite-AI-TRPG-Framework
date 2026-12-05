# Start a campaign

## Try the demo

Run npm test and npm run demo from the public repository. The example has original fictional data and an in-memory store. No AI provider is invoked.

## Real campaign using a private GitHub repository

Create an independent private repository and initialize its main branch. Do not fork a live campaign into public visibility. Copy the framework's index.cjs, the GM entry template at [examples/campaign/AGENTS.md](../examples/campaign/AGENTS.md), and relevant professional docs from this repository. Replace the synthetic example with your own initial state and source files; a copy of [examples/campaign](../examples/campaign/) illustrates the file layout. Keep source licenses and version notes. For a new adventure, store its complete legally usable original text and original page layouts or maps where needed, not just a summary.

Create state.json, pending.json, memory.md and campaign.json via seed(game,profile) or the example format. The initial state is a JSON object containing nextRecord and game. Game is system-neutral; choose fields for time, scene, actors, inventory, relationships, individual knowledge, obligations, GM-only continuity, and active module. The optional validateResources helper expects game.actors entries with hp/maxHp and resources current/max; use your own validator for a different schema. The profile identifies currentModule, requiredSources, priorHistory and gmStudy arrays of actual relative paths. Maintain a source index and explicit table decisions in your campaign. Required source lists are discovery aids, not ceilings on learning.

For a tool-enabled GitHub chat, the current adapter expects connector methods with the signatures used in index.cjs. Read the code from your private campaign at a verified revision and instantiate it inside the actual JS tool environment. Example (requires tools exposing those GitHub methods):

```js
const repository = "YOUR-OWNER/YOUR-PRIVATE-CAMPAIGN";
const h = JSON.parse((await tools.mcp__GitHub__fetch({
  url: "https://api.github.com/repos/" + repository + "/branches/main"
})).result.content).commit.sha;
const f = (await tools.mcp__GitHub__fetch_file({
  repository_full_name: repository, path: "index.cjs", ref: h
})).result;
const mod = {exports:{}};
new Function("module", "exports", f.content)(mod, mod.exports);
const k = mod.exports;
const store = k.githubStore(tools, repository);
const recovered = await k.recovery(store).open();
text(recovered);
```

The adapter defaults to private-repository writes; do not enable its public synthetic-data override for actual play. A separate GitHub account or connector installation may require explicit authorization. Host environments differ; adapt to actual methods, permissions and output limits. The adapter uses Git tree/commit/ref updates; it does not authenticate what a user selected in the chat UI. For another host implement the four-method store contract in [architecture](architecture.md).

## Conduct the session

Tell the GM to continue the private campaign. It should read the campaign entry, perform [full recovery](recovery.md), learn the complete adventure, the applicable rules and historical play, and form its understanding of the current scene. Supply actual choices and missing materials if requested. Routine play should feel like a tabletop game, not a technical audit.

When a meaningful check needs a die, have the GM call run({roll:{raw,key,count,sides}}), persist the result before narrating, then stage the actual proposed reply and any state changes. For a non-rolling turn only stage. At the next real continuation confirm the exact accepted prior player input and reply, optionally combine the next candidate in one transaction. A separately selected side conversation can be saved without accepting an unresolved game candidate. Details and code samples in [architecture](architecture.md).

## Existing campaigns

Keep original raw transcripts, decisions, source documents, state, and unresolved outcomes. Import a faithful current baseline into the generic game object after the player authorizes the migration; record the source and actual selected or discarded pending outcome separately. Use the original history as priorHistory, then append new records normally. If a pending result or locked die cannot be resolved faithfully, ask for the actual selection. Do not synthesize a historical event or roll to make the import convenient. The public framework does not contain a format-specific migration converter.

Use the private campaign repository as the durable store. Retain prior adventures when changing the active module and update campaign.json and its source index. Maintain a private backup as appropriate. No infrastructure in this repository guarantees that a model will invoke tools or recover a chat UI's selected text automatically.
