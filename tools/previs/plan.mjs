// Local-only agent plan engine. No network or file writes.
export const PRESETS = {
  "orbit-product": {
    "brief": "Five-second product orbit",
    "shots": [
      [
        5,
        "Orbit around a stationary product",
        "orbit"
      ]
    ]
  },
  "corridor": {
    "brief": "Single continuous corridor tracking shot",
    "shots": [
      [
        5,
        "Follow proxy walking along corridor, transition toward side profile",
        "tracking"
      ]
    ]
  },
  "dialogue": {
    "brief": "Two-person dialogue continuity pilot",
    "shots": [
      [
        2,
        "Establish A left and B right",
        "static"
      ],
      [
        3,
        "A speaks, maintain eyeline and axis",
        "dolly"
      ],
      [
        3,
        "B responds, same axis",
        "static"
      ]
    ]
  },
  "camera-choreography": {
    "brief": "Three distinct camera moves",
    "shots": [
      [
        4,
        "Reveal product from side",
        "orbit"
      ],
      [
        4,
        "Rise to upper level",
        "crane"
      ],
      [
        4,
        "Move across set with controlled acceleration",
        "robo-arm"
      ]
    ]
  },
  "hypermotion": {
    "brief": "Beverage commercial animatic",
    "shots": [
      [
        2,
        "Fruit drop",
        "macro"
      ],
      [
        2,
        "Can rise",
        "dolly"
      ],
      [
        2,
        "Separate can segments",
        "orbit"
      ],
      [
        3,
        "Ice motion",
        "tracking"
      ],
      [
        3,
        "Fruit ring",
        "orbit"
      ],
      [
        3,
        "Centered hero product",
        "static"
      ]
    ]
  },
  "style-reuse": {
    "brief": "Same movement, replace visual layer only",
    "shots": [
      [
        3,
        "Reveal moving proxy",
        "tracking"
      ],
      [
        3,
        "Close product reveal",
        "orbit"
      ],
      [
        2,
        "Hold hero composition",
        "static"
      ]
    ]
  },
  "paper-collage": {
    "brief": "Educational paper collage short",
    "shots": [
      [
        3,
        "Hook, separate text layer",
        "static"
      ],
      [
        7,
        "Explain with one visual metaphor",
        "parallax"
      ],
      [
        5,
        "Closing question, separate text",
        "static"
      ]
    ]
  },
  "card-portal": {
    "brief": "Symbolic card reveal",
    "shots": [
      [
        3,
        "Show card",
        "static"
      ],
      [
        4,
        "Reveal symbol",
        "dolly"
      ],
      [
        3,
        "Hold final composition",
        "static"
      ]
    ]
  },
  "app-demo": {
    "brief": "Software demo using genuine UI capture",
    "shots": [
      [
        3,
        "Introduce problem",
        "static"
      ],
      [
        7,
        "Show actual UI screen recording",
        "static"
      ],
      [
        3,
        "Closing call to action",
        "static"
      ]
    ]
  }
};
export function makePlan(preset,id,orientation="vertical"){
  if(!Object.hasOwn(PRESETS,preset))throw Error("unknown preset");
  if(!/^[a-z0-9][a-z0-9-]{0,63}$/.test(id))throw Error("invalid project ID");
  if(!["vertical","horizontal"].includes(orientation))throw Error("invalid orientation");
  let t=0;const x=PRESETS[preset], shots=x.shots.map(([d,action,camera],i)=>{const start=t;t+=d;return {id:"S"+String(i+1).padStart(2,"0"),start_seconds:start,end_seconds:t,action,camera,visual:"Specify approved appearance",audio:"Specify audio or silence",route:"local"}});
  return {schema_version:2,project_id:id,preset,brief:x.brief,audience:"Specify audience",style:"Specify approved visual direction",format:{width:orientation==="vertical"?1080:1920,height:orientation==="vertical"?1920:1080,fps:24,duration_seconds:t},shots,references:[],generation:{surface:"web",model:null,resolution:null,variants:1,max_attempts:1,quoted_total_credits:null,maximum_credits:null,approved:false,submit:false},review:{status:"draft"}};
}

