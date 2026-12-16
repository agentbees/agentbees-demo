# AgentBees demo: start in Claude Code, finish in Codex

A small store checkout to try [AgentBees](https://github.com/agentbees/bees) on. Ask Claude Code for a feature, stop it
part-way, open Codex, and type "Continue." Codex gets the plan, the task and your rules, and finishes the work.

![Codex picking up Claude Code's unfinished task](images/13-codex-picks-up.png)

## Try it

You need [Claude Code](https://claude.com/claude-code), [Codex](https://developers.openai.com/codex/cli) and Node 18 or newer.

1. **Get the demo and AgentBees.**

   ```bash
   git clone https://github.com/agentbees/agentbees-demo.git && cd agentbees-demo
   npm install -g @agentbees-cli/bees
   bees init --codex
   ```

   Do this before you open Claude Code: it loads the AgentBees hooks when it starts. It will ask you to approve the
   `bees` MCP server; the demo works either way.

2. **Start in Claude Code.** Run `claude` and paste [prompts/1-claude.txt](prompts/1-claude.txt). It asks for discount
   codes in three tasks, with a few rules. When tasks 1 and 2 are checked off, press **Esc**. Leave Claude Code open.

3. **Look at the handoff** (optional), in a second terminal:

   ```bash
   bees context
   ```

4. **Continue in Codex.** Run `codex` in the same folder. The first time, it asks you to review the new hooks: choose
   **Trust all and continue**, or the handoff won't arrive. Then type:

   ```text
   Continue.
   ```

5. **Check the result.**

   ```bash
   npm test
   npm start        # http://localhost:4100
   ```

   `save10`, in lower case, takes the total from $50.00 to $45.00. A wrong code shows "That code isn't valid" and keeps
   the full price. You gave those rules only to Claude Code.

| Before | After |
| --- | --- |
| ![The store without discount codes](images/01-before.png) | ![save10 takes 10% off](images/19-save10-works.png) |

## See a finished run

The [`finished`](https://github.com/agentbees/agentbees-demo/tree/finished) branch has the code from one real run, with
one commit for each agent: Claude Code wrote the discount rules, totals and tests, and Codex wrote the checkout page.

```bash
git log -p main..origin/finished
```

Yours will look different: the agents write it fresh each time.

## Start again

Close both tools, then go back to a clean copy. This deletes the demo's changes and its AgentBees history:

```bash
git restore . && git clean -fdx && bees init --codex
```

## What's here

| Path | What it is |
| --- | --- |
| `src/cart.js` | Cart items and totals, in cents |
| `src/server.js` | Serves the checkout page and `POST /api/total` |
| `public/` | The checkout page |
| `prompts/` | What to paste into each tool |

No dependencies. This demo is under the [Apache License 2.0](LICENSE). AgentBees itself has a different license: free for personal use, education
and research, and [commercial use needs a paid plan](https://agentbees.ai/#pricing).
