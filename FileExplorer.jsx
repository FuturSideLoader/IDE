import React, { useState } from "react";

export default function FileExplorer({ onFileSelect }) {
  const [files, setFiles] = useState([]);
  const [folder, setFolder] = useState(null);

  const openFolder = async () => {
    const folderPath = await window.electronAPI.openFolder();
    if (!folderPath) return;
    setFolder(folderPath);

    const items = await window.electronAPI.readDirectory(folderPath);
    setFiles(items);
  };

  const openFile = async (file) => {
    if (file.isDirectory) return;
    const content = await window.electronAPI.readFile(file.path);
    onFileSelect({ ...file, content });
  };

  return (
    <div style={{
      padding: "10px",
      backgroundColor: "#1e1e1e",
      color: "#ddd",
      fontFamily: "Consolas, monospace",
      height: "100%",
      overflowY: "auto",
    }}>
      <button
        onClick={openFolder}
        style={{
          backgroundColor: "#007acc",
          color: "#fff",
          border: "none",
          padding: "5px 10px",
          marginBottom: 10,
          cursor: "pointer",
          borderRadius: 4,
        }}
      >
        Ouvrir un dossier
      </button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {files.map((file) => (
          <li
            key={file.path}
            onClick={() => openFile(file)}
            style={{
              cursor: file.isDirectory ? "default" : "pointer",
              padding: "5px 10px",
              borderRadius: 4,
              marginBottom: 2,
              display: "flex",
              alignItems: "center",
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#333"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
          >
            <span style={{ marginRight: 8 }}>
              {file.isDirectory ? "📁" : "📄"}
            </span>
            {file.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
