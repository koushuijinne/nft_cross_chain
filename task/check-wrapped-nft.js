// const { task } = require("hardhat/config")

// task("check-wrapped-nft")
//     .addParam("tokenid", "tokenid to check")
//     .setAction(async(taskArgs, hre) => {
//     const tokenId = taskArgs.tokenid
//     const {firstAccount} = await getNamedAccounts()
//     const nft = await ethers.getContract("WrappedNFT", firstAccount)

//     console.log("checking status of ERC-721")
//     const totalSupply = await nft.totalSupply()
//     console.log(`there are ${totalSupply} tokens under the collection`)
//     const owner = await nft.ownerOf(tokenId)
//     console.log(`TokenId: ${tokenId}, Owner is ${owner}`)

// })

// module.exports = {}

const { task } = require("hardhat/config")

// todo: 等待方式与等待区块确认数结合更好一些
// 等待函数，用于延迟执行
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms))

task("check-wrapped-nft")
    .addParam("tokenid", "tokenid to check")
    .addOptionalParam("waittime", "等待时间（秒），默认5秒", "5")
    .setAction(async(taskArgs, hre) => {
    const tokenId = taskArgs.tokenid
    const waitTime = parseInt(taskArgs.waittime) || 5
    const {firstAccount} = await getNamedAccounts()
    const nft = await ethers.getContract("WrappedNFT", firstAccount)

    console.log("checking status of ERC-721")
    const totalSupply = await nft.totalSupply()
    console.log(`there are ${totalSupply} tokens under the collection`)
    
    // 等待几秒钟，确保跨链消息处理完成
    console.log(`等待 ${waitTime} 秒以确保跨链消息处理完成...`)
    await sleep(waitTime * 1000)
    console.log("等待完成，开始查询代币信息...")
    
    // 尝试查询代币所有者，如果失败则重试
    let owner
    let retries = 3
    let retryDelay = 2 // 秒
    
    while (retries > 0) {
        try {
            owner = await nft.ownerOf(tokenId)
            console.log(`TokenId: ${tokenId}, Owner is ${owner}`)
            break
        } catch (error) {
            retries--
            if (retries > 0) {
                console.log(`查询失败，${retryDelay} 秒后重试... (剩余 ${retries} 次)`)
                await sleep(retryDelay * 1000)
            } else {
                console.error(`无法查询 tokenId ${tokenId}，可能尚未铸造或已被销毁`)
                throw error
            }
        }
    }

})

module.exports = {}