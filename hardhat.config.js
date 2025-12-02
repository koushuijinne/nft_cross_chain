require("@chainlink/env-enc").config()
require("@nomicfoundation/hardhat-toolbox");
require("@nomicfoundation/hardhat-ethers");
require("hardhat-deploy");
require("hardhat-deploy-ethers");
require("./task")


const PRIVATE_KEY = process.env.PRIVATE_KEY
const SEPOLIA_RPC_URL = process.env.SEPOLIA_RPC_URL
const AMOY_RPC_URL = process.env.AMOY_RPC_URL
const BSC_TEST_RPC_URL = process.env.BSC_TEST_RPC_URL
const FUJI_RPC_URL = process.env.FUJI_RPC_URL

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity:{
    compilers: [
      {
        version: "0.8.20"
      },
      {
        version: "0.8.19"
      }
    ]
  },
  namedAccounts: {
    firstAccount: {
      default: 0
    }
  },
  networks: {  // bsc_test与fuji互传
    sepolia: {
      url: SEPOLIA_RPC_URL, // 来源infura或alchemy
      accounts: [PRIVATE_KEY],
      chainId: 11155111, // 来源chainlist
      blockConfirmations: 6, // 自定义大小
      companionNetworks: {
        destChain: "amoy"
      }
    },
    amoy: {
      url: AMOY_RPC_URL,
      accounts: [PRIVATE_KEY],
      chainId: 80002,
      blockConfirmations: 6,
      companionNetworks: {
        destChain: "sepolia"
      }
    },
    bsc_test: {
      url: BSC_TEST_RPC_URL,
      accounts: [PRIVATE_KEY],
      chainId: 97, // todo: 新建专门的文件配置各种常量？使用脚本自动读取网络区块链数据？
      blockConfirmations: 6,
      companionNetworks: {
        destChain: "fuji"
      }
    },
    fuji: {
      url: FUJI_RPC_URL,
      accounts: [PRIVATE_KEY],
      chainId: 43113,
      blockConfirmations: 6,
      companionNetworks: {
        destChain: "bsc_test"
      }
    }
  }
};
