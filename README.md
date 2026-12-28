<div align="center">
<img src="docs/assets/zavz-banner.svg" alt="ZAVZ Injector: a pink lotus opens petal by petal while a progress bar fills and the injection completes" width="100%">
<h3>Load Julia Visuals or FDPClient into a Minecraft 1.8.9 that is already open.</h3>
<p>ZAVZ finds the game, loads the project you chose and only says it worked after Minecraft confirms it.</p>

<a href="https://github.com/opZywl/Zavz/actions/workflows/build.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/opZywl/Zavz/build.yml?branch=main&label=build&color=ff0aaf&style=flat-square&labelColor=0b0b0f" alt="Build"></a>
<a href="https://github.com/opZywl/Zavz/actions/workflows/lint.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/opZywl/Zavz/lint.yml?branch=main&label=lint&color=ff0aaf&style=flat-square&labelColor=0b0b0f" alt="Lint"></a>
<a href="https://github.com/opZywl/Zavz/releases/latest"><img src="https://img.shields.io/github/v/release/opZywl/Zavz?label=download&color=ff0aaf&style=flat-square&labelColor=0b0b0f" alt="Latest release"></a>
<img src="https://img.shields.io/badge/Minecraft-1.8.9-ff0aaf?style=flat-square&labelColor=0b0b0f" alt="Minecraft 1.8.9">
<img src="https://img.shields.io/badge/Tauri-2-ff0aaf?style=flat-square&labelColor=0b0b0f" alt="Tauri 2">
<a href="LICENSE"><img src="https://img.shields.io/badge/license-GPL--3.0-ff0aaf?style=flat-square&labelColor=0b0b0f" alt="GPL-3.0 license"></a>

Download it: <a href="https://github.com/opZywl/Zavz/releases/latest">ZAVZ for Windows</a><br>
Website: <a href="https://lucas-lima.xyz">lucas-lima.xyz</a><br>
Discord: <a href="https://discord.gg/3XRFGeqEYD">discord.gg/3XRFGeqEYD</a><br>
Leia em <a href="README.pt-BR.md">português</a><br>
</div>

## Demo
<p align="center">
<img src="docs/assets/demo.webp" alt="ZAVZ in use: Lunar Client is picked, the Julia JAR is selected, the open games are listed, Julia is loaded into the game and the settings are saved" width="100%">
</p>

<p align="center"><sub>Recorded from the real interface, with example games and files. The window closing into the lotus is an effect of the recording.</sub></p>

## The idea
With Forge, a mod goes in the `mods` folder and the game has to start again. ZAVZ takes another way: you open the client you already use, choose a project, and it goes into the Minecraft that is running. The game's files don't change, so when you close Minecraft, the project is gone too.

