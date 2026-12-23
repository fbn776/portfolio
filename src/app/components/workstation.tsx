"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./solar-icon";
import { Email } from "../data/ContactMe";

const routes = {
  work: "#projects",
  about: "#about",
  experience: "#experience",
  contact: "#contact",
};
const answers: Record<string, string> = {
  whoami: "Febin Nelson P. Software engineer in Kerala, India. I build backend systems, developer tools, and web apps.",
  stack: "Go, Python, TypeScript, PostgreSQL, MongoDB, Docker, AWS, Next.js, React.",
  email: Email,
  ping: "pong! Hello from Kerala.",
  help: "Jump to work, about, experience, or contact. Try whoami, stack, email, or ping. Use clear to reset and exit to close.",
};
const commands = [...Object.keys(routes), ...Object.keys(answers), "clear", "exit"];

type Entry = { command: string; output: string };

export function Workstation({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const cursor = useRef(0);
  const [history, setHistory] = useState<Entry[]>([]);

  function openTerminal() {
    dialog.current?.showModal();
    input.current?.focus({ preventScroll: true });
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else openTerminal();
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
    cursor.current = history.length;
  }, [history]);

  function execute(raw: string) {
    const command = raw.trim().toLowerCase();
    if (!command || !input.current) return;
    input.current.value = "";
    if (Object.hasOwn(routes, command)) {
      dialog.current?.close();
      const hash = routes[command as keyof typeof routes];
      window.location.hash = hash;
      document.querySelector<HTMLElement>(hash)?.focus({ preventScroll: true });
      return;
    }
    if (command === "exit") {
      dialog.current?.close();
      return;
    }

    input.current.focus({ preventScroll: true });
    if (command === "clear") {
      setHistory([]);
      return;
    }
    const output = Object.hasOwn(answers, command) ? answers[command] : "Unknown command. Type help for a list.";
    setHistory((items) => [...items.slice(-39), { command, output }]);
  }

  return (
    <div className="workstation" data-hero-art>
      {children}
      <button className="terminal-launch" type="button" onClick={openTerminal} aria-haspopup="dialog"
        aria-label="Open portfolio terminal" aria-keyshortcuts="Meta+k Control+k">
        <span className="annotation" aria-hidden="true">
          click me!
          <svg viewBox="0 0 72 48" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M68 3C64 27 40 42 5 33m12-10L4 33l13 12" />
          </svg>
        </span>
      </button>
      <noscript><style>{".terminal-launch { display: none }"}</style></noscript>
      <dialog className="terminal" ref={dialog} aria-labelledby="terminal-title" data-lenis-prevent
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="terminal-window">
          <div className="terminal-bar">
            <h2 id="terminal-title">fbn776@portfolio:~</h2>
            <button type="button" aria-label="Close terminal" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
          </div>
          <div className="terminal-log" role="log" aria-label="Terminal output" ref={log} tabIndex={0}>
            <p>Hi, I’m Febin. Welcome to my terminal!</p>
            <p>Type <b>help</b> or pick a command below.</p>
            {history.map(({ command, output }, index) => (
              <div className="entry" key={index}>
                <b>$ {command}</b>
                <p>{command === "email" ? <a href={`mailto:${Email}`}>{Email}</a> : output}</p>
              </div>
            ))}
          </div>
          <form className="prompt" onSubmit={(event) => { event.preventDefault(); execute(input.current?.value ?? ""); }}>
            <label htmlFor="command"><span className="sr-only">Command</span><b aria-hidden="true">$</b></label>
            <input id="command" ref={input} autoComplete="off" autoCorrect="off" autoCapitalize="off"
              spellCheck="false" maxLength={100} enterKeyHint="go" onKeyDown={(event) => {
                if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
                event.preventDefault();
                const direction = event.key === "ArrowUp" ? -1 : 1;
                cursor.current = Math.min(history.length, Math.max(0, cursor.current + direction));
                event.currentTarget.value = history[cursor.current]?.command ?? "";
              }} />
            <button type="submit" aria-label="Run command"><Icon name="right" /></button>
          </form>
          <div className="commands">
            {commands.slice(0, -1).map((command) => (
              <button key={command} type="button" onClick={() => execute(command)}>{command}</button>
            ))}
          </div>
        </div>
      </dialog>
    </div>
  );
}
