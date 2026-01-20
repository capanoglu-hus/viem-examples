import 'dotenv/config'
import { createPublicClient, http, parseAbi, formatUnits } from 'viem'
import { mainnet } from 'viem/chains'

const ERC20_ADDRESS = '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48'
const ERC20_ABI  = [
  "function name() public view returns (string)",
  "function symbol() public view returns (string)",
  "function decimals() public view returns (uint8)",
  "function totalSupply() public view returns (uint256)",
  "function balanceOf(address _owner) public view returns (uint256 balance)"
]
// Setup public client
const publicClient = createPublicClient({
  chain: mainnet,
  transport: http()
})

// Setup token

// Call contract functions

const name = await publicClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'name',
})
//symbol
const symbol = await publicClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'symbol',
})
// DECİMALS 
const decimals = await publicClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'decimals',
})
//totalsupply
const totalsupply = await publicClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'totalSupply',
})
//balances 
const balances = await publicClient.readContract({
  address: ERC20_ADDRESS,
  abi: parseAbi(ERC20_ABI),
  functionName: 'balanceOf',
  args: ['0x08b00cEEE2Fb66029B53D76110B19eeAabfd1e65']
})
// Log token details
console.log(`\n reading from ${ERC20_ADDRESS} \n`)
console.log(`\n name: ${name} \n`)
console.log(`\n symbol: ${symbol} \n`)
console.log(`\n decimals: ${decimals} \n`)
console.log(`\n totalSupply: ${totalsupply} \n`)

// Get ERC20 balance
console.log(`\n 0x08b00cEEE2Fb66029B53D76110B19eeAabfd1e65 address balances: ${formatUnits(balances,decimals)} \n`)
