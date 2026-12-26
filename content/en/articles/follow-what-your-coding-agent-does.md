---
title: "How to follow what your coding agent is doing"
description: "Follow a coding agent with its transcript, git diff, plan mode, hooks and a side pane for notes and tests."
h1: "Follow what your coding agent does"
updated: 2026-12-26
---

To follow what a coding agent does, watch three things: what it plans, what it changes and whether checks pass. Plan mode and the transcript cover the first, git covers the second, and test results cover the third. A side pane can show notes, diagrams and results as they arrive.

## Before it starts: ask for a plan

Claude Code has a plan mode. Press `Shift+Tab` to cycle [permission modes](https://code.claude.com/docs/en/permission-modes) until you reach it. You can then read the approach before files change. With other agents, asking "list the steps first" is a simple way to get the same.

Agree also on where it should stop and ask. If an agent changes how an import treats bad rows, you want to decide that before the code exists, not find it in the diff.

![A line in three parts. Before the work: a plan. During it: the transcript and notes. After it: the diff and the tests.](/images/follow-what-your-coding-agent-does/plan-transcript-notes-diff-tests-while-an-agent-works.svg "What to look at before, during and after the work.")

## While it works: the transcript

In Claude Code, `Ctrl+O` opens the [transcript viewer](https://code.claude.com/docs/en/interactive-mode), with detailed tool use. Use it when you want to know exactly which command ran.

It is complete but long. It is good for checking one step, less good for an overview.

## What changed: git

Git shows what is on disk, whatever the agent says.

```sh
git status --short
git diff --stat
git diff
```

New files do not show in `git diff` until you add them, so read the status list too. Commit before a big task, so the diff contains only the new work. For parallel work, Claude Code can use a separate [git worktree](https://code.claude.com/docs/en/common-workflows) per session, so edits do not collide.

## Get told when it needs you

Claude Code [hooks](https://code.claude.com/docs/en/hooks-guide) run your own commands on events, such as a notification when it waits for input. Hooks can also run a command after each file edit. This helps when you work in another window.

## A side pane for notes, diagrams and tests

[zoshyt watch](/docs/watch/) is a pane beside the agent that collects what it makes:

```sh
zoshyt watch
```

New images, Markdown files and Mermaid diagrams appear by themselves. The agent can also send a short note about what it tries and why:

```sh
zoshyt post <<'EOF'
Trying a **smaller** step: the loss jumps.
EOF
```

And it can turn test runs into cards:

```sh
zoshyt test pytest -q
```

A card shows `✓ passed` or `✗ failed`. A new run of the same command replaces it. Give your agent the [instructions text](/docs/tell-your-agent/) so it posts notes and wraps tests.

![The Zoshyt pane with a note, Trying a smaller step: the loss jumps, and a test card that says passed, 3 tests.](/images/follow-what-your-coding-agent-does/agent-note-and-test-card-in-a-side-pane.webp "A note and a test card from the two commands above.")

Know what it does not do. It shows what the agent posts and saves, not every action. It is not a diff viewer and not a log. Notes are written by the agent, so check important claims against git and tests. It runs on macOS and Linux, not Windows. Pictures need the Kitty graphics protocol, and on Linux nobody has looked at them in a terminal yet.

## Diagrams for design

A diagram of a flow can be faster to check than three paragraphs. Ask for a Mermaid block. GitHub draws these in Markdown, and the [Mermaid guide](/guides/mermaid-in-the-terminal/) shows how to view them in a terminal.

## What to look for

Watching helps only if you know what should worry you. Stop and ask when you see one of these:

- a test that was edited or skipped so that it passes
- changes in files that the task does not need
- a new dependency that nobody asked for
- the same command failing several times with small changes
- a claim of success with no test run after the last edit

The list is short on purpose. Each item is easy to check with `git diff` or a test card.

## Put it together

| Question | Tool |
|---|---|
| What will it do? | plan mode |
| What did it just run? | transcript |
| What changed? | `git status`, `git diff` |
| Does it still work? | tests, in a watcher or a card |
| Why did it choose this? | notes and diagrams |
| Is it waiting for me? | hooks |

You do not need all of them. For a small fix, a diff and one test run are enough. For a long task, a plan, short notes and test cards let you stop it early when it goes wrong.

## Questions

### Does this work with agents other than Claude Code?

git and test watchers work with any agent. `zoshyt` works beside any terminal agent that can run shell commands. Plan mode, the transcript viewer and hooks, as described here, are Claude Code features.

### Can I stop the agent when I see a mistake?

Yes. In Claude Code, press `Esc` to interrupt it, then explain what is wrong. Early correction is cheaper than a long wrong path.

### Should I read every line it writes?

Read the diff before you commit or merge. Notes and cards help you decide where to look. They do not replace reading.
