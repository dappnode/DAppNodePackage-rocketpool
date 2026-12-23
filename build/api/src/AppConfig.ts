import shelljs from "shelljs";

interface Config {
  network: string;
  brainAPIUrl: string;
  brainUIUrl: string;
  w3sUrl: string;
  rpExplorerUrl: string;
  beaconchaInUrl: string;
  explorerUrl: string;
  package: string;
  feeRecipient: string;
}

class AppConfig {
  private static instance: AppConfig;
  private config: Config;

  private constructor() {
    const network = shelljs.exec(`echo $NETWORK`).stdout.trim() || "hoodi";
    const isMainnet = network === "mainnet";
    const w3sSuffix = isMainnet ? "" : "-hoodi";
    const networkPrefix = isMainnet ? "" : "hoodi.";
    this.config = {
      network: network,
      brainAPIUrl: `http://brain.web3signer${w3sSuffix}.dappnode:3000`,
      brainUIUrl: `http://brain.web3signer${w3sSuffix}.dappnode`,
      w3sUrl: `http://web3signer.web3signer${w3sSuffix}.dappnode:9000`,
      rpExplorerUrl: `https://${networkPrefix}rocketscan.io`,
      beaconchaInUrl: `https://${networkPrefix}beaconcha.in`,
      explorerUrl: `https://${networkPrefix}etherscan.io`,
      package: isMainnet ? `rocketpool.dnp.dappnode` : `rocketpool-testnet.public.dappnode`,
      // Rocket Pool smoothing pool address of each network
      feeRecipient: isMainnet
        ? "0xd4e96ef8eee8678dbff4d535e033ed1a4f7605b7"
        : "0xa347c391bc8f740caba37672157c8aacd08ac567",
    };
  }

  public static getInstance(): AppConfig {
    if (!AppConfig.instance) {
      AppConfig.instance = new AppConfig();
    }
    return AppConfig.instance;
  }

  public getConfig(): Config {
    return this.config;
  }
}
const appConfig = AppConfig.getInstance();
export default appConfig;