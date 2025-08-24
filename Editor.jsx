import React, { useEffect, useState } from "react";
import EditorReact from "@monaco-editor/react";

export default function Editor({ file }) {
  const [value, setValue] = useState("// Commence à coder...");

  useEffect(() => {
    if (file) setValue(file.content);
  }, [file]);

  const saveFile = async () => {
    if (!file) return;
    await window.electronAPI.writeFile(file.path, value);
    alert("Fichier sauvegardé !");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <button
        onClick={saveFile}
        style={{ height: 30, backgroundColor: "#007acc", color: "#fff", border: "none", cursor: "pointer" }}
      >
        💾 Sauvegarder
      </button>
      <div style={{ flexGrow: 1 }}>
        <EditorReact
          height="100%"
          width="100%"
          language="javascript"
          value={value}
          onChange={setValue}
          loading=""
        />
      </div>
    </div>
  );
}
