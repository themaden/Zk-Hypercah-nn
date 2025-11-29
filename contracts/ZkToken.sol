// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract ZkToken {
    mapping(address => uint256) public balances;

    event Mint(address indexed to, uint256 amount);

    function mint(address _to, uint256 _amount) public {
        balances[_to] += _amount;
        emit Mint(_to, _amount);
    }
}