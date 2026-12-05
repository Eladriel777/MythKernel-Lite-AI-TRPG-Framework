'use strict';
// MythKernel Lite: mechanical continuity helpers, not a rules engine or a trusted GM.
const copy=x=>JSON.parse(JSON.stringify(x));
const json=x=>JSON.stringify(x,null,2)+'\n';
const ok=(v,m)=>{if(!v)throw Error(m)};
const nonempty=x=>typeof x==='string'&&x.trim().length>0;
const own=(o,k)=>Object.hasOwn(o,k);
const safeKey=k=>typeof k==='string'&&k.length>0&&!['__proto__','prototype','constructor'].includes(k);
const segment=n=>'history/'+String(Math.floor((n-1)/40)+1).padStart(4,'0')+'.jsonl';
const blank=()=>({raw:null,dice:{},candidates:[],sideRecords:[]});
const defaults={state:'state.json',pending:'pending.json',memory:'memory.md',profile:'campaign.json'};
function patch(game,changes=[],validate=()=>{}){
  ok(Array.isArray(changes),'changes must be an array');let next=copy(game);
  for(const c of changes){
    ok(c&&Array.isArray(c.path)&&c.path.length&&c.path.every(k=>safeKey(k)||Number.isSafeInteger(k)&&k>=0),'invalid path');
    let a=next;for(const k of c.path.slice(0,-1)){ok(a&&typeof a==='object'&&own(a,k),'missing parent');a=a[k]}
    const k=c.path.at(-1);ok(a&&typeof a==='object','invalid parent');
    if(Array.isArray(a))ok(Number.isInteger(k)&&k>=0&&k<a.length,'replace existing array element or entire array');
    if(c.remove===true){ok(own(a,k)&&!Array.isArray(a),'invalid deletion');delete a[k]}
    else{ok(own(c,'value')&&c.value!==undefined,'missing value');a[k]=copy(c.value)}
  }
  validate(next);return next;
}
// Optional minimal conventions for d20-style games; not a comprehensive rule validator.
function validateResources(game){
  for(const a of Object.values(game.actors||{})){
    if(own(a,'hp')||own(a,'maxHp'))ok(Number.isFinite(a.hp)&&Number.isFinite(a.maxHp)&&a.hp>=0&&a.hp<=a.maxHp,'HP out of bounds');
    for(const v of Object.values(a.resources||{}))ok(Number.isFinite(v.current)&&Number.isFinite(v.max)&&v.current>=0&&v.current<=v.max,'resource out of bounds');
  }
}
function createCampaign(store,{validate=()=>{},random=Math.random}={}){
  const path=defaults;
  async function load(ref){const h=ref||await store.head(),[s,p]=await Promise.all([store.read(h,path.state),store.read(h,path.pending)]);return {ref:h,state:JSON.parse(s.content),pending:JSON.parse(p.content)}}
  function plan(state,pending,cmd={}){
    ok(state&&Number.isSafeInteger(state.nextRecord)&&state.nextRecord>=1&&state.game&&typeof state.game==='object','invalid campaign state');
    ok(pending&&Array.isArray(pending.candidates)&&pending.dice&&Array.isArray(pending.sideRecords),'invalid pending state');
    let s=copy(state),p=copy(pending);const records=[],notes=[],files={};let rolled;
    function record(kind,raw,reply,memory=''){const n=s.nextRecord++;records.push({n,kind,raw,reply,...(memory?{memory}:{})});if(memory)notes.push({n,memory});return records.at(-1)}
    if(cmd.side){const v=cmd.side;ok(nonempty(v.raw)&&nonempty(v.reply),'side conversation requires exact accepted texts');ok(v.memory===undefined||typeof v.memory==='string','invalid memory');const rec=record('side',v.raw,v.reply,v.memory);if(p.raw!==null){rec.relatedPendingInput=p.raw;p.sideRecords.push(rec.n)}}
    if(cmd.confirm){const v=cmd.confirm;ok(nonempty(v.raw)&&nonempty(v.reply),'confirm exact accepted texts');const ms=p.candidates.filter(c=>p.raw===v.raw&&c.reply===v.reply);ok(ms.length===1,'accepted candidate must match exactly');const c=ms[0];s.game=patch(s.game,c.changes,validate);const rec=record('game',v.raw,v.reply,c.memory);Object.assign(rec,{dice:copy(p.dice),changes:copy(c.changes),sideRecords:copy(p.sideRecords)});p=blank()}
    if(cmd.discard){const d=cmd.discard;ok(!cmd.confirm&&p.raw!==null&&p.raw===d.raw&&nonempty(d.reason),'discard requires explicit matching input and reason');ok(!Object.keys(p.dice).length,'resolve locked dice explicitly before discarding');p=blank()}
    if(cmd.roll||cmd.stage){
      const raw=cmd.roll?.raw??cmd.stage?.raw;ok(nonempty(raw)&&(p.raw===null||p.raw===raw),'resolve previous pending input first');p.raw=raw;
      if(cmd.roll){const r=cmd.roll;ok(safeKey(r.key)&&/^[a-zA-Z0-9_.:-]{1,100}$/.test(r.key)&&Number.isSafeInteger(r.count)&&r.count>=1&&r.count<=100&&Number.isSafeInteger(r.sides)&&r.sides>=2&&r.sides<=1000,'invalid dice');
        if(own(p.dice,r.key)){const d=p.dice[r.key];ok(d.count===r.count&&d.sides===r.sides,'cannot change locked dice parameters')}
        else{ok(!p.candidates.length,'cannot add dice after staging a candidate');p.dice[r.key]={count:r.count,sides:r.sides,values:Array.from({length:r.count},()=>{const x=random();ok(Number.isFinite(x)&&x>=0&&x<1,'invalid random sample');return 1+Math.floor(x*r.sides)})}}
        rolled=copy(p.dice[r.key].values);
      }
      if(cmd.stage){const c=cmd.stage;ok(c.raw===raw&&nonempty(c.reply),'stage full proposed reply');const changes=c.changes??[],memory=c.memory??'';ok(typeof memory==='string','invalid memory');patch(s.game,changes,validate);const row={reply:c.reply,changes:copy(changes),memory};const old=p.candidates.find(x=>x.reply===row.reply);if(old)ok(JSON.stringify(old)===JSON.stringify(row),'same reply has conflicting state');else p.candidates.push(row)}
    }
    if(records.length)files[path.state]=json(s);
    if(JSON.stringify(p)!==JSON.stringify(pending))files[path.pending]=json(p);
    return {state:s,pending:p,records,notes,files,rolled};
  }
  async function run(cmd={}){
    const a=await load();if(cmd.expectedRef!==undefined)ok(a.ref===cmd.expectedRef,'stale campaign revision');
    const p=plan(a.state,a.pending,cmd),files=p.files,groups=new Map();
    for(const r of p.records){const f=segment(r.n);if(!groups.has(f))groups.set(f,[]);groups.get(f).push(r)}
    for(const [f,rs] of groups){const first=rs[0].n;let old='';
      if((first-1)%40!==0){old=(await store.read(a.ref,f)).content;const tail=JSON.parse(old.trimEnd().split('\n').at(-1));ok(tail.n===first-1,'history tail mismatch')}
      files[f]=old+(old&&!old.endsWith('\n')?'\n':'')+rs.map(x=>JSON.stringify(x)).join('\n')+'\n';
    }
    if(p.notes.length){const old=(await store.read(a.ref,path.memory)).content;files[path.memory]=old+'\n'+p.notes.map(x=>'## Record '+x.n+'\n\n'+x.memory+'\n').join('\n')}
    const ref=Object.keys(files).length?await store.commit(a.ref,files,'Save campaign turn'):a.ref;
    return {ref,changed:ref!==a.ref,records:p.records.map(r=>r.n),candidates:p.pending.candidates.length,...(p.rolled?{dice:p.rolled}:{})};
  }
  return {load,plan,run,patch:(game,changes)=>patch(game,changes,validate)};
}
function seed(game,profile={}){
  ok(game&&typeof game==='object'&&!Array.isArray(game),'provide initial game state');
  return {[defaults.state]:json({nextRecord:1,game}),[defaults.pending]:json(blank()),[defaults.memory]:'# Long-term memory (GM only)\n',[defaults.profile]:json(profile)};
}
// In-memory reference store, deliberately not durable. A new store starts a new test.
function memoryStore(initial={}){
  let n=0;const revisions=new Map([['0',copy(initial)]]);
  return {head:async()=>String(n),read:async(ref,path)=>{const m=revisions.get(ref);ok(m&&own(m,path),'missing file: '+path);return {content:m[path],id:ref+':'+path}},
    list:async ref=>{const m=revisions.get(ref);ok(m,'unknown revision');return Object.keys(m).sort().map(path=>({path,bytes:utf8Bytes(m[path])}))},
    commit:async(expected,files)=>{ok(expected===String(n),'stale revision');const next={...revisions.get(expected),...copy(files)};revisions.set(String(++n),next);return String(n)}};
}
function utf8Bytes(s){let n=0;for(const c of s){const k=c.codePointAt(0);n+=k<=127?1:k<=2047?2:k<=65535?3:4}return n}
// GitHub connector adapter; no dependency, token or secret is bundled.
// Default: writes only to private repositories. Read-only source access can be public.
function githubStore(tools,repository,{branch='main',allowPublicSynthetic=false}={}){
  ok(/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository),'owner/repository required');
  const api=async suffix=>JSON.parse((await tools.mcp__GitHub__fetch({url:'https://api.github.com/repos/'+repository+(suffix?'/'+suffix:'')})).result.content);
  const head=async()=> (await api('branches/'+branch)).commit.sha;
  const read=async(ref,path)=>{const x=(await tools.mcp__GitHub__fetch_file({repository_full_name:repository,path,ref})).result;ok(x.encoding==='utf-8'&&!x.git_lfs_pointer,'text source required');return {content:x.content,id:x.sha}};
  const list=async ref=>{const x=await api('git/trees/'+ref+'?recursive=1');ok(!x.truncated,'incomplete file tree');return x.tree.filter(x=>x.type==='blob').map(x=>({path:x.path,bytes:x.size,id:x.sha}))};
  async function commit(expected,files,message){
    const meta=await api('');ok(meta.private===true||allowPublicSynthetic===true,'campaign writes require a private repository; public override only for synthetic data');
    const h=(await api('branches/'+branch)).commit;ok(h.sha===expected,'stale revision');
    const t=(await tools.mcp__GitHub__create_tree({repository_full_name:repository,base_tree_sha:h.commit.tree.sha,tree_elements:Object.entries(files).map(([path,content])=>({path,mode:'100644',type:'blob',content}))})).result.sha;
    const c=(await tools.mcp__GitHub__create_commit({repository_full_name:repository,parent_sha:expected,tree_sha:t,message})).result.sha;
    const u=await tools.mcp__GitHub__update_ref({repository_full_name:repository,branch_name:branch,sha:c,expected_sha:expected,force:false});ok(u.result.success,'commit not confirmed');return c;
  }
  return {head,read,list,commit};
}
function recovery(store){
  let cache;
  async function open(){
    const ref=await store.head(),[entries,s,p,prof]=await Promise.all([store.list(ref),store.read(ref,defaults.state),store.read(ref,defaults.pending),store.read(ref,defaults.profile)]);
    const state=JSON.parse(s.content),pending=JSON.parse(p.content),profile=JSON.parse(prof.content),map=new Map(entries.map(x=>[x.path,x]));ok(Number.isSafeInteger(state.nextRecord)&&state.nextRecord>=1,'invalid nextRecord');
    const expected=Array.from({length:Math.ceil((state.nextRecord-1)/40)},(_,i)=>segment(i*40+1));
    const history=entries.filter(x=>/^history\/\d+\.jsonl$/.test(x.path)).sort((a,b)=>a.path.localeCompare(b.path));
    const required=[defaults.memory,...(profile.requiredSources||[]),...(profile.priorHistory||[]),...(profile.gmStudy||[])];
    return {ref,state,pending,profile,history,missing:[...new Set([...expected,...required])].filter(p=>!map.has(p)),unexpectedHistory:history.filter(x=>!expected.includes(x.path)).map(x=>x.path),files:entries};
  }
  async function readPart(ref,path,offset=0,maxChars=6000,expectedBytes){
    ok(Number.isSafeInteger(offset)&&offset>=0&&Number.isSafeInteger(maxChars)&&maxChars>=2,'invalid range');
    if(!cache||cache.ref!==ref||cache.path!==path){const f=await store.read(ref,path);cache={...f,ref,path}}
    const b=cache.content;if(expectedBytes!==undefined)ok(utf8Bytes(b)===expectedBytes,'full-text byte count mismatch');
    ok(offset<=b.length&&!(offset>0&&offset<b.length&&/[\uD800-\uDBFF]/.test(b[offset-1])&&/[\uDC00-\uDFFF]/.test(b[offset])),'invalid character boundary');
    let end=Math.min(b.length,offset+maxChars);
    if(end<b.length){const newline=b.lastIndexOf('\n',end-1);if(newline>=offset)end=newline+1;else if(/[\uD800-\uDBFF]/.test(b[end-1])&&/[\uDC00-\uDFFF]/.test(b[end]))end--}
    return {path,ref,id:cache.id,offset,endOffset:end,nextOffset:end<b.length?end:null,done:end===b.length,content:b.slice(offset,end)};
  }
  return {open,readPart};
}
// Optional source navigation. Selected files only, no embedding or automatic full-repo scan.
function sources(store,ref){
  const cache=new Map(),get=path=>{if(!cache.has(path))cache.set(path,store.read(ref,path).catch(e=>{cache.delete(path);throw e}));return cache.get(path)};
  const norm=x=>x.trim().toLowerCase().replace(/\s+/g,' ');
  async function lookup(query,paths){
    ok(nonempty(query)&&Array.isArray(paths)&&paths.length,'provide title and selected files');const matches=[],errors=[];
    for(const path of [...new Set(paths)])try{
      const f=await get(path),lines=f.content.split('\n'),heads=[];
      for(let i=0;i<lines.length;i++){const m=/^(#{1,6})\s+(.+?)\s*$/.exec(lines[i]);if(m)heads.push({i,level:m[1].length,title:m[2]})}
      for(let j=0;j<heads.length;j++){const h=heads[j];if(norm(h.title)!==norm(query))continue;const next=heads.slice(j+1).find(x=>x.level<=h.level);matches.push({path,id:f.id,title:h.title,start:h.i+1,end:next?next.i:lines.length,content:lines.slice(h.i,next?.i).join('\n')})}
    }catch(e){errors.push({path,error:String(e)})}
    return {status:matches.length===1?'found':matches.length?'ambiguous':'not-found',matches,errors};
  }
  async function find(query,paths,{limit=20}={}){
    ok(nonempty(query)&&Array.isArray(paths)&&paths.length&&Number.isSafeInteger(limit)&&limit>0,'invalid query');
    const out=[],errors=[];let total=0;const q=query.toLowerCase();
    for(const path of [...new Set(paths)])try{const f=await get(path);f.content.split('\n').forEach((line,i)=>{const at=line.toLowerCase().indexOf(q);if(at<0)return;total++;if(out.length<limit)out.push({path,id:f.id,line:i+1,excerpt:line.slice(Math.max(0,at-90),at+q.length+90)})})}catch(e){errors.push({path,error:String(e)})}
    return {matches:out,total,limited:total>out.length,errors};
  }
  return {lookup,find,batch:queries=>Promise.all(queries.map(q=>lookup(q.title,q.paths)))};
}
module.exports={createCampaign,patch,validateResources,seed,blank,segment,memoryStore,githubStore,recovery,sources,utf8Bytes};
