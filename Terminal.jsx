import React, { useEffect, useRef } from "react";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";
import "xterm/css/xterm.css";

export default function TerminalComponent() {
  const terminalRef = useRef(null);
  const term = useRef(null);
  const fitAddon = new FitAddon();

  useEffect(() => {
    term.current = new Terminal({ cursorBlink: true, fontSize: 14, theme: { background: "#1e1e1e", foreground: "#fff" } });
    term.current.loadAddon(fitAddon);
    term.current.open(terminalRef.current);
    fitAddon.fit();

    // Recevoir la sortie du main process
    window.electronAPI.onTerminalOutput((data) => {
      term.current.write(data);
    });

    // Envoyer les commandes tapées
    term.current.onData((data) => {
      window.electronAPI.sendTerminalInput(data);
    });

    window.addEventListener("resize", () => fitAddon.fit());

    return () => {
      term.current.dispose();
    };
  }, []);

  return <div ref={terminalRef} style={{ height: "100%", width: "100%" }} />;
}
