// Import packages
import { createPublicClient, formatUnits, http } from "viem";
import {sepolia} from 'viem/chains'
// Setup client connection
const client = createPublicClient({
    chain:sepolia,
    transport: http("https://0xrpc.io/sep") // testnet sepolia 
})
// Fetch current block number
const bloknumber = await client.getBlockNumber();
console.log(`current block number: ${bloknumber}`)
// Get balance of an address
// wei sonucu dönüyor 
const address = '0xaD9F935bA3c0b1eD22eF90E9cB6230B034383B5b'
const balance = await client.getBalance({ 
  address: address,
})
console.log(` eth  ${address} balance : ${formatUnits(balance,18)}`)

// example 
// get Transaction 

const transaction = await client.getTransaction({ 
  hash: '0xd1d1714482d92a5ea8539d51cfeb71927b0af1c4b8808677d3b0d8a5306c4007'
})

console.log(` transaction  information : \n form : ${transaction.from} \n to : ${transaction.to} \n balance: ${formatUnits(transaction.value,18)} `)

//estimateMax gas 
const maxPriorityFeePerGas = await client.estimateMaxPriorityFeePerGas()
console.log(` maxPriorityFeePerGas : ${formatUnits(maxPriorityFeePerGas,9)} gwei`)