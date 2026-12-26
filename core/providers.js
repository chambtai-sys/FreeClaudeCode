// Free routes only. No Anthropic bypass, no stolen access.
export class DemoProvider {
  constructor(){ this.name='demo'; this.model='demo-offline'; }
  async chat(messages){
    const last=[...messages].reverse().find(m=>m.role==='user')?.content||'';
    if(/hello|hi\b/i.test(last)) return "Hello! I'm FreeClaudeCode in offline demo mode. Open a project, ask me to explain a file, or switch to Ollama / OpenRouter free / Gemini free tier in Settings.";
    if(/test/i.test(last)) return "Plan:\n1. Inspect the project files\n2. Find the test command\n3. Run it (with your approval)\n\nDemo mode is offline, so I won't run anything for real here.";
    return `Demo mode (offline, no key needed). You said: "${last.slice(0,160)}"\n\nWith a free provider connected I can read files, propose edits as diffs, and run commands — always with your approval. Try Ollama locally, an OpenRouter free model, or Gemini's free tier.`;
  }
}
export class OllamaProvider {
  constructor({baseUrl='http://localhost:11434',model='llama3.1',fetchFn=fetch}={}){Object.assign(this,{name:'ollama',baseUrl,model,fetchFn});}
  async chat(messages){
    const r=await this.fetchFn(`${this.baseUrl}/api/chat`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({model:this.model,messages,stream:false})});
    if(!r.ok) throw new Error(`Ollama ${r.status}: is Ollama running and model "${this.model}" pulled?`);
    const d=await r.json(); return d.message?.content||'';
  }
}
export class OpenRouterProvider {
  constructor({apiKey='',model='meta-llama/llama-3.3-70b-instruct:free',fetchFn=fetch}={}){Object.assign(this,{name:'openrouter',apiKey,model,fetchFn});}
  async chat(messages){
    if(!this.apiKey) throw new Error('Add your own free OpenRouter API key in Settings (openrouter.ai/keys).');
    const r=await this.fetchFn('https://openrouter.ai/api/v1/chat/completions',{method:'POST',headers:{'content-type':'application/json',authorization:`Bearer ${this.apiKey}`},body:JSON.stringify({model:this.model,messages})});
    if(!r.ok) throw new Error(`OpenRouter ${r.status}`);
    const d=await r.json(); return d.choices?.[0]?.message?.content||'';
  }
}
export class GeminiProvider {
  constructor({apiKey='',model='gemini-2.0-flash',fetchFn=fetch}={}){Object.assign(this,{name:'gemini',apiKey,model,fetchFn});}
  async chat(messages){
    if(!this.apiKey) throw new Error('Add your own Gemini free-tier key in Settings (aistudio.google.com).');
    const contents=messages.filter(m=>m.role!=='system').map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:m.content}]}));
    const r=await this.fetchFn(`https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({contents})});
    if(!r.ok) throw new Error(`Gemini ${r.status}`);
    const d=await r.json(); return d.candidates?.[0]?.content?.parts?.map(p=>p.text).join('')||'';
  }
}
export function createProvider(settings={}){
  switch(settings.provider){
    case 'ollama': return new OllamaProvider(settings);
    case 'openrouter': return new OpenRouterProvider(settings);
    case 'gemini': return new GeminiProvider(settings);
    default: return new DemoProvider();
  }
}
export const FREE_ROUTES=[
 {id:'demo',label:'Demo (offline, no key)',needsKey:false},
 {id:'ollama',label:'Ollama (local models, free)',needsKey:false},
 {id:'openrouter',label:'OpenRouter free models (your free key)',needsKey:true},
 {id:'gemini',label:'Gemini free tier (your key)',needsKey:true},
];
