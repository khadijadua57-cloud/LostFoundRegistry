import { defineConfig } from "hardhat/config";
import hardhatEthers from "@nomicfoundation/hardhat-ethers";
import "dotenv/config"; // Loads environment variables from your .env file

export default defineConfig({
  plugins: [
    hardhatEthers
  ],

  solidity: "0.8.28",

  networks: {
    sepolia: {
      type: "http",
      url: "https://eth-sepolia.g.alchemy.com/v2/alch_Fe0Ba0M4ibWiDXjE7TTbe",
      accounts: ["06bdbb9307339613c289b236553b1433a2c2f800a356278cfae029320aa6865d"],
    },
  },
});