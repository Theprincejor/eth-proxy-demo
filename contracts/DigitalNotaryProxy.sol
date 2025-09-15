// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DigitalNotaryProxy {
    // --- Storage for upgradeable logic ---
    address public logic;
    address public owner;
    mapping(address => uint256) public nonces;
    bytes32 public DOMAIN_SEPARATOR;

    constructor(address _logic) {
        logic = _logic;
        owner = msg.sender;
        DOMAIN_SEPARATOR = keccak256(abi.encodePacked("DigitalNotary"));
    }

    // Delegate all calls to the logic contract
    fallback() external payable {
        address _impl = logic;
        assembly {
            calldatacopy(0, 0, calldatasize())
            let result := delegatecall(gas(), _impl, 0, calldatasize(), 0, 0)
            let size := returndatasize()
            returndatacopy(0, 0, size)
            switch result
            case 0 { revert(0, size) }
            default { return(0, size) }
        }
    }

    receive() external payable {}
}
