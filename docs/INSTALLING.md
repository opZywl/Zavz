# ZAVZ
![Minecraft](https://img.shields.io/badge/game-Minecraft-brightgreen)  
A desktop app that loads a chosen Java project into a running Minecraft 1.8.9 process.

Website: [lucas-lima.xyz](https://lucas-lima.xyz)  
Latest [github-actions](https://github.com/opZywl/Zavz/actions/workflows/build.yml?query=event%3Apush)  
Discord: [discord.gg/3XRFGeqEYD](https://discord.gg/3XRFGeqEYD)

## How To Install ZAVZ?
ZAVZ runs on Windows 10 and 11, 64-bit. It can load two projects: Julia Visuals and FDPClient Inject.

- **Step 1:** Download the installer, `ZAVZ_1.0.0_x64-setup.exe`, from the [latest release](https://github.com/opZywl/Zavz/releases/latest) and run it. `ZAVZ.exe`, in the same place, opens without installing
- **Step 2:** Download the JAR of your project and keep it in any folder: `julia-*.jar` from the [Julia releases](https://github.com/opZywl/JuliaVisuals/releases/latest), or `fdpclient-inject-*.jar` from the [FDPClient releases](https://github.com/SkidderMC/FDPClient/releases/latest)
- **Step 3:** Open Minecraft 1.8.9 and wait for its window
- **Step 4:** In ZAVZ, click **JAR**, choose the file, then click **Save selection**
- **Step 5:** With Julia, click **Start**, then **Detect**, select the game, then **Inject**. With FDPClient Inject, click **Inject**, then **Inject into running Lunar**, select the game, then **Inject**

Restart Minecraft before switching projects.

The github-actions link above has the beta, built from the latest code. GitHub asks you to sign in to download it. You can also build ZAVZ yourself by following [WORKSPACE.md](WORKSPACE.md).

## Checking the file
The release has a `SHA256SUMS.txt` with the SHA-256 of each file. In the folder where you saved ZAVZ, open PowerShell and run:

```powershell
Get-FileHash .\ZAVZ.exe
```

The result has to be the same as in the list.

## Where ZAVZ keeps its files
ZAVZ keeps its settings, logs and loaders in `%USERPROFILE%\.zywl\injector`. The JARs stay in the folder where you saved them. If you move one, choose it again in **JAR**.

## Antivirus warnings
The `.exe` files aren't signed, so Windows may warn you the first time: choose **More info** and then **Run anyway**. Antivirus tools can also flag injectors, including ZAVZ, because malware uses similar techniques. The source code is in this repository if you want to check it.
