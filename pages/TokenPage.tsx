
import React, { useContext } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ThemeContext } from '../App';

const tokenomicsData = [
  { name: 'Community', value: 60, color: '#00FFC8' },
  { name: 'Liquidity', value: 20, color: '#4FA3FF' },
  { name: 'Team', value: 10, color: '#A0AEC0' },
  { name: 'Marketing', value: 10, color: '#FBBF24' },
];

const buySteps = [
    { title: "1. Create a Wallet", description: "Download MetaMask or another BSC-compatible wallet." },
    { title: "2. Get some BNB", description: "Buy BNB on an exchange like Binance and send it to your wallet." },
    { title: "3. Go to PancakeSwap", description: "Connect your wallet to PancakeSwap." },
    { title: "4. Swap for $GROKI", description: "Paste our contract address and swap your BNB for $GROKI." },
];

const roadmapData = [
    { quarter: "Q4 2025", items: ["Token Launch", "Grokipedia V1 Live", "Community Growth Initiatives"] },
    { quarter: "Q1 2026", items: ["Partnerships with Meme Communities", "First CEX Listing", "Contribution Rewards Program"] },
    { quarter: "Q2 2026", items: ["Grokipedia Mobile App", "Advanced Article Editor", "Governance Portal Launch"] },
    { quarter: "Q3 2026", items: ["NFT Encyclopedia Entries", "AI-Powered Content Suggestions", "Global Hackathon"] },
];

const TokenPage: React.FC = () => {
    const themeContext = useContext(ThemeContext);
    const isDarkMode = themeContext?.theme === 'dark';

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <header className="text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-3 font-serif text-grok-accent">$GROKI – The Meme Token of Knowledge</h1>
        <p className="max-w-2xl mx-auto text-lg text-grok-light-text/80 dark:text-grok-text/70">
          A BSC-based token powering the Grokipedia ecosystem, rewarding contributors and fueling the quest for collective intelligence.
        </p>
      </header>
      
      {/* Tokenomics & Chart */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
        <div>
            <h2 className="text-3xl font-bold mb-6 font-serif">Tokenomics</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-grok-dark-card/10 dark:bg-grok-dark-card rounded-lg">
                    <thead className="bg-grok-dark-card/20 dark:bg-grok-dark-card/50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Allocation</th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Percentage</th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Tokens</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {tokenomicsData.map(item => (
                            <tr key={item.name}>
                                <td className="px-6 py-4 whitespace-nowrap flex items-center">
                                    <span className="h-3 w-3 rounded-full mr-3" style={{backgroundColor: item.color}}></span>
                                    {item.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap font-semibold">{item.value}%</td>
                                <td className="px-6 py-4 whitespace-nowrap">{(item.value * 10_000_000).toLocaleString()}</td>
                            </tr>
                        ))}
                         <tr className="bg-grok-dark-card/20 dark:bg-grok-dark-card/50 font-bold">
                            <td className="px-6 py-4 whitespace-nowrap">Total Supply</td>
                            <td className="px-6 py-4 whitespace-nowrap">100%</td>
                            <td className="px-6 py-4 whitespace-nowrap">1,000,000,000</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <div className="h-80 w-full">
            <ResponsiveContainer>
                <PieChart>
                    <Pie data={tokenomicsData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} labelLine={false}>
                        {tokenomicsData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{
                        backgroundColor: isDarkMode ? '#1a202c' : '#ffffff',
                        borderColor: '#4a5568',
                        color: isDarkMode ? '#E8ECF1' : '#1a202c'
                    }} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
      </section>

      {/* How to Buy */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8 font-serif">How to Buy $GROKI</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {buySteps.map(step => (
                <div key={step.title} className="p-6 bg-grok-dark-card/10 dark:bg-grok-dark-card rounded-lg border border-transparent dark:border-gray-700/50">
                    <h3 className="font-bold text-lg text-grok-accent mb-2">{step.title}</h3>
                    <p className="text-sm text-grok-light-text/70 dark:text-grok-text/70">{step.description}</p>
                </div>
            ))}
        </div>
        <div className="text-center mt-8">
            <a href="#" target="_blank" rel="noopener noreferrer" className="inline-block px-10 py-4 bg-grok-accent text-grok-bg font-bold rounded-lg shadow-lg hover:bg-opacity-80 transition-all transform hover:scale-105">
                Buy on PancakeSwap
            </a>
        </div>
      </section>

      {/* Roadmap */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8 font-serif">Roadmap</h2>
        <div className="relative border-l-2 border-grok-link/50 pl-8 space-y-12">
            {roadmapData.map(phase => (
                <div key={phase.quarter} className="relative">
                    <div className="absolute -left-[42px] top-1 h-4 w-4 bg-grok-link rounded-full border-4 border-grok-bg"></div>
                    <h3 className="text-2xl font-bold text-grok-accent">{phase.quarter}</h3>
                    <ul className="mt-2 list-disc list-inside text-grok-light-text/80 dark:text-grok-text/80 space-y-1">
                        {phase.items.map(item => <li key={item}>{item}</li>)}
                    </ul>
                </div>
            ))}
        </div>
      </section>
    </div>
  );
};

export default TokenPage;
