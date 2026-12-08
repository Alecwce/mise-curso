Title: Getting Started | mise-en-place

URL Source: https://mise.jdx.dev/getting-started

Markdown Content:
Get up and running with mise in minutes.

## 1. Install `mise` CLI [​](https://mise.jdx.dev/getting-started#installing-mise-cli)

See [installing mise](https://mise.jdx.dev/installing-mise.html) for other ways to install mise (`macport`, `apt`, `yum`, `nix`, etc.).

shell

`curl https://mise.run | sh`

By default, mise installs to `~/.local/bin`, but it can go anywhere.

Verify the installation:

shell

```
~/.local/bin/mise --version
# mise 2024.x.x
```

*   `~/.local/bin` does not need to be in `PATH`. mise will automatically add its own directory to `PATH` when [activated](https://mise.jdx.dev/getting-started#activate-mise).

`mise` respects [`MISE_DATA_DIR`](https://mise.jdx.dev/configuration.html) and [`XDG_DATA_HOME`](https://mise.jdx.dev/configuration.html) if you'd like to change these locations.

## 2. mise `exec` and `run`[​](https://mise.jdx.dev/getting-started#mise-exec-run)

Once installed, you can start using mise right away to install and run [tools](https://mise.jdx.dev/dev-tools/), launch [tasks](https://mise.jdx.dev/tasks/), and manage [environment variables](https://mise.jdx.dev/environments/).

The quickest way to run a tool at a specific version is [`mise x|exec`](https://mise.jdx.dev/cli/exec.html). For example, to launch a Python 3 REPL:

TIP

If `mise` isn't on `PATH` yet, use `~/.local/bin/mise` instead.

sh

```
mise exec python@3 -- python
# this will download and install Python if it is not already installed
# Python 3.15.0
# >>> ...
```

or run node 26:

sh

```
mise exec node@26 -- node -v
# v26.x.x
```

To install a tool permanently, use [`mise u|use`](https://mise.jdx.dev/cli/use.html):

shell

```
mise use --global node@26 # install node 26 and set it as the global default
mise exec -- node my-script.js
# run my-script.js with node 26...
```

[`mise r|run`](https://mise.jdx.dev/cli/run.html) lets you run [tasks](https://mise.jdx.dev/tasks/) or scripts with the full mise context (tools + env vars) loaded.

TIP

You can set a shell alias in your shell's rc file like `alias x="mise x --"` to save some keystrokes.

## 3. Activate `mise`optional[​](https://mise.jdx.dev/getting-started#activate-mise)

`mise exec` works great for one-off commands, but for interactive shells you'll probably want to activate mise so tools and environment variables are loaded automatically.

There are two approaches:

*   [`mise activate`](https://mise.jdx.dev/cli/activate.html) — updates your `PATH` and environment every time your prompt runs. Recommended for interactive shells.
*   [Shims](https://mise.jdx.dev/dev-tools/shims.html) — symlinks that intercept commands and load the right environment. Better for CI/CD, IDEs, and scripts. Note that [shims don't support all features of `mise activate`](https://mise.jdx.dev/dev-tools/shims.html#shims-vs-path).

You can also skip both and call `mise exec` or `mise run` directly. See [this guide](https://mise.jdx.dev/dev-tools/shims.html) for more information.

Here is how to activate mise for your shell:

bash zsh fish

sh

`echo 'eval "$(~/.local/bin/mise activate bash)"' >> ~/.bashrc`

sh

`echo 'eval "$(~/.local/bin/mise activate zsh)"' >> ~/.zshrc`

sh

`echo '~/.local/bin/mise activate fish | source' >> ~/.config/fish/config.fish`

Restart your shell session after modifying your rc file. Run [`mise dr|doctor`](https://mise.jdx.dev/cli/doctor.html) to verify everything is set up correctly.

With mise activated, tools are available directly on `PATH`:

sh

```
mise use --global node@26
node -v
# v26.x.x
```

When you ran `mise use --global node@26`, mise updated your global config:

~/.config/mise/config.toml

toml

```
[tools]
node = "26"
```

### Shell Feature Compatibility [​](https://mise.jdx.dev/getting-started#shell-feature-compatibility)

Not all shells support every mise feature:

| Feature | Bash | Zsh | Fish | Nushell | Elvish | Xonsh | PowerShell |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `mise activate` | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| `mise shell` | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Shell aliases (`[shell_alias]`) | Yes | Yes | Yes | No | No | Yes | No |
| `chpwd` hook | Yes | Yes | Yes | Yes | Yes | Yes | Yes |

## 4. Use tools from backends (npm, pipx, core, aqua, github) [​](https://mise.jdx.dev/getting-started#tool-backends)

Backends are the package ecosystems that mise pulls tools from. With `mise use`, you can install from any of them.

Install [claude-code](https://www.npmjs.com/package/@anthropic-ai/claude-code) from npm:

sh

```
# one-off
mise exec npm:@anthropic-ai/claude-code -- claude --version

# or install globally
mise use --global npm:@anthropic-ai/claude-code
claude --version
```

Install [black](https://github.com/psf/black) from PyPI via pipx:

sh

```
# one-off
mise exec pipx:black -- black --version

# or install globally
mise use --global pipx:black
black --version
```

Install [ripgrep](https://github.com/BurntSushi/ripgrep) directly from GitHub releases:

sh

```
# one-off
mise exec github:BurntSushi/ripgrep -- rg --version

# or install globally
mise use --global github:BurntSushi/ripgrep
rg --version
```

Each `mise use` command above updates your config file. For example, after running all three globally, your `~/.config/mise/config.toml` would contain:

~/.config/mise/config.toml

toml

```
[tools]
"npm:@anthropic-ai/claude-code" = "latest"
"pipx:black" = "latest"
"github:BurntSushi/ripgrep" = "latest"
```

You can also edit `mise.toml` directly instead of using `mise use` — the effect is the same. Run `mise install` after editing to install the tools.

See [Backends](https://mise.jdx.dev/dev-tools/backends/) for more ecosystems and details.

## Trusting config files [​](https://mise.jdx.dev/getting-started#trust)

When you or a teammate adds a `mise.toml` to a project, mise will prompt you to trust it before it runs any env directives or hooks:

`mise ~/my-project/mise.toml is not trusted. Trust it? [y/n]`

This is a security measure — config files can execute arbitrary code via `[env]` directives, hooks, and tasks. To trust a file, run:

sh

`mise trust`

This only needs to be done once per file. See [`mise trust`](https://mise.jdx.dev/cli/trust.html) for more details.

To disable trust prompts entirely, trust the root path:

sh

`mise settings trusted_config_paths=["/"]`

Or set the environment variable `MISE_TRUSTED_CONFIG_PATHS=/`.

TIP

`mise use` automatically trusts the file it creates, so you'll only see this prompt when pulling a config someone else wrote or when editing `mise.toml` by hand.

## 5. Setting environment variables [​](https://mise.jdx.dev/getting-started#environment-variables)

Define environment variables in `mise.toml` — they'll be loaded whenever mise is activated or when using `mise exec`:

mise.toml

toml

```
[env]
NODE_ENV = "production"
```

sh

```
mise exec -- node --eval 'console.log(process.env.NODE_ENV)'

# or if mise is activated in your shell
echo "node env: $NODE_ENV"
# node env: production
```

## 6. Run a task [​](https://mise.jdx.dev/getting-started#run-a-task)

Define tasks in `mise.toml` and run them with `mise run`:

mise.toml

toml

```
[tasks]
hello = "echo hello from mise"
```

sh

```
mise run hello
# hello from mise
```

TIP

mise automatically installs all tools from `mise.toml` before running a task.

See [tasks](https://mise.jdx.dev/tasks/) for more on defining and running tasks.

## 7. Next steps [​](https://mise.jdx.dev/getting-started#next-steps)

Follow the [walkthrough](https://mise.jdx.dev/walkthrough.html) for more examples on how to use mise.

### Set up autocompletion [​](https://mise.jdx.dev/getting-started#autocompletion)

See [autocompletion](https://mise.jdx.dev/installing-mise.html#autocompletion) to learn how to set up autocompletion for your shell.

### GitHub API rate limiting [​](https://mise.jdx.dev/getting-started#github-api-rate-limiting)

WARNING

Many tools in mise require the GitHub API. Unauthenticated requests are often rate limited — if you see 4xx errors, see [GitHub Tokens](https://mise.jdx.dev/dev-tools/github-tokens.html) for how to configure authentication.
