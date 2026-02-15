export const CHAINS = [
  { name: "Polygon", chainId: 137, rho: "0xd00F42e9f16Cf19B6dDacb3F571871FAf0633aff", rpc: "https://polygon-rpc.com", symbol: "POL", explorer: "https://polygonscan.com", color: "#8247E5" },
  { name: "Avalanche", chainId: 43114, rho: "0xeDf10B181E092059bd9e31A71C54A32d1Bcc9707", rpc: "https://api.avax.network/ext/bc/C/rpc", symbol: "AVAX", explorer: "https://snowtrace.io", color: "#E84142" },
  { name: "BSC", chainId: 56, rho: "0x33eB18e6fA05F75e40B293682EAc45bf0d487214", rpc: "https://bsc-dataseed.binance.org", symbol: "BNB", explorer: "https://bscscan.com", color: "#F0B90B" },
  { name: "Base", chainId: 8453, rho: "0x11DaB1296613774d9AD943E69313d865C77BAD79", rpc: "https://mainnet.base.org", symbol: "ETH", explorer: "https://basescan.org", color: "#0052FF" },
  { name: "Arbitrum", chainId: 42161, rho: "0xD9473905f022CBCa6F25Ae5bd61E40199005C431", rpc: "https://arb1.arbitrum.io/rpc", symbol: "ETH", explorer: "https://arbiscan.io", color: "#28A0F0" },
  { name: "Optimism", chainId: 10, rho: "0xc7A4bDC4D6700FaBC104fFf21fabA77404ac9ea4", rpc: "https://mainnet.optimism.io", symbol: "ETH", explorer: "https://optimistic.etherscan.io", color: "#FF0420" },
  { name: "Linea", chainId: 59144, rho: "0x4B0E748705F19Bf02d6AD461Dc2276e64dcfb69B", rpc: "https://rpc.linea.build", symbol: "ETH", explorer: "https://lineascan.build", color: "#61DFFF" },
  { name: "Mode", chainId: 34443, rho: "0x439AFb69280aB9E304235a634b0795E654A06aBc", rpc: "https://mainnet.mode.network", symbol: "ETH", explorer: "https://modescan.io", color: "#DFFE00" },
  { name: "WorldChain", chainId: 480, rho: "0x22c804cbe8F4aB76dfd5EC4959Cb6fa4Dc99E047", rpc: "https://worldchain-mainnet.g.alchemy.com/public", symbol: "ETH", explorer: "https://worldscan.org", color: "#00C3FF" },
  { name: "Zora", chainId: 7777777, rho: "0xe89b8af04b384113666d008FEAf5f1beB37cF99D", rpc: "https://rpc.zora.energy", symbol: "ETH", explorer: "https://zorascan.xyz", color: "#A1723A" },
  { name: "Lisk", chainId: 1135, rho: "0xE6fF37fc33e4901a7884865cE24328bF7DF59655", rpc: "https://rpc.api.lisk.com", symbol: "ETH", explorer: "https://blockscout.lisk.com", color: "#0EBDCD" },
  { name: "Ink", chainId: 57073, rho: "0xB03a57c7CF7eC203FA4654c7148912F892014bd7", rpc: "https://rpc-gel.inkonchain.com", symbol: "ETH", explorer: "https://explorer.inkonchain.com", color: "#7B61FF" },
  { name: "Soneium", chainId: 1868, rho: "0x22c804cbe8F4aB76dfd5EC4959Cb6fa4Dc99E047", rpc: "https://rpc.soneium.org", symbol: "ETH", explorer: "https://soneium.blockscout.com", color: "#FF6B35" },
  { name: "Unichain", chainId: 130, rho: "0x0E08B68fa17a0e059F3EcA89CE00b3cda2060097", rpc: "https://mainnet.unichain.org", symbol: "ETH", explorer: "https://uniscan.xyz", color: "#FF007A" },
  { name: "Blast", chainId: 81457, rho: "0x7A838131F055a4EF10e7721ECD16bCc61081e78D", rpc: "https://rpc.blast.io", symbol: "ETH", explorer: "https://blastscan.io", color: "#FCFC03" },
  { name: "Scroll", chainId: 534352, rho: "0x2908d2622c390733F6e6757c3af036B82dd5D669", rpc: "https://rpc.scroll.io", symbol: "ETH", explorer: "https://scrollscan.com", color: "#FFEEDA" },
  { name: "zkSync", chainId: 324, rho: "0x74A24593dD6a888515C2BC86F37f7659b365e659", rpc: "https://mainnet.era.zksync.io", symbol: "ETH", explorer: "https://era.zksync.network", color: "#8C8DFC" },
];

