import {app,BrowserWindow,ipcMain,dialog} from 'electron';
import fs from 'node:fs';import path from 'node:path';import {exec} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createProvider} from '../core/providers.js';
import {Agent} from '../core/agent.js';
import {listFiles,readFile,writeFile} from '../core/workspace.js';
const here=path.dirname(fileURLToPath(import.meta.url));
let projectRoot=process.cwd(),settings={provider:'demo'},agent=new Agent({provider:createProvider(settings),readFileFn:p=>readFile(projectRoot,p)});
function win(){const w=new BrowserWindow({width:1280,height:820,backgroundColor:'#1a0533',webPreferences:{preload:path.join(here,'preload.cjs'),contextIsolation:true}});w.loadFile(path.join(here,'index.html'));return w;}
app.whenReady().then(win);app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});
ipcMain.handle('open-project',async()=>{const r=await dialog.showOpenDialog({properties:['openDirectory']});if(!r.canceled)projectRoot=r.filePaths[0];return {root:projectRoot,files:listFiles(projectRoot)};});
ipcMain.handle('list-files',()=>({root:projectRoot,files:listFiles(projectRoot)}));
ipcMain.handle('read-file',(_,p)=>readFile(projectRoot,p));
ipcMain.handle('settings',(_,s)=>{settings={...settings,...s};agent.provider=createProvider(settings);return {ok:true,provider:settings.provider};});
ipcMain.handle('chat',async(_,text,mode)=>{agent.setMode(mode);return agent.send(text);});
ipcMain.handle('approve-action',async(_,a)=>{
  if(a.type==='edit_file'){writeFile(projectRoot,a.path,a.content);return {ok:true,message:`Wrote ${a.path}`};}
  if(a.type==='run_command')return new Promise(res=>exec(a.command,{cwd:projectRoot,timeout:60000},(e,stdout,stderr)=>res({ok:!e,message:(stdout+stderr).slice(0,4000)||'Done'})));
  if(a.type==='read_file')return {ok:true,message:readFile(projectRoot,a.path).slice(0,4000)};
  return {ok:false,message:'Unknown action'};
});
