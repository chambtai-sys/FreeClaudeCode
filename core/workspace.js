import fs from 'node:fs';import path from 'node:path';
export function safeJoin(root,rel){
  const full=path.resolve(root,rel);const base=path.resolve(root);
  if(full!==base&&!full.startsWith(base+path.sep)) throw new Error('Path escapes project folder');
  return full;
}
const SKIP=new Set(['node_modules','.git','dist','build','__pycache__']);
export function listFiles(root,rel='',depth=0,out=[]){
  if(depth>6)return out;
  for(const e of fs.readdirSync(safeJoin(root,rel||'.'),{withFileTypes:true}).sort((x,y)=>x.name.localeCompare(y.name))){
    if(SKIP.has(e.name))continue;const p=rel?`${rel}/${e.name}`:e.name;
    out.push({path:p,dir:e.isDirectory()});
    if(e.isDirectory())listFiles(root,p,depth+1,out);
  }return out;
}
export const readFile=(root,rel)=>fs.readFileSync(safeJoin(root,rel),'utf8');
export function writeFile(root,rel,content){const f=safeJoin(root,rel);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,content);}
