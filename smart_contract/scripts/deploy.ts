import { ethers } from "hardhat";

async function main() {
    console.log("Deploying SimpleToken");

    const SimpleToken = await ethers.getContractFactory("SimpleToken");
    const simpleToken = await SimpleToken.deploy();

    await simpleToken.waitForDeployment();

    const address = await simpleToken.getAddress();
    console.log(`simple token deployed to: ${address}`);
    console.log(`Max supply: ${ethers.formatEther(await simpleToken.MAX_SUPPLY())} tokens`);
    console.log(`Token Amount: ${ethers.formatEther(await simpleToken.TOKEN_AMOUNT())}`);
    console.log(`Owner: ${await simpleToken.owner()}`);
    
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
})