| Project | What it brings | Made for |
|---|---|---|
| [Julia Visuals](https://github.com/opZywl/JuliaVisuals) | Animated skies, 3D weapons, trails and a HUD of your own. Only your screen changes | Lunar Client and Forge 1.8.9 |
| [FDPClient Inject](https://fdpinfo.github.io) | FDPClient, with its modules and its ClickGUI | The official Lunar Client 1.8.9 |

On Forge you don't need ZAVZ: both have a JAR for the `mods` folder. Use only one of the two ways at a time.

## From your client to the game
<table>
<tr>
<td width="50%"><img src="docs/assets/01-client.webp" alt="Select detection profile: Auto detect, CMCLIENT, Badlion, Lunar, CheatBreaker, Vanilla and Forge, with Lunar Client checked"></td>
<td width="50%"><img src="docs/assets/02-project.webp" alt="Choose a project: Julia and FDPClient Inject, each with the path of its JAR, and Julia checked"></td>
</tr>
<tr>
<td valign="top"><b>1. Pick your client.</b> <b>Auto detect</b> looks for all of them. If you have more than one open, say which one ZAVZ should look for.</td>
<td valign="top"><b>2. Choose the project.</b> The JAR can be in any folder. ZAVZ recognizes it by what is inside, even if you renamed it, and remembers where it is.</td>
</tr>
<tr>
<td><img src="docs/assets/03-detect.webp" alt="Detect clients: All, LunarClient, BadlionClient and Forge, with the number of each process, and Lunar selected"></td>
<td><img src="docs/assets/04-inject.webp" alt="Injecting payload, with the bar at three quarters and the message: waiting for Minecraft to confirm the payload"></td>
</tr>
<tr>
<td valign="top"><b>3. Detect the game.</b> The list shows only the Minecraft games that are open. Other Java programs and Lunar's home screen stay out.</td>
<td valign="top"><b>4. Wait for the answer.</b> The project has to answer from inside the game. If it doesn't, or if Minecraft closes, you see the error and not a false success.</td>
</tr>
<tr>
<td><img src="docs/assets/05-watch.webp" alt="FDPClient Inject with no game open, waiting for the next Lunar startup"></td>
<td><img src="docs/assets/06-settings.webp" alt="Settings: target process, injection method, process watcher and auto-close turned on, and streamer privacy"></td>
</tr>
<tr>
<td valign="top"><b>5. Or leave it waiting.</b> With FDPClient Inject, <b>Watch next Lunar startup</b> loads it as soon as the game opens, once per game.</td>
<td valign="top"><b>6. Set it up once.</b> ZAVZ can watch for the process you choose, close by itself when it's done and hide your nickname while you stream.</td>
</tr>
</table>

## Getting started
Download one file from the [latest release](https://github.com/opZywl/Zavz/releases/latest). ZAVZ runs on Windows 10 and 11, 64-bit.

| File | What it is |
|---|---|
| `ZAVZ_1.0.0_x64-setup.exe` | Installer. Puts ZAVZ in the Start menu |
| `ZAVZ.exe` | Portable. Nothing to install, just double-click it |

Then get the JAR of your project and keep it in any folder:

| Project | JAR |
|---|---|
| Julia Visuals | `julia-*.jar`, in the [Julia releases](https://github.com/opZywl/JuliaVisuals/releases/latest) |
| FDPClient Inject | `fdpclient-inject-*.jar`, in the [FDPClient releases](https://github.com/SkidderMC/FDPClient/releases/latest) |

1. Open Minecraft 1.8.9 and wait for its window. On Lunar, the home screen isn't the game yet.
2. In ZAVZ, click **JAR**, choose the file and click **Save selection**.
3. Load it:
   - **Julia:** click **Start**, then **Detect**, choose your game and click **Inject**.
   - **FDPClient Inject:** click **Inject**, then **Inject into running Lunar**, choose your game and click **Inject**.
4. Wait for **Injection successful** and go back to the game. On Lunar, `Right Control` opens the menu of both.

To load another project or a new version, restart Minecraft first.

The `.exe` isn't signed, so Windows may warn you the first time: choose **More info** and then **Run anyway**. Antivirus tools can also flag any injector, because malware uses the same techniques. Download ZAVZ only from here or from [lucas-lima.xyz](https://lucas-lima.xyz), and [check the file](docs/INSTALLING.md#checking-the-file) if you want to be sure.

Many servers don't allow modified clients. Read the rules before you join one.

### The beta build
Changes arrive first in the [beta](https://lucas-lima.xyz/archives/zavz-inject), built from the latest code. Compared to 1.0.0, it finds any Minecraft 1.8.9 window that is open and also loads FDPClient Inject into Forge.

### From the source
The [workspace guide](docs/WORKSPACE.md) has what you need and each step.

## How it works
```mermaid
flowchart LR
  J[Project JAR] --> V[Recognized by<br>its contents]
  G[Open programs] --> D[Only Minecraft<br>is listed]
  V --> L[The loader goes<br>into the game]
  D --> L
  L --> A{Did Minecraft<br>answer?}
  A -->|yes| S[Injection<br>successful]
  A -->|no| E[The error and<br>what to do]
```

### Before it loads
- **The right game.** Only `java.exe` and `javaw.exe` count, and each one is recognized by its window title, its folder and the way it was started. You can choose one game or **All** of them.
- **The right file.** A JAR from another project, or the Forge one, is refused with the reason.
- **Once per game.** If that Minecraft already has the ZAVZ loader, nothing is loaded again: ZAVZ asks you to restart it.

### After it loads
ZAVZ waits up to 30 seconds for Julia and up to 5 minutes for FDPClient Inject, which prepares more things. It stops waiting if the game closes, and says so.

### Injection methods
**Detect** always uses Standard. The method you choose in **Settings** is for the process watcher and for a DLL of your own, in **Manual**.

| Method | How the DLL gets in |
|---|---|
| Standard | A new thread in the game calls `LoadLibrary` |
| Thread Hijack | A thread the game already had calls `LoadLibrary`. 64-bit only |
| Reflective | The DLL loads itself. It has to export `ReflectiveLoader` |
| Manual Map | Not ready yet. It only shows a message |

### What leaves your computer
Only your nickname, to show your avatar: the picture comes from [mc-heads.net](https://mc-heads.net). There is no account and no tracking, the news comes inside the program, and the links open in your browser.

Settings, logs and loaders are in `%USERPROFILE%\.zywl\injector`. The JARs stay where you left them.

## Development
| Command | What it does |
|---|---|
| `yarn tauri dev` | Opens ZAVZ and reloads the interface when you save a file |
| `yarn test` | Interface tests |
| `yarn run check` | ESLint, Prettier, types and the build of the interface |
| `cargo test --locked --manifest-path src-tauri/Cargo.toml` | Rust tests |
| `yarn tauri build` | Builds `ZAVZ.exe` and the installer |

On each push to `main`, [Build](.github/workflows/build.yml) runs the tests and leaves the beta ready to download, and [Lint](.github/workflows/lint.yml) checks the style. A tag like `v1.0.0` publishes a [release](.github/workflows/release.yml).

```
src/             interface, in React and TypeScript
src/load/        loaders that go inside ZAVZ.exe
src-tauri/src/   detection, injection and settings, in Rust
native/          source of the FDPClient loaders, in C++
docs/            guides and images
```

- [Building it](BUILD.md) and [setting up a workspace](docs/WORKSPACE.md).
- [Architecture](docs/ARCHITECTURE.md): the parts of the program and how they talk.
- [FDPClient Inject](docs/FDP-LUNAR.md): how it gets into Lunar, and how to rebuild its loader.
- [Changelog](CHANGELOG.md).

## Troubleshooting
- **The game isn't in the list:** wait for the Minecraft window, not just Lunar's home screen, and click the refresh button.
- **The JAR was refused:** for FDPClient, choose `fdpclient-inject-*.jar`. The other one, `FDPClient-*.jar`, is the Forge mod.
- **"The selected Julia JAR was not found":** you moved or deleted the file. Choose it again in **JAR**.
- **"The ZAVZ loader is already loaded":** that Minecraft already received a project. Close it and open it again.
- **`ZAVZ.exe` doesn't open on Windows 10:** WebView2 may be missing. The installer adds it for you.
- **Something else:** [open an issue](https://github.com/opZywl/Zavz/issues) with the message you saw. The files `zavz-inject.log` and `native.log`, in `%USERPROFILE%\.zywl\injector`, help a lot. Read them before you send them, because they have the paths of your computer.

## Contributing
Bugs, ideas and pull requests are welcome. See [how to contribute](docs/CONTRIBUTING.md) and [who makes ZAVZ](docs/TEAM.md). To talk, join the [Discord](https://discord.gg/3XRFGeqEYD).

## License
ZAVZ is open source, under the [GNU General Public License v3.0](LICENSE). You can use, change and share it, also for business. If you share a version with your changes, it has to keep this license and come with its source code. This is a summary, and the license is what counts.

ZAVZ isn't affiliated with Mojang, Microsoft or the clients it recognizes.

<p align="center">
<img src="docs/assets/zavz-logo-animated.svg" alt="The ZAVZ lotus closes and opens again" width="112"><br>
<sub>Created by <a href="https://lucas-lima.xyz">Lucas Lima (Zywl)</a> · <a href="https://github.com/opZywl">@opZywl</a></sub>
</p>
