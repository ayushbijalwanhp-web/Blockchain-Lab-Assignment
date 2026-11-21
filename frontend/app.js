import { ethers } from "https://cdn.jsdelivr.net/npm/ethers@6.13.5/+esm";

const CONTRACT_ADDRESS = "0x1cCC1D1c4C36c84b79dD56afA5eF2da76Af6C1ea";
const SEPOLIA_CHAIN_ID = 11155111n;
const CONTRACT_ABI = [
	{
		"inputs": [
			{
				"internalType": "string[]",
				"name": "_candidateNames",
				"type": "string[]"
			}
		],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_candidateId",
				"type": "uint256"
			}
		],
		"name": "vote",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "voter",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "candidateId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "candidateName",
				"type": "string"
			}
		],
		"name": "VoteCast",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_candidateId",
				"type": "uint256"
			}
		],
		"name": "getCandidate",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "id",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "name",
				"type": "string"
			},
			{
				"internalType": "uint256",
				"name": "voteCount",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getCandidateCount",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "_voter",
				"type": "address"
			}
		],
		"name": "hasVoted",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

let provider;
let signer;
let contract;
let currentAccount = null;

const connectBtn = document.getElementById("connectBtn");
const accountInfo = document.getElementById("accountInfo");
const networkInfo = document.getElementById("networkInfo");
const candidatesList = document.getElementById("candidatesList");
const statusBox = document.getElementById("statusBox");
const voteCustomBtn = document.getElementById("voteCustomBtn");
const customCandidateIdInput = document.getElementById("customCandidateId");

function setStatus(message, isError = false) {
  statusBox.innerHTML = isError ? `<span class="error">${message}</span>` : message;
}

async function connectWallet() {
  if (!window.ethereum) {
    setStatus("MetaMask is not installed. Please install the MetaMask extension.", true);
    return;
  }

  try {
    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();
    currentAccount = await signer.getAddress();

    const network = await provider.getNetwork();
    accountInfo.textContent = `Account: ${currentAccount}`;

    if (network.chainId !== SEPOLIA_CHAIN_ID) {
      networkInfo.textContent = `Network: Wrong network (Chain ID ${network.chainId}). Please switch to Sepolia (11155111).`;
      candidatesList.textContent = "Switch MetaMask to Sepolia to view and cast votes.";
      setStatus("Wrong network detected. Select Sepolia in MetaMask.", true);
      return;
    }

    networkInfo.textContent = "Network: Sepolia (11155111)";
    contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
    setStatus("Wallet connected to Sepolia. Loading candidates...");
    await loadCandidates();
  } catch (err) {
    if (err.code === 4001 || err.code === "ACTION_REJECTED") {
      setStatus("Connection or transaction rejected in MetaMask.", true);
    } else {
      setStatus(`Error: ${err.shortMessage || err.message}`, true);
    }
  }
}

async function loadCandidates() {
  if (!contract || !currentAccount) return;

  try {
    const count = Number(await contract.getCandidateCount());
    const alreadyVoted = await contract.hasVoted(currentAccount);
    candidatesList.innerHTML = "";

    for (let i = 0; i < count; i++) {
      const [id, name, voteCount] = await contract.getCandidate(i);
      const card = document.createElement("div");
      card.className = "card";

      const title = document.createElement("div");
      title.textContent = `ID ${id}: ${name} — Votes: ${voteCount}`;

      const btn = document.createElement("button");
      btn.textContent = alreadyVoted ? "Already Voted" : `Vote for ${name}`;
      btn.disabled = alreadyVoted;
      btn.addEventListener("click", () => castVote(Number(id)));

      card.appendChild(title);
      card.appendChild(btn);
      candidatesList.appendChild(card);
    }

    if (alreadyVoted) {
      setStatus(`Connected address ${currentAccount} has already cast a vote.`);
    }
  } catch (err) {
    setStatus(`Failed to load candidates: ${err.shortMessage || err.message}`, true);
  }
}

async function castVote(candidateId) {
  if (!contract) {
    setStatus("Connect your wallet on Sepolia first.", true);
    return;
  }

  try {
    setStatus(`Submitting vote for candidate ID ${candidateId}... Confirm in MetaMask.`);
    const tx = await contract.vote(candidateId);
    setStatus(`Transaction submitted.\nTx Hash: ${tx.hash}\nWaiting for confirmation...`);

    const receipt = await tx.wait();
    setStatus(
      `Vote confirmed!\nTx Hash: ${tx.hash}\nGas Used: ${receipt.gasUsed.toString()}`
    );
    await loadCandidates();
  } catch (err) {
    if (err.code === 4001 || err.code === "ACTION_REJECTED") {
      setStatus("Transaction was rejected by the user in MetaMask.", true);
    } else {
      const reason = err.reason || err.shortMessage || err.message;
      setStatus(`Voting transaction failed: ${reason}`, true);
    }
  }
}

connectBtn.addEventListener("click", connectWallet);
voteCustomBtn.addEventListener("click", () => {
  const val = Number(customCandidateIdInput.value);
  if (Number.isNaN(val) || customCandidateIdInput.value === "") {
    setStatus("Enter a numeric candidate ID first.", true);
    return;
  }
  castVote(val);
});

if (window.ethereum) {
  window.ethereum.on("accountsChanged", () => connectWallet());
  window.ethereum.on("chainChanged", () => window.location.reload());
}