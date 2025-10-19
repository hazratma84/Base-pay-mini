import { ethers } from 'ethers'
const ERC20_ABI = [
  'function decimals() view returns (uint8)',
  'function symbol() view returns (string)',
]

export async function getERC20Decimals(address, provider) {
  try {
    const c = new ethers.Contract(address, ERC20_ABI, provider)
    return await c.decimals()
  } catch (e) { return 18 }
}
export async function getERC20Symbol(address, provider) {
  try {
    const c = new ethers.Contract(address, ERC20_ABI, provider)
    return await c.symbol()
  } catch (e) { return 'TOKEN' }
}
