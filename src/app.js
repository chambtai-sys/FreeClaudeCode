const $=id=>document.getElementById(id);
const demoFiles=[{path:'README.md'},{path:'src/app.js'},{path:'tests/app.test.js'}];
function addMsg(role,text){const d=document.createElement('div');d.className='msg '+role;d.textContent=text;$('chat').appendChild(d);$('chat').scrollTop=1e9;return d;}
function showFiles(files,root='demo-project'){$('root').textContent=root;$('files').innerHTML='';files.filter(f=>!f.dir).slice(0,200).forEach(f=>{const li=document.createElement('li');li.textContent='📄 '+f.path;li.onclick=async()=>{try{addMsg('assistant',await window.fcc.readFile(f.path));}catch{addMsg('assistant','(demo file preview unavailable)');}};$('files').appendChild(li);});}
async function applySettings(){const s={provider:$('provider').value,apiKey:$('apikey').value};if($('model').value)s.model=$('model').value;if(window.fcc)await window.fcc.settings(s);}
$('provider').onchange=applySettings;$('apikey').onchange=applySettings;$('model').onchange=applySettings;
$('open').onclick=async()=>{if(window.fcc){const r=await window.fcc.openProject();showFiles(r.files,r.root);} };
async function send(){
 const text=$('input').value.trim();if(!text)return;$('input').value='';addMsg('user',text);
 const mode=document.querySelector('input[name=mode]:checked').value;
 try{
  const r=window.fcc?await window.fcc.chat(text,mode):{reply:'Demo preview: open the Electron app for the live agent.',actions:[]};
  addMsg('assistant',r.reply);
  (r.actions||[]).forEach(a=>{const d=document.createElement('div');d.className='action';
   d.innerHTML=`<b>Approval needed:</b> ${a.type} ${a.path||a.command||''}<pre></pre><button>Approve</button> <button>Reject</button>`;
   d.querySelector('pre').textContent=a.diff||a.command||'';
   const [ok,no]=d.querySelectorAll('button');
   ok.onclick=async()=>{const res=await window.fcc.approve(a);addMsg('assistant',res.message);d.remove();};
   no.onclick=()=>{addMsg('assistant','Rejected. Nothing changed.');d.remove();};
   $('chat').appendChild(d);});
 }catch(e){addMsg('assistant','⚠️ '+e.message);}
}
$('send').onclick=send;$('input').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send();}});
showFiles(demoFiles);
addMsg('assistant',"Welcome to FreeClaudeCode ⌘\n\nFree Claude-Code-style coding agent — offline demo is on. Open a project, or switch to Ollama / OpenRouter free / Gemini free tier. Edits and commands always ask for approval first.");
addMsg('user','Explain this project and run the tests');
addMsg('assistant','Plan:\n1. Inspect the project files\n2. Find the test command\n3. Run it (with your approval)\n\nDemo mode is offline, so I won\'t run anything for real here.');
