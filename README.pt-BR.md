<div align="center">
<img src="docs/assets/zavz-banner.svg" alt="ZAVZ Injector: um lótus rosa abre pétala por pétala enquanto a barra enche e a injeção termina" width="100%">
<h3>Coloque o Julia Visuals ou o FDPClient em um Minecraft 1.8.9 que já está aberto.</h3>
<p>O ZAVZ acha o jogo, carrega o projeto que você escolheu e só diz que deu certo depois que o Minecraft confirma.</p>

<a href="https://github.com/opZywl/Zavz/actions/workflows/build.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/opZywl/Zavz/build.yml?branch=main&label=build&color=ff0aaf&style=flat-square&labelColor=0b0b0f" alt="Build"></a>
<a href="https://github.com/opZywl/Zavz/actions/workflows/lint.yml?query=branch%3Amain"><img src="https://img.shields.io/github/actions/workflow/status/opZywl/Zavz/lint.yml?branch=main&label=lint&color=ff0aaf&style=flat-square&labelColor=0b0b0f" alt="Lint"></a>
<a href="https://github.com/opZywl/Zavz/releases/latest"><img src="https://img.shields.io/github/v/release/opZywl/Zavz?label=baixar&color=ff0aaf&style=flat-square&labelColor=0b0b0f" alt="Última versão"></a>
<img src="https://img.shields.io/badge/Minecraft-1.8.9-ff0aaf?style=flat-square&labelColor=0b0b0f" alt="Minecraft 1.8.9">
<img src="https://img.shields.io/badge/Tauri-2-ff0aaf?style=flat-square&labelColor=0b0b0f" alt="Tauri 2">
<a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-GPL--3.0-ff0aaf?style=flat-square&labelColor=0b0b0f" alt="Licença GPL-3.0"></a>

Baixe: <a href="https://github.com/opZywl/Zavz/releases/latest">ZAVZ para Windows</a><br>
Site: <a href="https://lucas-lima.xyz">lucas-lima.xyz</a><br>
Discord: <a href="https://discord.gg/3XRFGeqEYD">discord.gg/3XRFGeqEYD</a><br>
Read it in <a href="README.md">English</a><br>
</div>

## Demonstração
<p align="center">
<img src="docs/assets/demo.webp" alt="O ZAVZ em uso: o Lunar Client é escolhido, o JAR do Julia é selecionado, os jogos abertos aparecem na lista, o Julia é carregado no jogo e as configurações são salvas" width="100%">
</p>

<p align="center"><sub>Gravado a partir da interface real, com jogos e arquivos de exemplo. A janela fechando dentro do lótus é um efeito da gravação.</sub></p>

## A ideia
No Forge, o mod vai para a pasta `mods` e o jogo precisa abrir de novo. O ZAVZ vai por outro caminho: você abre o cliente que já usa, escolhe um projeto, e ele entra no Minecraft que está rodando. Os arquivos do jogo não mudam, então, quando você fecha o Minecraft, o projeto sai junto.

