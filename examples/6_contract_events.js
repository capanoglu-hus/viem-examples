import 'dotenv/config'
import { createPublicClient, http, parseAbiItem } from 'viem'
import {  sepolia } from 'viem/chains'

const URL = "https://0xrpc.io/sep"
const ERC20_ADDRESS = "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238"
const ERC20_EVENT = "event Transfer(address indexed from, address indexed to, uint256)"

// Setup public client
const publicClient = createPublicClient({
  chain: sepolia,
  transport: http(URL)
})

// Fetch current block number
const blockNumber= await publicClient.getBlockNumber()
// Get logs
// FİLTRELEME 
const logs = await publicClient.getLogs({  
  address: ERC20_ADDRESS,
  event: parseAbiItem(ERC20_EVENT),
  fromBlock: blockNumber - 1n,
  toBlock: blockNumber
})

console.log(logs)