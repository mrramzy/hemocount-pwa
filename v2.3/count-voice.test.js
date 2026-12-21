const assert=require('node:assert/strict'),{create,words}=require('./count-voice.js');
let spoken=[],cancelled=0,hidden=false,timers=new Map(),id=0;
class Utterance{constructor(text){this.text=text;}}
const synth={speaking:false,pending:false,paused:false,speak(u){spoken.push(u);},cancel(){cancelled++;}};
const voice=create({synth,Utterance,schedule(fn){const n=++id;timers.set(n,fn);return n;},unschedule(n){timers.delete(n);},isHidden:()=>hidden});
assert.equal(words(20),'twenty');assert.equal(words(100),'one hundred');assert.equal(words(2100),'two thousand one hundred');assert.equal(words(99999999),'ninety-nine million nine hundred ninety-nine thousand nine hundred ninety-nine');
assert.equal(words(-1),null);assert.equal(words(1.5),null);assert.equal(words('2100'),null);
assert.equal(voice.announce(9,100,10),false);assert.equal(voice.announce(10,100,0),false);
assert.equal(voice.announce(10,100,10),true);assert.equal(spoken[0].text,'Count, ten.');
// Simulate a native engine whose pending/speaking flags lag behind.
assert.equal(voice.announce(20,100,10),false);assert.equal(voice.announce(100,100,10),false);
assert.equal(spoken.length,1);spoken[0].onend();assert.equal(timers.size,0);assert.equal(spoken.length,1);
assert.equal(voice.announce(10,100,10),false);assert.equal(voice.announce(30,100,10),true);
const old=spoken[1];voice.cancel();assert.equal(cancelled,1);assert.equal(timers.size,0);
assert.equal(voice.announce(40,100,10),true);old.onend();assert.equal(voice.announce(50,100,10),false);
spoken[2].onerror();assert.equal(voice.announce(50,100,10),true);spoken[3].onend();
synth.pending=true;assert.equal(voice.announce(60,100,10),false);synth.pending=false;synth.speaking=true;assert.equal(voice.announce(60,100,10),false);synth.speaking=false;
hidden=true;assert.equal(voice.announce(60,100,10),false);hidden=false;
assert.equal(voice.announce(100,100,10),true);assert.equal(spoken.at(-1).text,'Count, one hundred.');
const timeout=[...timers.values()][0];timeout();assert.equal(cancelled,2);assert.equal(timers.size,0);assert.equal(spoken.length,5);
assert.equal(voice.announce(2100,2100,10,'retic-total'),true);assert.equal(spoken.at(-1).text,'Recorded R B C, two thousand one hundred.');voice.cancel();
synth.speak=()=>{throw Error('unavailable');};assert.equal(voice.announce(10,100,10),false);assert.equal(timers.size,0);
console.log('PASS exact spoken words; no queue or duplicate; pending/speaking race; cancel/stale callback; nonmilestones/off; hidden and timeout; native errors');
