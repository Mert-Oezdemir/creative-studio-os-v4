#!/usr/bin/env node
import { readFileSync, existsSync, statSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve, relative, isAbsolute, sep } from "node:path";
import { PRESETS, makePlan, validate, handoff } from "./plan.mjs";
const [cmd,...args]=process.argv.slice(2);
const out=x=>console.log(JSON.stringify(x,null,2));
function readPlan(file){
 if(!file)throw Error("plan file required");
 if(statSync(file).size>1024*1024)throw Error("plan exceeds 1 MB");
 return JSON.parse(readFileSync(file,"utf8"));
}
try {
 if(cmd==="list")out(Object.keys(PRESETS));
 else if(cmd==="init")out(makePlan(args[0],args[1],args[2]??"vertical"));
 else if(cmd==="validate"){const errors=validate(readPlan(args[0]));out({ok:!errors.length,errors});if(errors.length)process.exitCode=1;}
 else if(cmd==="handoff")out(handoff(readPlan(args[0])));
 else if(cmd==="doctor"){
  const programs=["blender","ffmpeg","ffprobe"].map(name=>{
   const r=spawnSync(name,[name==="blender"?"--version":"-version"],{encoding:"utf8",timeout:8000,shell:false,windowsHide:true});
   return {name,available:r.status===0,version:r.status===0?r.stdout.split(/\r?\n/)[0]:null};
  });
  out({node:process.version,programs,cloud_access:"not checked",network_calls:false});
 } else {console.error("Usage: node tools/previs/cli.mjs list | init PRESET ID [vertical|horizontal] | validate PLAN.json | handoff PLAN.json | doctor");process.exitCode=2;}
} catch(e){console.error(e.message);process.exitCode=1;}
