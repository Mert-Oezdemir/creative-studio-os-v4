import test from "node:test";
import assert from "node:assert/strict";
import { PRESETS, makePlan, validate, handoff } from "./plan.mjs";
for(const name of Object.keys(PRESETS))test(name,()=>{
 const p=makePlan(name,"demo");assert.deepEqual(validate(p),[]);
 assert.equal(handoff(p).upload_or_submit,false);
 assert.equal(p.shots.at(-1).end_seconds,p.format.duration_seconds);
});
test("invalid preset and id",()=>{assert.throws(()=>makePlan("missing","demo"));assert.throws(()=>makePlan("orbit-product","../unsafe"));});
test("reject gap, duplicate, invalid format",()=>{
 const p=makePlan("dialogue","demo");p.shots[1].start_seconds=3;p.shots[1].id=p.shots[0].id;p.format.width=101;
 assert.ok(validate(p).length>=3);
});
test("reject auto submit and incomplete approval",()=>{
 const p=makePlan("orbit-product","demo");p.generation.submit=true;assert.ok(validate(p).length);p.generation.submit=false;p.generation.approved=true;assert.ok(validate(p).length);
});
test("reject unsafe reference path",()=>{
 const p=makePlan("orbit-product","demo");p.references=[{id:"motion",role:"motion",path:"../secret.mp4",rights:"unknown",approved_for_upload:false}];assert.ok(validate(p).length);
});
test("recorded approval never submits",()=>{
 const p=makePlan("orbit-product","demo");p.references=[{id:"motion",role:"motion",path:"local/previs.mp4",rights:"owner-created",approved_for_upload:true}];Object.assign(p.generation,{model:"verified UI model",resolution:"720p",quoted_total_credits:20,maximum_credits:20,approved:true,approved_at:"2026-12-02T00:00:00Z",approval_record:"example-only"});assert.deepEqual(validate(p),[]);assert.equal(handoff(p).upload_or_submit,false);p.generation.quoted_total_credits=21;assert.ok(validate(p).length);
});
