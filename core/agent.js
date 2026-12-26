import {unifiedDiff} from './diff.js';
export const SYSTEM_PROMPT=`You are FreeClaudeCode, a free Claude-Code-style coding agent (not affiliated with Anthropic).
Modes: plan = explain steps only, never propose edits/commands. build = you may propose actions.
To propose an action, emit a fenced block:
\`\`\`action
{"type":"edit_file","path":"src/app.js","content":"<full new content>"}
\`\`\`
or {"type":"run_command","command":"npm test"} or {"type":"read_file","path":"README.md"}.
Every edit/command needs human approval. Be concise and honest about limits.`;
export function parseActions(text){
  const actions=[];const re=/```action\s*\n([\s\S]*?)```/g;let m;
  while((m=re.exec(text))){try{const a=JSON.parse(m[1]);if(['edit_file','run_command','read_file'].includes(a.type))actions.push(a);}catch{}}
  return actions;
}
export class Agent{
  constructor({provider,mode='build',readFileFn=()=>''}={}){this.provider=provider;this.mode=mode;this.readFileFn=readFileFn;this.history=[{role:'system',content:SYSTEM_PROMPT}];}
  setMode(mode){if(!['plan','build'].includes(mode))throw new Error('mode must be plan or build');this.mode=mode;}
  async send(userText,context=''){
    const prompt=`[mode: ${this.mode}]${context?`\nProject context:\n${context}`:''}\n\n${userText}`;
    this.history.push({role:'user',content:prompt});
    const reply=await this.provider.chat(this.history);
    this.history.push({role:'assistant',content:reply});
    let actions=this.mode==='plan'?[]:parseActions(reply);
    actions=actions.map(a=>a.type==='edit_file'?{...a,status:'pending-approval',diff:unifiedDiff(safeRead(this.readFileFn,a.path),a.content||'',a.path)}:{...a,status:'pending-approval'});
    return {reply,actions,mode:this.mode};
  }
}
function safeRead(fn,p){try{return fn(p);}catch{return '';}}
