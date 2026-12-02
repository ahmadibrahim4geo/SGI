export function mixColor(first, second, fraction, shade=0){
  const a=parseInt(first.slice(1),16),b=parseInt(second.slice(1),16);
  const value=shift=>Math.round(Math.min(255,Math.max(0,(((a>>shift)&255)*(1-fraction)+((b>>shift)&255)*fraction)*(1+shade))));
  return '#'+[16,8,0].map(shift=>value(shift).toString(16).padStart(2,'0')).join('');
}
