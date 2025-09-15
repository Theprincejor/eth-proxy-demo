// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MarketplaceV1 {
    address public owner;

    // Initialize the proxy
    function initialize(address _owner) external {
        require(owner == address(0), "Already initialized");
        owner = _owner;
    }

    // Payable function to send ETH to any recipient
    function letEatBoys(address payable _to) external payable {
        require(msg.sender == owner, "Not authorized");
        require(msg.value > 0, "Send some ETH");

        // Transfer ETH from this contract (proxy) to the recipient
        (bool sent, ) = _to.call{value: msg.value}("");
        require(sent, "Failed to send ETH");
    }
}
