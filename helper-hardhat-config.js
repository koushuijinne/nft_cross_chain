developmentChains = ["hardhat", "localhost"]
// bsc_test与fuji互传
const networkConfig = { // 来源chainlink ccip文档
    11155111: {
        name: "sepolia",
        router: "0x0BF3dE8c5D3e8A2B34D2BEeB17ABfCeBaf363A59",
        linkToken: "0x779877A7B0D9E8603169DdbD7836e478b4624789", // link在测试网地址
        companionChainSelector: "16281711391670634445" // 目标链的chainSelector
    },
    80002: {
        name: "amoy",
        router: "0x9C32fCB86BF0f4a1A8921a9Fe46de3198bb884B2",
        linkToken: "0x0Fd9e8d3aF1aaee056EB9e802c3A762a667b1904",
        companionChainSelector: "16015286601757825753"
    },
    97: {
        name: "bsc_test",
        router: "0xE1053aE1857476f36A3C62580FF9b016E8EE8F6f",
        linkToken: "0x84b9B910527Ad5C03A9Ca831909E21e236EA7b06",
        companionChainSelector: "14767482510784806043"
    },
    43113: {
        name: "fuji",
        router: "0xF694E193200268f9a4868e4Aa017A0118C9a8177",
        linkToken: "0x0b9d5D9136855f6FEc3c0993feE6E9CE8a297846",
        companionChainSelector: "13264668187771770619"
    }

}
module.exports ={
    developmentChains,
    networkConfig
}