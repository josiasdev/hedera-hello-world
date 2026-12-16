// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title HelloHedera
/// @notice Simple starter smart contract for Hedera Smart Contract Service (HSCS / EVM).
/// @dev Deployed as a learning exercise for the Hedera Ambassador application.
contract HelloHedera {
    string private message;
    address public owner;
    uint256 public updateCount;

    event MessageUpdated(address indexed updater, string oldMessage, string newMessage);

    constructor(string memory initialMessage) {
        owner = msg.sender;
        message = initialMessage;
        updateCount = 0;
    }

    function getMessage() external view returns (string memory) {
        return message;
    }

    function setMessage(string calldata newMessage) external {
        string memory oldMessage = message;
        message = newMessage;
        updateCount += 1;
        emit MessageUpdated(msg.sender, oldMessage, newMessage);
    }
}
