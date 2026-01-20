import { createWalletClient, http } from 'viem'
import {  sepolia  } from 'viem/chains'
import { privateKeyToAccount } from 'viem/accounts'
// Import private key helper
import { promptForKey } from '../helpers/prompt.js'

// Prompt for private key
const privateKey = await promptForKey()
const priv = privateKey.startsWith('0x') ? privateKey : `0x${privateKey}` 
const account = privateKeyToAccount(priv)

// Setup wallet client
const client = createWalletClient({ 
  account, 
  chain: sepolia,
  transport: http("https://0xrpc.io/sep")
})

// Get address tied to private key provided
const [address] = await client.getAddresses() 
console.log(` account address : ${address}`)