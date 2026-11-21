// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Voting {
    struct Candidate {
        uint256 id;
        string name;
        uint256 voteCount;
    }

    Candidate[] private candidates;
    mapping(address => bool) private voters;

    event VoteCast(address indexed voter, uint256 indexed candidateId, string candidateName);

    constructor(string[] memory _candidateNames) {
        require(_candidateNames.length >= 3, "At least 3 candidates required");
        for (uint256 i = 0; i < _candidateNames.length; i++) {
            candidates.push(Candidate({
                id: i,
                name: _candidateNames[i],
                voteCount: 0
            }));
        }
    }

    function vote(uint256 _candidateId) public {
        require(!voters[msg.sender], "Address has already voted");
        require(_candidateId < candidates.length, "Invalid candidate ID");

        voters[msg.sender] = true;
        candidates[_candidateId].voteCount += 1;

        emit VoteCast(msg.sender, _candidateId, candidates[_candidateId].name);
    }

    function getCandidate(uint256 _candidateId) public view returns (uint256 id, string memory name, uint256 voteCount) {
        require(_candidateId < candidates.length, "Invalid candidate ID");
        Candidate storage c = candidates[_candidateId];
        return (c.id, c.name, c.voteCount);
    }

    function getCandidateCount() public view returns (uint256) {
        return candidates.length;
    }

    function hasVoted(address _voter) public view returns (bool) {
        return voters[_voter];
    }
}