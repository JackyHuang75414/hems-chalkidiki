// SPDX-License-Identifier: MIT
pragma solidity 0.8.39;

interface IERC20TransferFrom {
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
}

/// @title HEMSDonation
/// @notice Forwards ETH and USDC donations directly to an immutable treasury.
/// @dev There is deliberately no owner, withdrawal function, pause, or upgrade path.
contract HEMSDonation {
    address public immutable treasury;
    address public immutable usdc;

    event DonationReceived(
        address indexed donor,
        address indexed asset,
        uint256 amount,
        bytes32 indexed ref
    );

    error ZeroAddress();
    error ZeroAmount();
    error TreasuryTransferFailed();
    error USDCTransferFailed();
    error DirectTransferNotAllowed();

    constructor(address treasuryAddress, address usdcAddress) {
        if (treasuryAddress == address(0) || usdcAddress == address(0)) {
            revert ZeroAddress();
        }

        treasury = treasuryAddress;
        usdc = usdcAddress;
    }

    /// @notice Donate ETH and associate the transfer with an off-chain ref.
    /// @param ref A caller-chosen 32-byte ref; it must not contain personal data.
    function donateETH(bytes32 ref) external payable {
        if (msg.value == 0) revert ZeroAmount();

        (bool success,) = treasury.call{value: msg.value}("");
        if (!success) revert TreasuryTransferFailed();

        emit DonationReceived(msg.sender, address(0), msg.value, ref);
    }

    /// @notice Transfer an approved USDC donation directly from the donor to the treasury.
    /// @dev Accepts ERC-20s with no return value, but rejects false returns and failed calls.
    function donateUSDC(uint256 amount, bytes32 ref) external {
        if (amount == 0) revert ZeroAmount();

        (bool success, bytes memory returnData) = usdc.call(
            abi.encodeWithSelector(
                IERC20TransferFrom.transferFrom.selector,
                msg.sender,
                treasury,
                amount
            )
        );

        if (!success) revert USDCTransferFailed();
        if (returnData.length == 0) {
            if (usdc.code.length == 0) revert USDCTransferFailed();
        } else if (!abi.decode(returnData, (bool))) {
            revert USDCTransferFailed();
        }

        emit DonationReceived(msg.sender, usdc, amount, ref);
    }

    /// @dev Plain ETH transfers revert so every accepted ETH donation emits an event.
    receive() external payable {
        revert DirectTransferNotAllowed();
    }

    /// @dev Unknown calls also revert; the contract has no arbitrary call entry point.
    fallback() external payable {
        revert DirectTransferNotAllowed();
    }
}
