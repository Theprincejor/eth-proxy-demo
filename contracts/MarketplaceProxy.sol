// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract MarketplaceProxy {
    // Precomputed slot (EIP-1967 style)
    bytes32 private constant IMPLEMENTATION_SLOT = 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc;

    constructor(address _impl) {
        assembly {
            sstore(IMPLEMENTATION_SLOT, _impl)
        }
    }

    function upgradeTo(address _newImpl) external {
        assembly {
            sstore(IMPLEMENTATION_SLOT, _newImpl)
        }
    }

    fallback() external payable {
        address impl;
        assembly {
            impl := sload(IMPLEMENTATION_SLOT)
        }

        (bool success, bytes memory result) = impl.call(msg.data);
        require(success, "Delegatecall failed");

        assembly {
            return(add(result, 0x20), mload(result))
        }
    }

    receive() external payable {}
}
