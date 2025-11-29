// SPDX-License-Identifier: SEE LICENSE IN LICENSE
pragma solidity ^0.8.24;


contract HyperBridge {
    
      mapping(address => uint256) public balances;

      event Deposit(address indexed sender, uint256 amount, uint256 timestamp);
      
       event Withdraw(address indexed receiver, uint256 amount, uint256 timestamp);

       function deposit() public payable {
          
           require(msg.value > 0, "Please deposit more than zero");

           balances[msg.sender] += msg.value;

           emit Deposit(msg.sender, msg.value, block.timestamp);
       }

        function withdraw(uint256 _amount) public {
        require(balances[msg.sender] >= _amount, "Insufficient balance");

        // Deduct balance first (safer to update accounting before transfer)
        balances[msg.sender] -= _amount;

        // Send the funds
        (bool success, ) = payable(msg.sender).call{value: _amount}("");
        require(success, "Transfer failed");

        emit Withdraw(msg.sender, _amount, block.timestamp);
    }
}
