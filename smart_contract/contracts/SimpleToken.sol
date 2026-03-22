// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract SimpleToken is ERC20, Ownable {
    uint public constant MAX_SUPPLY = 10_000_000 * 10**18;

    uint public constant TOKEN_AMOUNT = 100 * 10 **18;

    uint public constant CLAIM_INTERVAL = 24 hours;

    mapping (address => uint) public lastClaimTime;

    constructor() ERC20("SimpleToken", "SMT") Ownable(msg.sender) {}

    event TokensRequested(address indexed sender, uint amount);
    event TokensMinted(address indexed receiver, uint amount);


    function requestToken() external {

        require(block.timestamp >= lastClaimTime[msg.sender] + CLAIM_INTERVAL, "You can't use tooken yet. wait 24hours betweeen claims");

        uint newTotalSupply = totalSupply() + TOKEN_AMOUNT;
        require(newTotalSupply <= MAX_SUPPLY, "Token requested can not exceed the max supply");

        lastClaimTime[msg.sender] = block.timestamp;
        _mint(msg.sender, TOKEN_AMOUNT);

        emit TokensRequested(msg.sender, TOKEN_AMOUNT);
    }


    function mint(address to, uint amount) external onlyOwner {
        uint newTotalSupply = totalSupply() + amount;
        require(newTotalSupply <= MAX_SUPPLY, "mint exceeded max supply");
        _mint(to, amount);

        emit TokensMinted(to, amount);
    }

    function timeUntilNextClaim(address user) external view returns (uint) {
        uint nextClaimTime = lastClaimTime[user] + CLAIM_INTERVAL;
        if (block.timestamp >= nextClaimTime) {
            return 0;
        }

        return nextClaimTime - block.timestamp;
    }

    function canClaim(address user) external view returns (bool) {
        return block.timestamp >= lastClaimTime[user] + CLAIM_INTERVAL;
    }
}