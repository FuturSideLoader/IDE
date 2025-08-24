const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  readFile: (path) => ipcRenderer.invoke("read-file", path),
  writeFile: (path, content) => ipcRenderer.invoke("write-file", path, content),
  openFolder: () => ipcRenderer.invoke("open-folder"),
  readDirectory: (folderPath) => ipcRenderer.invoke("read-directory", folderPath),
  sendTerminalInput: (data) => ipcRenderer.send("terminal-input", data),
  onTerminalOutput: (callback) => ipcRenderer.on("terminal-output", (event, data) => callback(data)),
});
