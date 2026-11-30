import { Connection, clusterApiUrl } from '@solana/web3.js';
import { AutonomousCapitalAgent, MarketData } from './agent';

async function main() {
  const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');
  const agent = new AutonomousCapitalAgent(connection, 0.07);

  const markets: MarketData[] = [
    { poolId: 'PoolA11111111111111111111111111111111111111', apr: 0.05, tvl: 1000000, riskScore: 2 },
    { poolId: 'PoolB22222222222222222222222222222222222222', apr: 0.12, tvl: 500000, riskScore: 3 }
  ];

  const bestMarket = agent.evaluateStrategy(markets);
  if (bestMarket) {
    console.log(`Optimal market found: ${bestMarket.poolId} with APR ${bestMarket.apr * 100}%`);
  } else {
    console.log('No suitable markets found matching risk/reward criteria.');
  }
}

main().catch(console.error);