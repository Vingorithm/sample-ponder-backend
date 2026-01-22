import { createConfig } from "ponder";
import { http } from "viem";

// pake SEPOLIA sebagai blockhain & smartContract dummy
// Ponder tu cuman sebagai indexer
export default createConfig({
  chains: {
    sepolia: {
      id: 11155111,
      rpc: http(process.env.RPC_URL!),
    },
  },
  contracts: {
    DummyContract: {
      abi: [
        {
          type: "event",
          name: "Test",
          inputs: [{ name: "value", type: "uint256" }],
        },
      ],
      chain: "sepolia",
      address: "0x0000000000000000000000000000000000000000",
      startBlock: 0,
    },
  },
});