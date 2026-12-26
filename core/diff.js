export function unifiedDiff(before='',after='',path='file'){
  const a=before.split('\n'),b=after.split('\n');
  const dp=Array.from({length:a.length+1},()=>new Array(b.length+1).fill(0));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  const out=[`--- a/${path}`,`+++ b/${path}`];let i=0,j=0;
  while(i<a.length&&j<b.length){if(a[i]===b[j]){out.push(' '+a[i]);i++;j++;}else if(dp[i+1][j]>=dp[i][j+1]){out.push('-'+a[i++]);}else{out.push('+'+b[j++]);}}
  while(i<a.length)out.push('-'+a[i++]);while(j<b.length)out.push('+'+b[j++]);
  return out.join('\n');
}
export const diffStats=d=>({added:(d.match(/^\+(?!\+\+)/gm)||[]).length,removed:(d.match(/^-(?!--)/gm)||[]).length});
