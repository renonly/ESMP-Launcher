# ESMP Launcher

Launcher oficial do servidor **ESMP** (Minecraft 1.21.1 com NeoForge). Ele instala o jogo, mantém o modpack sempre atualizado e abre o Minecraft já pronto pra entrar no servidor.

## O que ele faz

- **Login e registro** com a conta do servidor
- **Instala e atualiza o modpack sozinho** (mods, resource packs e shaders), verificando cada arquivo
- **Java automático**: usa o do sistema ou baixa um sozinho
- **Atualização automática do launcher**, com tela de progresso na abertura
- **Novidades** do servidor, **capturas de tela** do jogo e **console** com o log
- **Ajustes**: memória RAM, tela cheia, resolução, argumentos da JVM, efeitos visuais e fundo personalizado
- Reparar arquivos e desinstalar o Minecraft (com opção de manter mundos e capturas)

## Instalação (jogadores)

Baixe o `Instalar-ESMP.exe` na [última release](https://github.com/renonly/ESMP-Launcher/releases/latest) e execute. Ele instala tudo sozinho e abre o ESMP no final. Não precisa de administrador.

## Desenvolvimento

Requer [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install
npm start            # abre o launcher em modo dev
npm run dist         # gera o instalador do launcher (dist/)
npm run dist:all     # launcher + instalador customizado
```

Pra ver a tela de atualização sem uma release de verdade (PowerShell):

```powershell
$env:ESMP_SPLASH_DEMO=1; npm start
```

## Estrutura

| Pasta / arquivo | Função |
|---|---|
| `main.js` | Processo principal: janelas, splash, auto-update |
| `preload.js`, `splash-preload.js` | Ponte segura entre o app e as telas |
| `renderer/` | Interface do launcher e da splash |
| `src/` | Lógica: login, jogo, modpack, ajustes, status do servidor |
| `src/config.js` | Nome, versão do Minecraft, loader, API e repositório |
| `installer/` | Instalador customizado (`Instalar-ESMP.exe`) |

## Publicar uma versão

1. Aumente a `version` no `package.json`.
2. Crie e envie a tag: `git tag v1.5.9 && git push origin v1.5.9`.
3. O GitHub Actions gera o launcher e o instalador e anexa tudo na release. Quem já tem o launcher recebe a atualização automaticamente.

## Dados e logs

Os dados do launcher ficam em `%APPDATA%\esmp-launcher`. O log está em `launcher.log` nessa pasta (também dá pra abrir em **Ajustes → Launcher → Ver log do launcher**).

Autor: renonly
