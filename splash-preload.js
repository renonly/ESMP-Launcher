const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("splash", {
  onState: (fn) => ipcRenderer.on("splash:state", (_e, s) => fn(s)),
});
