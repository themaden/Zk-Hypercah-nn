# ZKsync HyperBridge Demo

Simple zkSync Era Hardhat project that shows a minimal bridge flow: users deposit ETH into a vault (HyperBridge) and a bot watches deposits and mints a representative token (ZkToken) on the target chain.

## Contents
- `contracts/HyperBridge.sol`: minimal ETH vault with deposit/withdraw events.
- `contracts/ZkToken.sol`: toy mintable token used as the bridged asset.
- `contracts/Greeter.sol`: starter sample from the template.
- `scripts/deploy.ts`: deploys HyperBridge.
- `scripts/deploy-token.ts`: deploys ZkToken.
- `scripts/deposit.ts`: makes a 0.01 ETH deposit into HyperBridge.
- `scripts/orchestrator.ts`: polling bot that listens for `Deposit` events and mints ZkToken to the depositor.

## Prerequisites
- Node.js and npm.
- Install deps: `npm install`.
- Configure `.env` with your wallet key (copied from `.env.example`):
  ```
  WALLET_PRIVATE_KEY=your_private_key_here
  ```
- Set the desired network in `hardhat.config.ts` or pass `--network`.

## Common Commands
- Compile: `npm run compile`
- Test: `npm run test`
- Lint config (TypeScript/Hardhat): `npm run lint` (if configured)

## Deploy
1) Deploy HyperBridge:
   ```
   npx hardhat deploy-zksync --script scripts/deploy.ts --network <network>
   ```
   Note the printed HyperBridge address.
2) Deploy ZkToken:
   ```
   npx hardhat deploy-zksync --script scripts/deploy-token.ts --network <network>
   ```
   Note the printed token address.

## Interact
1) Update `BRIDGE_ADDRESS` (and `TOKEN_ADDRESS` in the bot) in the scripts.
2) Deposit 0.01 ETH:
   ```
   npx hardhat deploy-zksync --script scripts/deposit.ts --network <network>
   ```
3) Run the monitoring bot to mint on new deposits:
   ```
   npx hardhat run scripts/orchestrator.ts --network <network>
   ```
   The bot fetches `Deposit` events and calls `mint` on ZkToken for the depositor.

## Withdraw Flow
`HyperBridge.withdraw(uint256 amount)` lets a depositor reclaim their ETH. Call it via a Hardhat task or a custom script after confirming balances.

## Notes
- The contracts are intentionally minimal and unaudited; do not use in production.
- Adjust polling interval or add confirmations in `orchestrator.ts` for real-world use.
- Replace placeholder addresses and add access control to `ZkToken.mint` before deployment on public networks.

## License
MIT; see `LICENSE`.
