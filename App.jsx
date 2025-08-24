import React, { useState } from "react";
import Editor from "./components/Editor";
import FileExplorer from "./components/FileExplorer";
import TerminalComponent from "./components/Terminal";
import Split from "react-split";

export default function App() {
  const [currentFile, setCurrentFile] = useState(null);

  return (
    <Split
      sizes={[70, 30]}       // hauteur initiale : 70% editor, 30% terminal
      minSize={100}          // hauteur minimale
      expandToMin={false}
      gutterSize={5}
      gutterAlign="center"
      snapOffset={30}
      dragInterval={1}
      direction="vertical"   // split vertical : editor + terminal
      cursor="row-resize"
      style={{ height: "100vh" }}
    >
      {/* Partie supérieure : explorateur + éditeur */}
      <Split
        sizes={[25, 75]}       // largeur initiale : 25% explorateur / 75% éditeur
        minSize={150}
        expandToMin={false}
        gutterSize={5}
        gutterAlign="center"
        snapOffset={30}
        dragInterval={1}
        direction="horizontal"
        cursor="col-resize"
        style={{ display: "flex", height: "100%" }}
      >
        <FileExplorer onFileSelect={setCurrentFile} />
        <Editor file={currentFile} />
      </Split>

      {/* Terminal en bas */}
      <TerminalComponent />
    </Split>
  );
}
