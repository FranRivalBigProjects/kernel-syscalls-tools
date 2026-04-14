const res=document.getElementById('res');
function run(){
let txt=(document.getElementById('input').value||'').toLowerCase();
let val=document.getElementById('value').value;
let out='Analysis:\n';

if(txt.includes('syscall')) out+='- System call flow detected\n';
if(txt.includes('latency')) out+='- Latency impact\n';
if(txt.includes('schedule')) out+='- CPU scheduling behavior\n';
if(txt.includes('context')) out+='- Context switch overhead\n';
if(txt.includes('process')) out+='- Process state transitions\n';

if(val){
  out+='- Metric: '+val+'\n';
}

out+='- Analyze kernel interaction, scheduling, and performance\n';

res.innerText=out;
}