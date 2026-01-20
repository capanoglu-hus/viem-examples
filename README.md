# Viem Interaction Scripts 🧪

This repository contains a collection of scripts demonstrating how to interact with EVM-compatible blockchains (Sepolia, Base, Mainnet) using the [Viem](https://viem.sh/) library.

The project covers essential blockchain operations ranging from basic balance checks to complex smart contract interactions and event filtering.

## 🚀 Features

Here is a summary of the concepts implemented in this repository:

- **Client Setup:** Initializing `PublicClient` for reading data and `WalletClient` for signing transactions.
- **Information Checking:**
  - Fetching native using `getBlockNumber`,`getTransaction` ,`getAddresses`
- **Balance Checking:**
  - Fetching native ETH balances using `getBalance`
  - Fetching ERC-20 token balances and contract information using `readContract`.
  - Formatting units (Wei to Ether) using `formatEther` and `formatUnits`.
- **Transactions:**
  - Sending native ETH transfers.
  - Handling chain ID mismatches and RPC configurations.
- **Smart Contract Interactions:**
  - **Read:** Parsing ABI and calling view functions (`name`, `symbol`, `decimals`).
  - **Write:** Executing state-changing functions like ERC-20 `transfer`.
 
- **Event Logs:** Filtering and fetching historical ERC-20 `Transfer` events.

## 🛠 Technologies

- **Runtime:** Node.js
- **Library:** [Viem](https://viem.sh/) (TypeScript Interface for Ethereum)
- **Utilities:** dotenv (Environment variable management)


