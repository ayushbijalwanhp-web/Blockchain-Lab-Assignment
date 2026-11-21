 # Blockchain Technology Lab Assignment
**Introduction to Ethereum, Smart Contracts, and DApp Development**

* **Student Name:** Ayush Bijalwan
* **Roll No.:** 2372118 (23CE12)
* **Course:** B.Tech(CSE)(4th Year)
* **Date:** November 21, 2026

## Network & Contract Details
* **Selected Network:** Ethereum Sepolia Testnet (Chain ID: `11155111`)
* **SimpleStorage Contract Address:** `0xdcA70666B4b98C2AAd9daC629C78CAc64676982c`
* **Voting Contract Address:** `0x1cCC1D1c4C36c84b79dD56afA5eF2da76Af6C1ea`

## Part-Wise Work & Observations

### Part 1: Ethereum Accounts & Sepolia Testnet Setup
* Set up MetaMask with `Account 1` (`0xE31C364444e4576ad33800FE1E3118E36F0651Ed`) on the Sepolia testnet, initially starting with `0 SepoliaETH` (`screenshots/01_part1_wallet_zero_eth.png`).
* Funded `Account 1` with testnet ETH so it held `0.0500 SepoliaETH` for deploying contracts and sending transactions (`screenshots/02_part1_wallet_funded_eth.png`).

### Part 2: `SimpleStorage.sol` Compilation
* Wrote `SimpleStorage.sol` (`contracts/SimpleStorage.sol`) and compiled it cleanly in Remix IDE with zero compilation errors (`screenshots/03_part2_simplestorage_compiled.png`).

### Part 3: Deploying & Testing `SimpleStorage`
* First deployed and tested `SimpleStorage` locally on Remix VM, verifying `setNumber` and `getNumber` calls in transaction history (`screenshots/04_part3_remix_vm_tx_history.png`) and confirming `getNumber` returned `0:uint256: 100` after setting `100` (`screenshots/05_part3_simplestorage_get_100.png`).
* Switched Remix to **Browser Extension** (`Sepolia Testnet - MetaMask`) and deployed `SimpleStorage` to Sepolia at `0xdcA70666B4b98C2AAd9daC629C78CAc64676982c` (`screenshots/06_part3_simplestorage_sepolia_deploy.png`).

### Part 4: `Voting.sol` Smart Contract
* Implemented `Voting.sol` (`contracts/Voting.sol`) with candidate management and voting rules, then compiled it cleanly in Remix IDE (`screenshots/07_part4_voting_compiled.png`).
* Deployed `Voting.sol` to Sepolia (`0x1cCC1D1c4C36c84b79dD56afA5eF2da76Af6C1ea`) initialized with candidates `Alice`, `Bob`, and `Charlie` (`screenshots/08_part4_voting_sepolia_deploy.png`).
* Verified a valid vote increasing candidate `0` (`Alice`) to `voteCount 1` via `getCandidate` (`screenshots/09_part4_voting_alice_vote_1.png`), confirmed duplicate voting reverted with `"Address has already voted"` (`screenshots/10_part4_duplicate_vote_revert.png`), and verified invalid candidate ID (`99`) failed with `"Invalid candidate ID"` (`screenshots/11_part4_invalid_id_revert.png`).

### Part 5: Voting DApp Frontend (`ethers.js`)
* Built `frontend/index.html` and `frontend/app.js` and served them locally via VS Code Live Server (`http://127.0.0.1:5500`).
* Connected MetaMask on `Sepolia (11155111)`, read live vote counts from the contract, disabled voting buttons when an address had already voted (`screenshots/12_part5_part6_expB_account1_already_voted.png`), and observed UI updates (`ID 1: Bob — Votes: 1`) after a second account voted (`screenshots/14_part5_part6_expAC_account2_voted_bob.png`).

### Part 6: DApp Experiments & On-Chain Verification
* Created a second MetaMask account (`Account 2`: `0xF3Ab612684E511C1351B8b309210584Fe6f3d73C`) and funded it with `0.0100 SepoliaETH` from `Account 1`).
* **Experiment B (Duplicate Vote):** `Account 1` (`0xE31C3...651Ed`) was blocked from voting again with vote counts unchanged (`screenshots/12_part5_part6_expB_account1_already_voted.png`).
* **Experiment D (Invalid Candidate ID):** `Account 2` tested ID `99` and triggered `Voting transaction failed: Invalid candidate ID` while vote counts stayed `Alice: 1`, `Bob: 0`, `Charlie: 0` (`screenshots/13_part6_expD_invalid_id_99.png`).
* **Experiments A & C (Successful Vote from Second Account):** `Account 2` cast a valid vote for `Bob`, updating `Bob` to `Votes: 1` and locking `Account 2`'s buttons to `Already Voted` (`screenshots/14_part5_part6_expAC_account2_voted_bob.png`).
* Verified the confirmed transaction on Sepolia Etherscan (`screenshots/15_part6_etherscan_tx_receipt.png`).

## How to Run the Voting DApp
1. Install the **MetaMask** browser extension and switch the active network to **Sepolia** (`11155111`).
2. Ensure your testing account has Sepolia test ETH.
3. Open the project in **VS Code** and launch `frontend/index.html` using **Live Server** (do not open directly via `file://`).
4. Open `http://127.0.0.1:5500` in your browser.
5. Click **Connect MetaMask**, approve the connection, view live candidate vote counts, and cast a vote.

## Sample Transaction & Experiment Summary (Part 6)
* **Successful Vote Tx Hash (Account 2 `0xF3Ab612684E511C1351B8b309210584Fe6f3d73C`):** `0x9b68d3f557f8b8aaa6ee7cb2a3767157e767bee454b9989fb2165fb542f1b301`
* **Block Number:** `12183131`
* **Transaction Fee / Gas:** `0.000365674519258857 ETH` at `1.500000079 Gwei` (approx. `243,783` gas units)
* **Final Candidate Vote Counts:** Alice: `1`, Bob: `1`, Charlie: `0`

## Repository Contents
* `contracts/SimpleStorage.sol` & `contracts/Voting.sol` — Smart contracts
* `frontend/index.html` & `frontend/app.js` — Ethers.js DApp frontend
* `screenshots/` — Ordered screenshots covering Parts 1–6
