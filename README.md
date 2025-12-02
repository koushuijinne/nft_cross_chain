# 第六课 Lesson 6
[中文](#内容介绍) | [English](#introduction)
## 内容介绍
这是第六课的代码部分，在这部分代码中，我们构建一个 ERC721 的合约，让这个合约可以被从 bsc_test 区块链被跨链跨到 Fuji 区块链。<br>

完成整个过程需要先在 bsc_test 区块链部署合约：
- ERC-721合约 MyToken：这个合约是我们需要用到的 NFT
- NFTPoolLockAndRelease：用来锁定用户合约，并且执行跨链操作，在 Fuji 区块链上铸造一个新的 NFT

在 Fuji 区块链上部署合约
- 基于 ERC-721 合约的包装合约 WrappedMyToken：这个合约会用来铸造和燃烧 NFT，因为 NFT 的主合约在 bsc_test 上，所在 Fuji 的 NFT 合约需要先进行铸造。
- NFTPoolMintAndBurn：通过 `ccipReceive` 来接受跨链消息，然后基于消息内容铸造 NFT，同时在 Fuji 中的 NFT 跨链回到 bsc_test 的时候，将 NFT 进行燃烧。

## 如何使用
1. 将 repo clone到本地：
`git clone https://github.com/smartcontractkit/Web3_tutorial_Chinese.git`

2. 进入 lesson-6 文件夹
`cd Web3_tutorial_Chinese/lesson-6`

3. 安装 npm package：`npm install`

4. 测试合约：`npx hardhat test`，此过程使用到了 chainlink-local，会在链下模拟 ccip 行为

5. 通过 env-enc 添加配置信息：
```
npx env-enc set-pw
```
添加密码
添加配置信息：
```
npx env-enc set
```
依次加入环境变量：
```
PRIVATE_KEY
BSC_TEST_RPC_URL
FUJI_RPC_URL
```
// 以太坊和sepolia很慢，用bsc_testnet代替
// 用fuji 代替amoy，因为fuji测试币多，方便
6. 在 source chain 部署合约：`npx hardhat deploy --tags sourcechain --network bsc_test`，如果你在上一步使用的不是 bsc_test 和 amoy，那么请相应调整 network 名字

你会看到类似提示：
```
Nothing to compile
Deploying the nft contract
deploying "MyToken" (tx: 0xfde76ce2f029fc0ee2b76d114f6af1d1aa9858307ae83cbb3169298d96f551f4)...: deployed at 0xeaAF9F638A8b9C3B675F78d9EF43f42B156598ba with 2649530 gas
MyToken is deployed!
non local environment: sourcechain router: 0xE1053aE1857476f36A3C62580FF9b016E8EE8F6f, link token: 0x84b9B910527Ad5C03A9Ca831909E21e236EA7b06
NFT address: 0xeaAF9F638A8b9C3B675F78d9EF43f42B156598ba
deploying the lmn pool
deploying "NFTPoolLockAndRelease" (tx: 0x968c40b462698d39c9aeb2c18570895c6b6b8ec536dee8bc657672d45770ad11)...: deployed at 0xe10be15046EdAc5Cb0667faf964Cb6aF93d4B6dD with 2564601 gas
lmn pool deployed
```
7. 在 dest chain 部署合约：`npx hardhat deploy --tags destchain --network fuji` 如果你在上一步使用的不是 bsc_test 和 amoy，那么请相应调整 network 名字
你会看到类似提示
```
Nothing to compile
deploying wrapped NFT on destination chain
deploying "WrappedNFT" (tx: 0x1eeaed6fabecdd1ba8a17428ea3052a0694411424dd1e08d2f73892d5d220a81)...: deployed at 0x731bBd8EA0d67be626bADac96363b7744Ea1A53d with 2661107 gas
deployed wrapped nft
get the parameters: 0xF694E193200268f9a4868e4Aa017A0118C9a8177, 0x0b9d5D9136855f6FEc3c0993feE6E9CE8a297846, 0x731bBd8EA0d67be626bADac96363b7744Ea1A53d
deploying nftPoolBurnAndMint
deploying "NFTPoolBurnAndMint" (tx: 0x2bf5434d26fd8758576e5d2ec4dc723046c66840f8776d0949cc6732fa0a1eb7)...: deployed at 0xE1A4f40ddceAFdc3122F33636F81836445B1D724 with 2489968 gas
nftPoolBurnAndMint deployed
```

8. 铸造 nft：`npx hardhat mint-nft --network bsc_test`
```
nft address is 0xeaAF9F638A8b9C3B675F78d9EF43f42B156598ba
minting NFT...
NFT minted, tokenId is 0
```

9. 查看 nft 状态：`npx hardhat check-nft --network bsc_test`
```
checking status of ERC-721
there are 1 tokens under the collection
TokenId: 0, Owner is 0xb9AF78Ae0b4EfD7D91C97B47782b1516BAeB1262
```

10. 锁定并且跨链 nft：`npx hardhat lock-and-cross --tokenid 0 --network bsc_test`
```
deployer is 0xb9AF78Ae0b4EfD7D91C97B47782b1516BAeB1262
NFTPoolBurnAndMint address on destination chain is 0xE1A4f40ddceAFdc3122F33636F81836445B1D724
destination chain selector is 14767482510784806043
balance before: 0
balance after: 10000000000000000000
approve successfully
0, 0xb9AF78Ae0b4EfD7D91C97B47782b1516BAeB1262, 14767482510784806043, 0xE1A4f40ddceAFdc3122F33636F81836445B1D724
NFT locked and crossed, transaction hash is 0x02a1a429032f4915d5e815f81d60a5f8bd512bbf61a14046328abf261e49bb7f
```

11. 查看 wrapped NFT 状态：`npx hardhat check-wrapped-nft --tokenid 0 --network fuji`
todo: 这里需要多等一会儿，
```
checking status of ERC-721
there are 1 tokens under the collection
TokenId: 0, Owner is 0xb9AF78Ae0b4EfD7D91C97B47782b1516BAeB1262
```

12. 燃烧并且跨链 wnft：`npx hardhat burn-and-cross --tokenid 0 --network fuji`
```
transfering 10 LINK token to NFTPoolBurnAndMint contract
NFT burned and crossed with txhash 0xe472b1816d7a272072bba01e70e41be8ce5ce4bf6e3120f3603803358e72537f
```

13. 再次查看 nft 状态：`npx hardhat check-nft --network bsc_test`
```
checking status of ERC-721
there are 1 tokens under the collection
TokenId: 0, Owner is 0xe10be15046EdAc5Cb0667faf964Cb6aF93d4B6dD
```

**一次完整的跨链循环需要消耗两边的区块链各10个link**

更多的相关内容请查看[Web3_tutorial](https://github.com/smartcontractkit/Web3_tutorial_Chinese)的 `README.md`。


## Introduction
This is the code section of lesson 6. In this part of the code, we build an ERC721 contract that allows the NFT to be cross-chained from the bsc_test blockchain to the Fuji blockchain.<br>

To complete the entire process, it is necessary to deploy contracts on the bsc_test blockchain first:

- ERC-721 contract MyToken: This contract is the NFT we need.
- NFTPoolLockAndRelease: Used to lock user contracts and perform cross-chain operations, minting a new NFT on the Fuji blockchain.

Deploy contracts on the Fuji blockchain:

- WrappedMyToken, a wrapper contract based on the ERC-721 contract: This contract is used to mint and burn NFTs. Because the main NFT contract is on bsc_test, the NFT contract on Fuji needs to be minted first.
- NFTPoolMintAndBurn: Used to receive cross-chain messages through ccipReceive, mint NFTs based on message content, and burn NFTs when they are cross-chained back to bsc_test from Fuji.
## Getting started
1. Clone the repo to your local machine:
`git clone https://github.com/QingyangKong/Web3_tutorial_lesson6.git`

2. change directory to folder lesson-6
`cd Web3_tutorial_Chinese/lesson-6`

3. Install npm packages: `npm install`

4. Test contracts: `npx hardhat test`. This process uses chainlink-local to simulate ccip behavior on the chain.

5. Add configuration information through env-enc:
```
npx env-enc set-pw
npx env-enc set
```
Add environment variables in sequence:
```
PRIVATE_KEY
BSC_TEST_RPC_URL
FUJI_RPC_URL
```

6. Deploy contracts on the source chain: `npx hardhat deploy --tags sourcechain --network bsc_test`. If you did not use bsc_test and Fuji in the previous step, adjust the network name accordingly.

7. Deploy contracts on the dest chain: `npx hardhat deploy --tags destchain --network fuji`. If you did not use bsc_test and Fuji in the previous step, adjust the network name accordingly.

8. Mint nft: `npx hardhat mint-nft --network bsc_test`

9. Check nft status: `npx hardhat check-nft --network bsc_test`

10. Lock and cross nft: `npx hardhat lock-and-cross --tokenid 0 --network bsc_test`

11. Check wrapped NFT status: `npx hardhat check-wrapped-nft --tokenid 0 --network fuji`

12. Burn and cross wnft: `npx hardhat burn-and-cross --tokenid 0 --network fuji`

13. Check nft status again：`npx hardhat check-nft --network bsc_test`

For more related content, please refer to the README.md of [Web3_tutorial](https://github.com/smartcontractkit/Web3_tutorial_Chinese).