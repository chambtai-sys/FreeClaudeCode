const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('fcc',{
 openProject:()=>ipcRenderer.invoke('open-project'),
 listFiles:()=>ipcRenderer.invoke('list-files'),
 readFile:p=>ipcRenderer.invoke('read-file',p),
 settings:s=>ipcRenderer.invoke('settings',s),
 chat:(t,m)=>ipcRenderer.invoke('chat',t,m),
 approve:a=>ipcRenderer.invoke('approve-action',a),
});