| Projeto | O que ele traz | Feito para |
|---|---|---|
| [Julia Visuals](https://github.com/opZywl/JuliaVisuals) | Céus animados, armas em 3D, rastros e uma HUD só sua. Só a sua tela muda | Lunar Client e Forge 1.8.9 |
| [FDPClient Inject](https://fdpinfo.github.io) | O FDPClient, com os módulos e a ClickGUI dele | O Lunar Client 1.8.9 oficial |

No Forge você não precisa do ZAVZ: os dois têm um JAR para a pasta `mods`. Use só um dos dois jeitos por vez.

A interface é em inglês.

## Do seu cliente até o jogo
<table>
<tr>
<td width="50%"><img src="docs/assets/01-client.webp" alt="Escolha do cliente: Auto detect, CMCLIENT, Badlion, Lunar, CheatBreaker, Vanilla e Forge, com o Lunar Client marcado"></td>
<td width="50%"><img src="docs/assets/02-project.webp" alt="Escolha do projeto: Julia e FDPClient Inject, cada um com o caminho do JAR, e o Julia marcado"></td>
</tr>
<tr>
<td valign="top"><b>1. Escolha o cliente.</b> O <b>Auto detect</b> procura todos eles. Se você tem mais de um aberto, diga qual o ZAVZ deve procurar.</td>
<td valign="top"><b>2. Escolha o projeto.</b> O JAR pode estar em qualquer pasta. O ZAVZ reconhece pelo que tem dentro, mesmo que você tenha mudado o nome, e lembra onde ele está.</td>
</tr>
<tr>
<td><img src="docs/assets/03-detect.webp" alt="Jogos encontrados: All, LunarClient, BadlionClient e Forge, com o número de cada processo, e o Lunar selecionado"></td>
<td><img src="docs/assets/04-inject.webp" alt="Injeção em andamento, com a barra em três quartos e o aviso de que o ZAVZ espera a confirmação do Minecraft"></td>
</tr>
<tr>
<td valign="top"><b>3. Ache o jogo.</b> O <b>Detect</b> mostra só os jogos de Minecraft abertos. Outros programas em Java e a tela inicial do Lunar ficam de fora.</td>
<td valign="top"><b>4. Espere a resposta.</b> O projeto precisa responder de dentro do jogo. Se não responder, ou se o Minecraft fechar, você vê o erro, e não um falso sucesso.</td>
</tr>
<tr>
<td><img src="docs/assets/05-watch.webp" alt="FDPClient Inject sem nenhum jogo aberto, esperando o Lunar abrir"></td>
<td><img src="docs/assets/06-settings.webp" alt="Configurações: processo, método de injeção, vigia do processo e fechamento automático ligados, e privacidade para lives"></td>
</tr>
<tr>
<td valign="top"><b>5. Ou deixe esperando.</b> Com o FDPClient Inject, o <b>Watch next Lunar startup</b> carrega assim que o jogo abre, uma vez por jogo.</td>
<td valign="top"><b>6. Configure uma vez.</b> O ZAVZ pode vigiar o processo que você escolher, fechar sozinho quando terminar e esconder o seu nick durante a live.</td>
</tr>
</table>

## Como começar
Baixe um arquivo da [última versão](https://github.com/opZywl/Zavz/releases/latest). O ZAVZ roda no Windows 10 e 11, de 64 bits.

| Arquivo | O que é |
|---|---|
| `ZAVZ_1.0.0_x64-setup.exe` | Instalador. Põe o ZAVZ no menu Iniciar |
| `ZAVZ.exe` | Portátil. Não instala nada, é só dar dois cliques |

Depois pegue o JAR do seu projeto e guarde em qualquer pasta:

| Projeto | JAR |
|---|---|
| Julia Visuals | `julia-*.jar`, nas [versões do Julia](https://github.com/opZywl/JuliaVisuals/releases/latest) |
| FDPClient Inject | `fdpclient-inject-*.jar`, nas [versões do FDPClient](https://github.com/SkidderMC/FDPClient/releases/latest) |

1. Abra o Minecraft 1.8.9 e espere a janela dele. No Lunar, a tela inicial ainda não é o jogo.
2. No ZAVZ, clique em **JAR**, escolha o arquivo e clique em **Save selection**.
3. Carregue:
   - **Julia:** clique em **Start**, depois em **Detect**, escolha o jogo e clique em **Inject**.
   - **FDPClient Inject:** clique em **Inject**, depois em **Inject into running Lunar**, escolha o jogo e clique em **Inject**.
4. Espere aparecer **Injection successful** e volte ao jogo. No Lunar, o `Ctrl` da direita abre o menu dos dois.

Para carregar outro projeto ou uma versão nova, reinicie o Minecraft antes.

O `.exe` não tem assinatura digital, então o Windows pode avisar na primeira vez: escolha **Mais informações** e depois **Executar assim mesmo**. O antivírus também pode acusar qualquer injetor, porque vírus usam as mesmas técnicas. Baixe o ZAVZ só daqui ou do [lucas-lima.xyz](https://lucas-lima.xyz) e, se quiser ter certeza, [confira o arquivo](docs/INSTALLING.md#checking-the-file) (guia em inglês).

Muitos servidores não permitem cliente modificado. Leia as regras antes de entrar em um.

### A versão beta
As mudanças chegam primeiro na [beta](https://lucas-lima.xyz/archives/zavz-inject), feita com o código mais novo. Comparada com a 1.0.0, ela acha qualquer janela aberta do Minecraft 1.8.9 e também carrega o FDPClient Inject no Forge.

### Pelo código
O [guia do ambiente](docs/WORKSPACE.md), em inglês, tem o que você precisa e cada passo.

## Como funciona
```mermaid
flowchart LR
  J[JAR do projeto] --> V[Reconhecido pelo<br>que tem dentro]
  G[Programas abertos] --> D[Só o Minecraft<br>entra na lista]
  V --> L[O carregador<br>entra no jogo]
  D --> L
  L --> A{O Minecraft<br>respondeu?}
  A -->|sim| S[Injeção<br>concluída]
  A -->|não| E[O erro e<br>o que fazer]
```

### Antes de carregar
- **O jogo certo.** Só contam o `java.exe` e o `javaw.exe`, e cada um é reconhecido pelo título da janela, pela pasta e pelo jeito como foi aberto. Você pode escolher um jogo ou **All** (todos).
- **O arquivo certo.** O JAR de outro projeto, ou o do Forge, é recusado com o motivo.
- **Uma vez por jogo.** Se aquele Minecraft já tem o carregador do ZAVZ, nada é carregado de novo: o ZAVZ pede para você reiniciar o jogo.

### Depois de carregar
O ZAVZ espera até 30 segundos pelo Julia e até 5 minutos pelo FDPClient Inject, que prepara mais coisas. Se o jogo fechar, ele para de esperar e avisa.

### Métodos de injeção
O **Detect** sempre usa o Standard. O método que você escolhe em **Settings** vale para o vigia do processo e para uma DLL sua, no modo **Manual**.

| Método | Como a DLL entra |
|---|---|
| Standard | Uma thread nova no jogo chama `LoadLibrary` |
| Thread Hijack | Uma thread que o jogo já tinha chama `LoadLibrary`. Só em 64 bits |
| Reflective | A DLL se carrega sozinha. Ela precisa exportar `ReflectiveLoader` |
| Manual Map | Ainda não está pronto. Só mostra um aviso |

### O que sai do seu computador
Só o seu nick, para mostrar o seu avatar: a imagem vem do [mc-heads.net](https://mc-heads.net). Não há cadastro nem rastreio, as notícias vêm dentro do programa, e os links abrem no seu navegador.

Configurações, registros e carregadores ficam em `%USERPROFILE%\.zywl\injector`. Os JARs ficam onde você deixou.

## Desenvolvimento
| Comando | O que faz |
|---|---|
| `yarn tauri dev` | Abre o ZAVZ e recarrega a interface quando você salva um arquivo |
| `yarn test` | Testes da interface |
| `yarn run check` | ESLint, Prettier, tipos e a compilação da interface |
| `cargo test --locked --manifest-path src-tauri/Cargo.toml` | Testes do Rust |
| `yarn tauri build` | Gera o `ZAVZ.exe` e o instalador |

A cada push na `main`, o [Build](.github/workflows/build.yml) roda os testes e deixa a beta pronta para baixar, e o [Lint](.github/workflows/lint.yml) confere o estilo. Uma tag como `v1.0.0` publica uma [release](.github/workflows/release.yml).

```
src/             interface, em React e TypeScript
src/load/        carregadores que vão dentro do ZAVZ.exe
src-tauri/src/   detecção, injeção e configurações, em Rust
native/          código dos carregadores do FDPClient, em C++
docs/            guias e imagens
```

Os guias são em inglês:

- [Compilando](BUILD.md) e [preparando o ambiente](docs/WORKSPACE.md).
- [Arquitetura](docs/ARCHITECTURE.md): as partes do programa e como elas conversam.
- [FDPClient Inject](docs/FDP-LUNAR.md): como ele entra no Lunar e como recompilar o carregador.
- [Changelog](CHANGELOG.md): o que mudou.

## Resolução de problemas
- **O jogo não aparece na lista:** espere a janela do Minecraft, não só a tela inicial do Lunar, e clique no botão de atualizar.
- **O JAR foi recusado:** para o FDPClient, escolha o `fdpclient-inject-*.jar`. O outro, `FDPClient-*.jar`, é o mod do Forge.
- **"The selected Julia JAR was not found":** você moveu ou apagou o arquivo. Escolha de novo em **JAR**.
- **"The ZAVZ loader is already loaded":** aquele Minecraft já recebeu um projeto. Feche e abra o jogo.
- **O `ZAVZ.exe` não abre no Windows 10:** pode faltar o WebView2. O instalador põe para você.
- **Outro problema:** [abra uma issue](https://github.com/opZywl/Zavz/issues) com a mensagem que apareceu. Os arquivos `zavz-inject.log` e `native.log`, em `%USERPROFILE%\.zywl\injector`, ajudam bastante. Leia antes de mandar, porque eles têm os caminhos do seu computador.

## Como contribuir
Erros, ideias e pull requests são bem-vindos. Veja [como contribuir](docs/CONTRIBUTING.md) e [quem faz o ZAVZ](docs/TEAM.md), em inglês. Para conversar, entre no [Discord](https://discord.gg/3XRFGeqEYD).

## Licença
O ZAVZ é aberto, sob a [GNU General Public License v3.0](LICENSE). Você pode usar, mudar e compartilhar, também em um negócio. Se compartilhar uma versão com as suas mudanças, ela precisa manter esta licença e vir com o código-fonte. Isto é um resumo, e o que vale é a licença.

O ZAVZ não tem ligação com a Mojang, com a Microsoft nem com os clientes que ele reconhece.

<p align="center">
<img src="docs/assets/zavz-logo-animated.svg" alt="O lótus do ZAVZ fecha e abre de novo" width="112"><br>
<sub>Criado por <a href="https://lucas-lima.xyz">Lucas Lima (Zywl)</a> · <a href="https://github.com/opZywl">@opZywl</a></sub>
</p>
