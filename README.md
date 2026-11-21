# Blockchain Technology Lab Assignment
**Introduction to Ethereum, Smart Contracts, and DApp Development**

* **Student Name:** Ayush Bijalwan
* **Roll No.:** 2372118 (23CE12)
* **Date:** November 21, 2026
* **Course:** B.Tech(CSE)(4th Year)

## Network & Contract Details
* **Selected Network:** Ethereum Sepolia Testnet (Chain ID: `11155111`)
* **SimpleStorage Contract Address:** `0xdcA70666B4b98C2AAd9daC629C78CAc64676982c`
* **Voting Contract Address:** `0x1cCC1D1c4C36c84b79dD56afA5eF2da76Af6C1ea`

## Deployment Procedure
1. Opened Remix IDE and created `SimpleStorage.sol` and `Voting.sol` in `contracts/`.
2. Compiled both smart contracts using Solidity compiler `^0.8.20` with zero errors.
3. Tested `SimpleStorage` deployment and state updates (`setNumber`, `getNumber`) on **Remix VM**.
4. Switched Remix environment to **Browser Extension** (`Sepolia Testnet - MetaMask`).
5. Deployed `SimpleStorage` to Sepolia with an initial `uint256` value.
6. Deployed `Voting` to Sepolia with candidate names `["Alice", "Bob", "Charlie"]`.

## Instructions to Run the Voting DApp
1. Install the **MetaMask** browser extension and switch the network to **Sepolia** (`11155111`).
2. Ensure the testing account has Sepolia test ETH.
3. Open the project in **VS Code** and launch `frontend/index.html` using **Live Server** (do not open directly via `file://`).
4. Open `http://127.0.0.1:5500` in the browser.
5. Click **Connect MetaMask**, approve the connection, view candidate vote counts, and cast a vote.

## Sample Transaction & Experiment Summary (Part 6)
* **Successful Vote Tx Hash (Account 2 `0xF3Ab612684E511C1351B8b309210584Fe6f3d73C`):** `0x9b68d3f557f8b8aaa6ee7cb2a3767157e767bee454b9989fb2165fb542f1b301`
* **Block Number:** `12183131`
* **Transaction Fee / Gas:** `0.000365674519258857 ETH` at `1.500000079 Gwei` (approx. `243,783` gas units)
* **Final Candidate Vote Counts:** Alice: `1`, Bob: `1`, Charlie: `0`
* **Experiments Verified:**
  * **Experiment A & C:** Valid vote from second funded account (`Account 2`) succeeded and incremented candidate vote count.
  * **Experiment B:** Duplicate vote attempt from already-voted account (`Account 1`) was blocked/reverted.
  * **Experiment D:** Invalid candidate ID (`99`) reverted with `"Invalid candidate ID"` and left vote counts unchanged.

## Repository Contents
* `contracts/SimpleStorage.sol` & `contracts/Voting.sol` — Smart contracts
* `frontend/index.html` & `frontend/app.js` — Ethers.js DApp frontend
* `screenshots/` — Ordered screenshots covering Parts 1–6