---
title: "See test results beside your coding agent"
description: "Keep failing tests in view while an agent works, with file watchers, your runner's watch mode or a result card."
h1: "Test results beside your agent"
updated: 2026-12-26
---

To keep test results beside your coding agent, run them in a second pane. A watch mode or file watcher reruns tests when files change. `zoshyt test` instead shows each run your agent makes as one card, so you see which tests failed and why without scrolling back through the chat.

## The problem

An agent runs tests in its own output. The result scrolls away while it keeps working. A failure from a while ago is many lines up, and you may not notice that a later run was never made.

![Two terminal windows. In the first, a line with a red cross has moved up out of view. In the second, a card with the red cross stays in view.](/images/test-results-beside-your-agent/failed-test-scrolls-away-card-stays.svg "In the agent’s output a failure scrolls out of view. A card in a second pane stays.")

There are two approaches. Run the tests yourself on every change, or watch the runs the agent makes.

## Run tests again on every change

Many test runners have a watch mode:

```sh
vitest          # watches in a development terminal
jest --watch    # reruns tests for changed files
```

See the [Vitest](https://vitest.dev/guide/cli.html) and [Jest](https://jestjs.io/docs/cli) command line docs.

For Python, [pytest-watcher](https://github.com/olzhasar/pytest-watcher) reruns pytest when code changes:

```sh
ptw .
```

For any language, [watchexec](https://github.com/watchexec/watchexec) watches files and runs a command:

```sh
watchexec -e py -- pytest -q
```

[entr](https://eradman.com/entrproject/) does a similar job with a file list on stdin:

```sh
ls *.py | entr pytest -q
```

This works without any change to your agent. The cost: tests can run in the middle of an edit, and they run twice if the agent also runs them.

## Show the runs your agent makes

`zoshyt test` wraps a command. The command runs as usual, with the same output and exit code, and the result becomes a card in the `zoshyt watch` pane.

```sh
zoshyt watch                # in a second pane
zoshyt test pytest -q       # what the agent runs
```

The card says `✓ passed` when the exit code is 0 and `✗ failed` when it is not. So it works for tests, linters and builds. After `Ctrl+C` it says `interrupted`. The next run of the same command in the same folder replaces the card, at the bottom of the feed.

For pytest, cargo test, go test, vitest and jest, a failed card shows the names of up to 10 failed tests and up to 60 lines about the first failure. It also counts the tests, unless the output leaves a doubt. `go test` tells how many passed only with `-v`. For other commands the card shows up to 60 lines.

![A test card that says failed, 2 of 4 tests, with the names of both tests and the failed assert. Below it, the card after the next run: passed, 4 tests.](/images/test-results-beside-your-agent/pytest-result-card-failed-then-passed.webp "The card of `pytest -q` with two failed tests, and the card that replaced it after the fix.")

Press `z` to open the whole output. If an output is over 1 MB, only its start and end are kept, and the card has no counts.

## Make the agent use it

Add one rule to `AGENTS.md` or `CLAUDE.md`:

```markdown
Put `zoshyt test` in front of every command that runs tests, a linter or a build,
such as `zoshyt test pytest -q`.
```

For a line with `&&` or a pipe:

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

The [full text for your agent](/docs/tell-your-agent/) also lets you point at a card and say "this failure".

An agent can forget a rule. If no card appears, remind it.

## Things to know

- Outputs are saved as they are in `.zoshyt/`, with any passwords or keys that the command prints. They stay on your computer, and git ignores the folder. If git could see them, because its ignore file was changed or the feed is already tracked, `zoshyt test` saves no card and prints a warning.
- One output takes up to about 1 MB, all together up to 50 MB.
- Some tools leave out colors when you run `zoshyt test` by hand, because their output goes through Zoshyt.
- Zoshyt runs on macOS and Linux, not Windows.

## Which to choose

| You want | Use |
|---|---|
| tests after every save | your runner's watch mode |
| any command on file changes | watchexec or entr |
| the result of what the agent ran | `zoshyt test` |
| a report that another tool can read | your runner's report, such as [JUnit XML from pytest](https://docs.pytest.org/en/stable/how-to/output.html#creating-junitxml-format-files) |

A card holds only the latest run of a command. To compare several runs, save reports. You can combine these ways: a watcher for your own editing, cards for the agent.

## Questions

### Does zoshyt test change how my tests run?

The output and exit code stay the same. It records the result. It takes one command, not a line for the shell.

### Do I need the pane open?

No. `zoshyt test` works with the pane closed, and the card is there when you open it. If a card is missing, look for a warning in the output of the command.

### Does this send my code anywhere?

Test cards do not use AI and are not sent anywhere. The pane asks GitHub for the newest version number, which you can turn off with `ZOSHYT_NO_UPDATE_CHECK=1`.
