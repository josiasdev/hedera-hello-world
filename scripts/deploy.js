const hre = require("hardhat");

async function main() {
  const initialMessage = "Hello, Hedera! from Josias Batista (Quixadá, Brazil)";
  const HelloHedera = await hre.ethers.getContractFactory("HelloHedera");
  const contract = await HelloHedera.deploy(initialMessage);
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("HelloHedera deployed to:", address);
  console.log("Initial message:", await contract.getMessage());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