export const RHO_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address, uint256) returns (bool)",
  "function approve(address, uint256) returns (bool)",
  "function allowance(address, address) view returns (uint256)",
  "function activated() view returns (bool)",
  "function currentEpoch() view returns (uint256)",
  "function epochVolume() view returns (uint256)",
  "function quantumPool() view returns (uint256)",
  "function totalSkimmed() view returns (uint256)",
  "function vaultCount() view returns (uint256)",
  "function negEntropyAcc() view returns (uint256)",
  "function totalGravitationalVolume() view returns (uint256)",
  "function swapCount() view returns (uint256)",
  "function getQuantumStatus() view returns (uint256, uint256, uint256, uint256, uint256)",
  "function getCapitals() view returns (uint256[9])",
  "function getRouterCount() view returns (uint256)",
  "function createVault() returns (uint256)",
  "function ownerVault(address) view returns (uint256)",
  "function depositToVault(uint256, address, uint256)",
  "function withdrawFromVault(uint256, address, uint256)",
  "function executeBasketSwap(address[], uint256, address) returns (uint256, uint256)",
  "function executeCircularBasket(address[], uint256, address) returns (uint256, uint256)",
  "function execute13PhaseSwap(address, address, uint256, address) returns (uint256, uint256)",
];

export const TARGET_PRICE = 555888.39;
export const TRUST_ROOT = "441110111613564144";

export const SUSHISWAP_PAIR_POLYGON = "0x1216a347E1CCeD5E7c5BE05c25C5914AE5016309";

// Kappa (ZEDEC V1) — Nansen-confirmed address across chains
export const KAPPA_ADDRESS_STANDARD = "0x9209f9d780ab1d370f5645c463a41af428716516";

// Full ecosystem contract suite (standard addresses across most chains)
export const ECOSYSTEM = {
  alpha:   "0xF2EBEda2D3E27189D35fda7FC0aF50ACbB37F1Ea",  // Data Nexus
  beta:    "0xbD61e074403e96d9a6318D10b02B9E86eb412412",  // Sacred Governance
  delta:   "0x31859C47FACe2c84C922CE1220cF5F2a642f3210",  // Signal Layer
  epsilon: "0x9209f9d780AB1D370f5645C463A41aF428716516",  // Aurora Compute (Nansen: "ZEDEC Token")
  zeta:    "0x1F6e20E1A498da3Ffd5F7Ebb1652409E98F57Bbd",  // The Fountain
  gamma:   "0x4cE16b120A4943DEB1578E6C5704B4578af496Be",  // Orchestrator
  eta:     "0x26E5BcfAbA3B1D7F928E3AA5B037dcB3309eBd8c",  // Geyser (placeholder)
  theta:   "0x26E5BcfAbA3B1D7F928E3AA5B037dcB3309eBd8c",  // VINO Totality
  iota:    "0xcB16208505b33c88e91306818A2959017418408b",  // Trilateral Bridge
};

// Kappa (ZEDEC V1) per-chain addresses
export const KAPPA_ADDRESSES = {
  1135:    "0xC9b202B7bB53CA825ca4ef18418f0B2d212177Ec",  // Lisk
  480:     "0xfF2Ad0FAB6CFB24BEF7B850BD216D5fd7FfdfaA9",  // WorldChain
  7777777: "0x556a5Ab90110e56f1C30Ab56300B2c98F2146cb4",  // Zora
  57073:   "0x239795Bd6453E79b2A7f33c243D979f933a6BA10",  // Ink
  34443:   "0xbeC885D3feddaac1A9294fb2f01f5C9d79c83779",  // Mode
  1868:    "0xfF2Ad0FAB6CFB24BEF7B850BD216D5fd7FfdfaA9",  // Soneium
  130:     "0xd1af97dd782E04D58A63eBB58E6F80A0d114fD91",  // Unichain
  8453:    "0x806C5e1951Ac19E53DB5cD89FA84f7D1F4B470F7",  // Base
  42161:   "0xC09549705128Bd0e0b0FF7056095b1000f3082D4",  // Arbitrum
  81457:   "0xfF2Ad0FAB6CFB24BEF7B850BD216D5fd7FfdfaA9",  // Blast
  534352:  "0xfF2Ad0FAB6CFB24BEF7B850BD216D5fd7FfdfaA9",  // Scroll
  59144:   "0xDac6CdC7e4426BB42a64C7692aB9A7F7E593a46e",  // Linea
  10:      "0xe71933dB53e94C8b9536AAfAc45503F69112642e",  // Optimism
  56:      "0xdAeF96d8e25FDCf6Fc7db92F41D70b9225E3C152",  // BSC
  43114:   "0x385c3DeCB5753814c33652E11450A5AA410092d1",  // Avalanche
};

// DEX Liquidity Pools (Nansen-confirmed + ours)
export const LIQUIDITY_POOLS = [
  { dex: "SushiSwap", chain: "Polygon", pair: "WMATIC/ZEDEC-V2", address: "0x1216a347E1CCeD5E7c5BE05c25C5914AE5016309", token: "rho" },
  { dex: "QuickSwap", chain: "Polygon", pair: "WMATIC/ZEDEC-V1", address: "0xfA17758b069891d62ca1bcFce25146df5d4fdf61", token: "kappa" },
  { dex: "Aerodrome", chain: "Base", pair: "WETH/ZEDEC-V1", address: "", token: "kappa" },
];
