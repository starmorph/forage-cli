import React from "react";
import { render } from "ink";
import meow from "meow";
import { App } from "./app.js";

const cli = meow(
  `
  Usage
    $ forage [query]

  Options
    --help       Show this help message
    --version    Show forage version

  Examples
    $ forage               Open discovery dashboard
    $ forage react         Search for "react"

  Keybindings
    /              Search
    j/k or ↑↓      Navigate
    Enter          Select / View details
    Tab            Cycle sections / tabs
    Esc            Go back
    q              Quit
    y              Copy install command
    o/r/d          Open npm / repo / docs
    l              View local dependencies
`,
  {
    importMeta: import.meta,
  },
);

if (!process.stdin.isTTY) {
  console.error("forage requires an interactive terminal");
  process.exit(1);
}

const initialQuery = cli.input.join(" ") || undefined;

render(<App initialQuery={initialQuery} />);
