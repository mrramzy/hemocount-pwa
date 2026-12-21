/* One-way, single-flight announcement of a committed cell-count snapshot.
   This module has NO reference to the session, counts, UI or input handlers. */
const HemoCountVoice=(()=>{
 const ones=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
 const tens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
 const labels={diff:'Count',plt:'Platelets',neub:'Square count','retic-field':'Reticulocytes','retic-total':'Recorded R B C','retic-direct':'R B C count',marrow:'Count',fluid:'Count',custom:'Count'};
 function words(n){
   if(!Number.isSafeInteger(n)||n<0||n>999999999)return null;
   if(n<20)return ones[n];
   if(n<100)return tens[Math.floor(n/10)]+(n%10?'-'+ones[n%10]:'');
   for(const [factor,name] of [[1000000,'million'],[1000,'thousand'],[100,'hundred']]){
     if(n>=factor)return words(Math.floor(n/factor))+' '+name+(n%factor?' '+words(n%factor):'');
   }
 }
 function create({synth,Utterance,schedule=setTimeout,unschedule=clearTimeout,isHidden=()=>false}={}){
   let active=null,last=null;
   function release(token){if(active!==token)return false;active=null;if(token.timer!=null)unschedule(token.timer);return true;}
   function cancel(){
     const token=active;last=null;if(!token||!release(token))return;
     try{synth.cancel();}catch{}
   }
   function announce(total,goal,interval,scope='diff'){
     if(![10,25,50].includes(interval)||!Number.isSafeInteger(total)||total<=0||(total%interval!==0&&total!==goal)||!Object.hasOwn(labels,scope)||isHidden()||!synth||typeof Utterance!=='function')return false;
     const value=words(total),key=scope+':'+total;
     if(value===null||active||last===key)return false;
     try{
       // Browser flags can lag behind speak(). The local token is acquired
       // synchronously and is retained until the matching end/error.
       if(synth.speaking||synth.pending||synth.paused)return false;
       const utterance=new Utterance(labels[scope]+', '+value+'.');
       utterance.lang='en-US';utterance.rate=1;utterance.pitch=1;
       const token={utterance,timer:null};
       active=token;last=key;
       utterance.onend=utterance.onerror=()=>release(token);
       // A stalled native engine is cancelled, never retried or re-queued.
       token.timer=schedule(()=>{if(active===token)cancel();},8000);
       try{synth.speak(utterance);}catch{release(token);last=null;return false;}
       return true;
     }catch{if(active)cancel();return false;}
   }
   return {announce,cancel};
 }
 return {create,words};
})();
if(typeof module!=='undefined')module.exports=HemoCountVoice;
