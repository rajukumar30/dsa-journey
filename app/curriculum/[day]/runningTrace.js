export function runningTrace(kind,a) {
 if(!a.length)return [{values:[],active:[],label:kind==='stock'?'No prices, so profit is 0.':kind==='ones'?'No values, so the longest streak is 0.':'Empty input: no prefix to process.'}];
 let sum=0,min=Infinity,max=-Infinity,best=0,streak=0,buy=0, buyAt=0;
 return a.map((x,i)=>{
  let label,active=[i];
  if(kind==='sum'){const previous=sum;sum+=x;label='i = '+i+': '+previous+' + ('+x+') = '+sum+'; write '+sum+' at index '+i+'.';}
  else if(kind==='bounds'){min=Math.min(min,x);max=Math.max(max,x);label='i = '+i+': after reading '+x+', min = '+min+' and max = '+max+'.';}
  else if(kind==='stock'){
   if(i===0){buy=x;label='i = 0: set the first buy price to '+x+'. No sell yet.';}
   else{active=[buyAt,i];const gain=x-buy;best=Math.max(best,gain);label='Sell i = '+i+' at '+x+'; cheapest earlier buy j = '+buyAt+' at '+buy+'; candidate = '+gain+'; best = '+best+'.';if(x<buy){buy=x;buyAt=i;label+=' Record this new low for later days.';}}
  }
  else{streak=x===1?streak+1:0;best=Math.max(best,streak);label='i = '+i+': read '+x+'; current streak = '+streak+'; best = '+best+'.';}
  return {values:a,active,label};
 });
}
