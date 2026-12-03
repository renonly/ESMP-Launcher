module.exports = {
  SERVER_NAME: "ESMP",
  GITHUB_REPO: "renonly/ESMP-Launcher",
  API_URL: "https://lsmp-api.bsbr.workers.dev/",
  SERVER_HOST: "sd-br2.blazebr.com:26490",     
  SERVER_PORT: "25565",
  MC_VERSION: "1.21.1",
  FABRIC_LOADER: "0.16.5",
  NEOFORGE_LOADER: "21.1.264", 
  // true = o launcher usa SEMPRE o NEOFORGE_LOADER acima e ignora o loader.version que vem do manifesto da API.
  // Deixe false para voltar a seguir o manifesto.
  FORCE_NEOFORGE: true,
  FORGE_LOADER: "52.1.0", 
  // Conecta no servidor assim que o jogo carregar (antes era um botão em Ajustes).
  AUTO_CONNECT: false,
  DEFAULT_RAM_GB: 4,
  
  MANAGED_DIRS: ["mods", "resourcepacks", "shaderpacks"],
  PRESERVE_DIRS: ["config"],
};