export function validate(p){
 const errors=[], ok=(v,m)=>{if(!v)errors.push(m)}, str=v=>typeof v==="string"&&v.trim().length>0, int=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
 if(!p||typeof p!=="object"||Array.isArray(p))return ["plan must be object"];
 ok(p.schema_version===2,"schema_version must be 2");ok(typeof p.project_id==="string"&&/^[a-z0-9][a-z0-9-]{0,63}$/.test(p.project_id),"invalid project_id");
 ok(Object.hasOwn(PRESETS,p.preset),"unknown preset");for(const k of ["brief","audience","style"])ok(str(p[k]),"missing "+k);
 const f=p.format||{};ok(int(f.width,64,4096)&&int(f.height,64,4096)&&f.width%2===0&&f.height%2===0,"invalid even dimensions");ok([24,25,30,60].includes(f.fps),"unsupported fps");ok(int(f.duration_seconds,1,120),"duration 1–120 seconds");
 let end=0,ids=new Set();
 ok(Array.isArray(p.shots)&&p.shots.length>0&&p.shots.length<=40,"shots must contain 1–40 entries");
 for(const s of Array.isArray(p.shots)?p.shots:[]){if(!s||typeof s!=="object"){errors.push("invalid shot");continue}ok(str(s.id)&&!ids.has(s.id),"duplicate/invalid shot id");ids.add(s.id);ok(int(s.start_seconds,0,120)&&s.start_seconds===end&&int(s.end_seconds,1,120)&&s.end_seconds>s.start_seconds,"non-contiguous shot "+s.id);end=s.end_seconds;for(const k of ["action","visual","audio"])ok(str(s[k]),"missing "+k+" "+s.id);ok(["orbit","tracking","static","dolly","crane","robo-arm","macro","parallax"].includes(s.camera),"unsupported camera "+s.id);ok(["local","higgsfield"].includes(s.route),"invalid route "+s.id)}
 ok(end===f.duration_seconds,"timeline duration mismatch");
 const seen=new Set();ok(Array.isArray(p.references),"references must be array");
 for(const r of Array.isArray(p.references)?p.references:[]){if(!r||typeof r!=="object"){errors.push("invalid reference");continue}ok(str(r.id)&&!seen.has(r.id),"invalid/duplicate reference id");seen.add(r.id);ok(["motion","appearance","style","audio","ui"].includes(r.role),"invalid reference role");ok(str(r.path)&&/^[A-Za-z0-9_./-]+$/.test(r.path)&&!r.path.startsWith("/")&&r.path.split("/").every(x=>x&&x!=="."&&x!==".."),"unsafe reference path");ok(str(r.rights),"missing rights");ok(typeof r.approved_for_upload==="boolean","missing explicit upload flag")}
 const g=p.generation||{};ok(g.surface==="web","only manual web handoff supported");ok(int(g.variants,1,4)&&int(g.max_attempts,1,10),"invalid attempts/variants");ok(g.submit===false,"automatic submit forbidden");ok(typeof g.approved==="boolean","approval flag required");
 for(const k of ["quoted_total_credits","maximum_credits"])ok(g[k]===null||typeof g[k]==="number"&&Number.isFinite(g[k])&&g[k]>=0,"invalid "+k);
 if(g.approved){ok(str(g.model)&&str(g.resolution)&&str(g.approved_at)&&str(g.approval_record),"approval requires model, resolution, time, record");ok(g.quoted_total_credits!==null&&g.maximum_credits!==null&&g.quoted_total_credits<=g.maximum_credits,"budget absent or exceeded");ok(Array.isArray(p.references)&&p.references.some(r=>r?.role==="motion"&&r.approved_for_upload===true),"approved motion reference required");ok(Array.isArray(p.references)&&p.references.every(r=>r?.approved_for_upload===true),"all supplied references require upload approval");}
 return errors;
}

export function handoff(p){
 const e=validate(p);if(e.length)throw Error(e.join("; "));
 const cloud=p.shots.filter(s=>s.route==="higgsfield");
 const prompt=["Use the attached approved motion reference for camera path, timing, framing, and object motion. Use approved appearance/style references for visual identity only. Preserve shot order as closely as possible. No unplanned cuts; no geometry or identity drift. Keep text/logos for local compositing.","Visual direction: "+p.style,"Timeline (seconds):",...p.shots.map(s=>s.start_seconds+"–"+s.end_seconds+" | "+s.camera+" | "+s.action+" | "+s.visual+" | "+s.audio)].join("\n");
 return {project_id:p.project_id,stage:"local-plan-only",format:p.format,shots:p.shots,cloud_shot_ids:cloud.map(s=>s.id),prompt,reference_roles:p.references.map(r=>({id:r.id,role:r.role,path:r.path,approved_for_upload:r.approved_for_upload})),approval_recorded:p.generation.approved,upload_or_submit:false,next:["Inspect local animatic and reference rights","Reconfirm current web price and model support","Obtain explicit file/destination and spend approval","Manually submit only approved shot; never auto-submit","Inspect result, record actual credits, finish locally"]};
}
