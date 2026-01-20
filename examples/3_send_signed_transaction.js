
import { createWalletClient,createPublicClient,formatUnits, http, publicActions, parseUnits } from 'viem'
import { sepolia } from 'viem/chains'
import { privateKeyToAccount } from 'viem/accounts'

// Import private key helper
import { promptForKey } from '../helpers/prompt.js'



// Prompt for private key
const rawKey = await promptForKey()
const privateKey = rawKey.startsWith('0x') ? rawKey : `0x${rawKey}`
const account = privateKeyToAccount(privateKey)

// Setup wallet client
const walletClient = createWalletClient({
  account,
  chain: sepolia,
  transport: http("https://0xrpc.io/sep")
}).extend(publicActions)

// Get address tied to private key provided
const [sender] = await walletClient.getAddresses()
console.log(`\nSender address: ${sender}`)

// Get balances
/* public client olması gerek acounttan ulaşamıyorsun ikisini birlikte 
 extends ile ekliyorsun gibi -- public Actions
const client = createPublicClient({
    chain:base,
    transport: http("https://0xrpc.io/sep") // testnet sepolia 
})
const balance = await client.getBalance({ 
  address: sender,
})
console.log(`\nSender address balances: ${formatUnits(balance,18)}`)

*/
const balance = await walletClient.getBalance({
  address : sender
})
console.log(`\n Sender address balances: ${formatUnits(balance,18)}`)
// Send transaction
const hash = await walletClient.sendTransaction({ 
  to: '0xF0658664F53c6EF708Fa128C48998075fd68031a',
  value: parseUnits('0.005' , 18)
})

console.log(`\ntransaction hash: ${hash}`)
// Get balances
const afterBalance = await walletClient.getBalance({
  address : sender
})
const toBalance = await walletClient.getBalance({
  address: '0xF0658664F53c6EF708Fa128C48998075fd68031a'
})

console.log(` \n from balance : ${formatUnits(afterBalance,18)} eth  \n to balance : ${formatUnits(toBalance,18)} eth`)
// Log balances