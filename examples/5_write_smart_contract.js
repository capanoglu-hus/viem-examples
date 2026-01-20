import 'dotenv/config'
import { createWalletClient, http, publicActions, parseAbi, parseUnits, formatUnits, createPublicClient } from 'viem'
import { mainnet, sepolia } from 'viem/chains'
import { privateKeyToAccount } from 'viem/accounts'

// Import private key helper
import { promptForKey } from '../helpers/prompt.js'

const URL = "https://0xrpc.io/sep"
const ERC20_ADDRESS = "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238"
const ERC20_ABI = [
  "function decimals() view returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
  "function transfer(address _to, uint256 _value) public returns (bool success)"
]
const TO = "0xF0658664F53c6EF708Fa128C48998075fd68031a"
const FROM = "0xfEa154d26cBB3ea643E51c2747026218967edDB7"
// Setup token
const TOKEN = {
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI)
}

// Prompt for private key
const rawKey = await promptForKey()
const privateKey = rawKey.startsWith('0x') ? rawKey : `0x${rawKey}`
const account = privateKeyToAccount(privateKey)

// Setup wallet client
const walletClient = createWalletClient({
  account,
  chain: sepolia,
  transport: http(URL)
}).extend(publicActions)

// Get ERC20 balance before
const decimal = await walletClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'decimals',
})
const decimals = Number(decimal) //big int olduğu için çevirmek lazım 
const AMOUNT = parseUnits('1', decimals)
const balance = await walletClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'balanceOf',
  args: [FROM]
})
const balanceTo = await walletClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'balanceOf',
  args: [TO]
})

// Log ERC20 balances
console.log(`\n transaction before from address balance : ${formatUnits(balance,decimals)}`)
console.log(`\n transaction before to address balance : ${formatUnits(balanceTo,decimals)}`)
// Simulate transaction
const { request } = await walletClient.simulateContract({
  account,
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'transfer',
  args : [TO ,AMOUNT ]
})

// Execute transaction
const hash = await walletClient.writeContract(request)
console.log(`\n Transaction hash: ${hash}`)
// Get ERC20 balance after

const balanceAfter = await walletClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'balanceOf',
  args: [FROM]
})
const balanceToAfter = await walletClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'balanceOf',
  args: [TO]
})
// Log ERC20 balances

console.log(`\n transaction after from address balance : ${formatUnits(balanceAfter,decimals)}`)
console.log(`\n transaction after to address balance : ${formatUnits(balanceToAfter,decimals)}`)