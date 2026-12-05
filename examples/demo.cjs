'use strict';
const fs=require('node:fs'),path=require('node:path'),k=require('../index.cjs');
function walk(dir,prefix=''){let out={};for(const e of fs.readdirSync(dir,{withFileTypes:true})){const rel=prefix+e.name,p=path.join(dir,e.name);Object.assign(out,e.isDirectory()?walk(p,rel+'/'):{[rel]:fs.readFileSync(p,'utf8')})}return out}
(async()=>{const store=k.memoryStore(walk(path.join(__dirname,'campaign'))),gm=k.createCampaign(store,{validate:k.validateResources});
const initial=await k.recovery(store).open();console.log('Initial recovery:',initial.profile.name,initial.missing);
const r=await gm.run({roll:{raw:'I ask for permission.',key:'check',count:1,sides:20}});
const reply=r.dice[0]>=10?'The caretaker grants permission.':'The caretaker asks to see a permit.';
await gm.run({stage:{raw:'I ask for permission.',reply,changes:r.dice[0]>=10?[{path:['world','door'],value:'open'}]:[],memory:reply}});
await gm.run({confirm:{raw:'I ask for permission.',reply}});
const next=await k.recovery(store).open();console.log('Locked die:',r.dice[0],'\nAccepted reply:',reply,'\nState:',next.state.game.world,'\nHistory:',next.history.map(x=>x.path));console.log('Memory store only; nothing uploaded.');
})().catch(e=>{console.error(e);process.exitCode=1});
