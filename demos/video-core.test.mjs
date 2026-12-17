import test from 'node:test';
import assert from 'node:assert/strict';
import {parseCaptions,selectSegments,mergeRanges,parseTime} from './video-core.mjs';
test('VTT and SRT timestamps',()=>{assert.equal(parseTime('00:01:02,500'),62.5);assert.ok(Number.isNaN(parseTime('00:99:00')));assert.deepEqual(parseCaptions('WEBVTT\n\n00:00:01.000 --> 00:00:04.000\nHello world'),[{start:1,end:4,text:'Hello world'}])});
test('Whisper JSON filters invalid times and sorts',()=>{assert.deepEqual(parseCaptions(JSON.stringify({segments:[{start:5,end:9,text:'B'},{start:1,end:2,text:'A'},{start:3,end:2,text:'bad'}]})).map(x=>x.text),['A','B'])});
test('keyword matching and clip cap',()=>{const s=[{start:1,end:2,text:'Security review'},{start:3,end:4,text:'SECURITY update'},{start:5,end:6,text:'Other'}];assert.equal(selectSegments(s,'security',1).length,1);assert.equal(selectSegments(s,'security').length,2);assert.throws(()=>selectSegments(s,''))});
test('overlapping clips merged without double counting',()=>{assert.deepEqual(mergeRanges([{start:4,end:8},{start:1,end:5},{start:10,end:11}]),[{start:1,end:8},{start:10,end:11}])});


test('caption time parser rejects invalid or non-finite timestamps',()=>{
  for(const value of [null,42,'1.5:02','00:01.2:03','9'.repeat(400)+':00:00','00:00:60']){
    assert.ok(Number.isNaN(parseTime(value)));
  }
  assert.equal(parseTime('02:30.500'),150.5);
  assert.equal(parseTime('120:00:00'),432000);
});
