import { createConfig, http, injected } from "wagmi";
import { baseSepolia } from "./chain";
import { baseSepoliaRpcUrl } from "./config";

export const wagmiConfig = createConfig({
  chains: [baseSepolia],
  connectors: [injected({ shimDisconnect: true })],
  transports: {
    [baseSepolia.id]: http(baseSepoliaRpcUrl),
  },
  ssr: true,
});
