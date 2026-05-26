// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol"; // ⚡ ADDED: ERC20 Token Standard
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

// ⚡ Vault ab khud ek ERC-20 Token hai (aUSD)
contract AuddFlowAgenticVault is ERC20, Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    IERC20 public immutable usdc;
    address public aiAgentAddress;

    event Deposit(address indexed user, uint256 amount, uint256 shares);
    event Withdraw(address indexed user, uint256 amount, uint256 shares);
    event AgentUpdated(address indexed oldAgent, address indexed newAgent);
    event TradeExecuted(address indexed target, uint256 value, bytes data);

    error Unauthorized();
    error ZeroAddress();
    error ZeroAmount();
    error TradeFailed(bytes returnData);

    modifier onlyAgent() {
        if (msg.sender != aiAgentAddress) revert Unauthorized();
        _;
    }

    // ⚡ Constructor mein humne Token ka Name aur Symbol daal diya hai
    constructor(address _usdc, address _initialAgent) 
        ERC20("Audd Flow USD", "aUSD") 
        Ownable(msg.sender) 
    {
        if (_usdc == address(0)) revert ZeroAddress();
        usdc = IERC20(_usdc);
        aiAgentAddress = _initialAgent;
    }

    function setAiAgentAddress(address _newAgent) external onlyOwner {
        if (_newAgent == address(0)) revert ZeroAddress();
        emit AgentUpdated(aiAgentAddress, _newAgent);
        aiAgentAddress = _newAgent;
    }

    function totalAssets() public view returns (uint256) {
        return usdc.balanceOf(address(this));
    }

    // ⚡ Deposit function ab USDC lega aur badle mein aUSD (shares) MINT karega
    function deposit(uint256 amount) external nonReentrant {
        if (amount == 0) revert ZeroAmount();
        uint256 _totalAssets = totalAssets();
        
        // Share calculation logic
        uint256 sharesToMint = (totalSupply() == 0 || _totalAssets == 0) ? amount : (amount * totalSupply()) / _totalAssets;
        
        usdc.safeTransferFrom(msg.sender, address(this), amount);
        _mint(msg.sender, sharesToMint); // ⚡ MINTING NEW ISSUER TOKEN
        
        emit Deposit(msg.sender, amount, sharesToMint);
    }

    // ⚡ Withdraw function ab aUSD (shares) wapas lega, unhe BURN karega, aur USDC dega
    function withdraw(uint256 shares) external nonReentrant {
        if (shares == 0) revert ZeroAmount();
        uint256 _totalAssets = totalAssets();
        if (_totalAssets == 0) revert ZeroAmount();
        
        uint256 amountToReturn = (shares * _totalAssets) / totalSupply();
        
        _burn(msg.sender, shares); // ⚡ BURNING SHARES
        usdc.safeTransfer(msg.sender, amountToReturn);
        
        emit Withdraw(msg.sender, amountToReturn, shares);
    }

    // Agent trade function (Intact)
    function executeTrade(address target, uint256 value, bytes calldata data) external onlyAgent nonReentrant returns (bytes memory) {
        if (target == address(0)) revert ZeroAddress();
        
        (bool success, bytes memory returnData) = target.call{value: value}(data);
        if (!success) revert TradeFailed(returnData);
        
        emit TradeExecuted(target, value, data);
        return returnData;
    }

    receive() external payable {}
}