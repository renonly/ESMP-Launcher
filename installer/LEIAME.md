# Instalador do ESMP

Gerar: `cd installer && npm install && npm run dist` (ou deixe o GitHub Actions fazer na release).

Tela única, estilo instalador do Claude: abre, baixa o launcher com progresso (`% (X de Y MB)`), instala no local
padrão (`%LOCALAPPDATA%\Programs\ESMP Launcher`) e abre o ESMP sozinho. Sem boas-vindas e sem escolher pasta.

Ele é leve: NÃO embute o launcher. Na hora de instalar, baixa o `ESMP-Launcher-Setup-*.exe` da última release do GitHub.
Por isso a release precisa ter esse arquivo anexado (o electron-builder já faz isso).
