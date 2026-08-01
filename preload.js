const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  openText: () => ipcRenderer.invoke('text:open'),
  saveText: (content) => ipcRenderer.invoke('text:save', content),
  saveImage: (dataUrl) => ipcRenderer.invoke('image:save', dataUrl),
});
