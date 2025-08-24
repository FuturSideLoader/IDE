const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const fs = require("fs");
const { spawn } = require("child_process");

ipcMain.on("terminal-input", (event, data) => {
  if (!event.terminalProcess) {
    event.terminalProcess = spawn(process.platform === "win32" ? "cmd.exe" : "bash", [], { stdio: "pipe" });

    // Envoi de stdout
    event.terminalProcess.stdout.on("data", (chunk) => {
      event.sender.send("terminal-output", chunk.toString());
    });

    // Envoi de stderr
    event.terminalProcess.stderr.on("data", (chunk) => {
      event.sender.send("terminal-output", chunk.toString());
    });
  }

  // Envoyer la commande au shell
  event.terminalProcess.stdin.write(data);
});


ipcMain.handle("read-directory", async (event, folderPath) => {
  const fs = require("fs");
  const path = require("path");
  const items = fs.readdirSync(folderPath).map((name) => {
    const fullPath = path.join(folderPath, name);
    const isDirectory = fs.statSync(fullPath).isDirectory();
    return { name, path: fullPath, isDirectory };
  });
  return items;
});


function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      nodeIntegration: false,
      contextIsolation: true,
    },
  });

  win.loadURL("http://localhost:5173"); // URL du serveur Vite
}

app.whenReady().then(createWindow);

ipcMain.handle("read-file", async (event, filePath) => {
  return fs.promises.readFile(filePath, "utf-8");
});

ipcMain.handle("write-file", async (event, filePath, content) => {
  return fs.promises.writeFile(filePath, content, "utf-8");
});

ipcMain.handle("open-folder", async () => {
  const result = await dialog.showOpenDialog({ properties: ["openDirectory"] });
  if (result.canceled) return null;
  return result.filePaths[0];
});
