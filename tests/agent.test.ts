import { Connection } from '@solana/web3.js';
import { AutonomousCapitalAgent, MarketData } from '../src/agent';

describe('AutonomousCapitalAgent', () => {
  let agent: AutonomousCapitalAgent;
  const mockConnection = {} as Connection;

  beforeEach(() => {
    agent = new AutonomousCapitalAgent(mockConnection, 0.08);
  });

  test('should select the market with highest APR above threshold and low risk', () => {
    const markets: MarketData[] = [
      { poolId: 'pool1', apr: 0.05, tvl: 1000, riskScore: 1 },
      { poolId: 'pool2', apr: 0.10, tvl: 1000, riskScore: 2 },
      { poolId: 'pool3', apr: 0.15, tvl: 1000, riskScore: 8 }, // High risk
    ];

    const best = agent.evaluateStrategy(markets);
    expect(best).not.toBeNull();
    expect(best?.poolId).toBe('pool2');
  });

  test('should return null if no market meets the criteria', () => {
    const markets: MarketData[] = [
      { poolId: 'pool1', apr: 0.05, tvl: 1000, riskScore: 1 },
    ];

    const best = agent.evaluateStrategy(markets);
    expect(best).toBeNull();
  });
});
