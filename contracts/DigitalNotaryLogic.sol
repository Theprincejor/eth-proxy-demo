// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DigitalNotaryLogic {
    // Logic contract has no storage of nonces or DOMAIN_SEPARATOR
    // Only functions

    // Mapping from a document hash to the timestamp
    mapping(bytes32 => uint256) private _timestamps; 

    function notarize(bytes32 documentHash) external {
        require(_timestamps[documentHash] == 0, "Hash already exists.");
        _timestamps[documentHash] = block.timestamp;
    }

    function getTimestamp(bytes32 documentHash) external view returns (uint256) {
        return _timestamps[documentHash];
    }
}
