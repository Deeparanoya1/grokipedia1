
import React from 'react';
import { Link } from 'react-router-dom';
import { XIcon, TelegramIcon, DiscordIcon, BscIcon } from '../constants';

const featuredArticles = [
  {
    title: "The Genesis of Grok",
    description: "Exploring the AI vision that inspired a new wave of understanding.",
    link: "/articles"
  },
  {
    title: "Meme Culture & Crypto",
    description: "How internet humor became a driving force in decentralized finance.",
    link: "/articles"
  },
  {
    title: "Understanding BSC",
    description: "A deep dive into the Binance Smart Chain ecosystem and its potential.",
    link: "/articles"
  }
];

const tokenomicsData = [
    { section: 'Community', percentage: '60%' },
    { section: 'Liquidity', percentage: '20%' },
    { section: 'Team', percentage: '10%' },
    { section: 'Marketing', percentage: '10%' },
];

const HomePage: React.FC = () => {
  return (
    <div className="space-y-24 md:space-y-32">
      {/* Hero Section */}
      <section className="relative text-center py-20 md:py-32 overflow-hidden">
        <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{backgroundImage: "url('https://picsum.photos/1600/900?random=1&blur=5')", opacity: 0.15}}>
        </div>
        <div className="relative container mx-auto px-4 z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 font-serif">
            $GROKIPEDIA
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-grok-text/80 dark:text-grok-text/70 mb-8">
            The Meme-Powered Encyclopedia of the Future
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/articles" className="w-full sm:w-auto px-8 py-3 bg-grok-link text-white font-semibold rounded-lg shadow-md hover:bg-opacity-80 transition-all transform hover:scale-105">
              Explore Articles
            </Link>
            <Link to="/token" className="w-full sm:w-auto px-8 py-3 bg-grok-accent text-grok-bg font-semibold rounded-lg shadow-md hover:bg-opacity-80 transition-all transform hover:scale-105">
              Learn About $GROKI
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4 font-serif">About Grokipedia</h2>
        <p className="max-w-3xl mx-auto text-lg text-grok-light-text/80 dark:text-grok-text/80">
          Born from Grok — where AI, memes, and knowledge unite. Grokipedia is a community-driven encyclopedia aiming to document the universe of internet culture, technology, and beyond, with a humorous and insightful twist.
        </p>
      </section>

      {/* Featured Articles */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 font-serif">Featured Articles</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredArticles.map((article, index) => (
            <div key={index} className="bg-grok-dark-card/10 dark:bg-grok-dark-card p-6 rounded-lg shadow-lg border border-transparent dark:border-gray-700/50 hover:border-grok-accent transition-all transform hover:-translate-y-2">
              <h3 className="text-xl font-bold mb-2 text-grok-accent">{article.title}</h3>
              <p className="text-grok-light-text/70 dark:text-grok-text/70 mb-4">{article.description}</p>
              <Link to={article.link} className="font-semibold text-grok-link hover:underline">
                Read More &rarr;
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Token Section */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 font-serif">$GROKI Token</h2>
        <div className="max-w-4xl mx-auto bg-grok-dark-card/10 dark:bg-grok-dark-card p-8 rounded-lg shadow-lg border border-transparent dark:border-gray-700/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-4 mb-4 justify-center md:justify-start">
                  <BscIcon />
                  <h3 className="text-2xl font-bold">Tokenomics</h3>
              </div>
              <p className="text-grok-light-text/80 dark:text-grok-text/80 mb-2">Contract Address:</p>
              <p className="font-mono text-sm bg-gray-500/20 dark:bg-black/20 p-2 rounded break-all">0xYOURADDRESSGOESHERE123456789</p>
            </div>
            <div className="w-full md:w-1/2">
                <table className="w-full text-left">
                    <thead className="border-b border-gray-500">
                        <tr>
                            <th className="py-2">Section</th>
                            <th className="py-2 text-right">Percentage</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tokenomicsData.map((item, index) => (
                             <tr key={index} className="border-b border-gray-700/50 last:border-b-0">
                                <td className="py-2">{item.section}</td>
                                <td className="py-2 text-right font-semibold text-grok-accent">{item.percentage}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4 font-serif">Join the Community</h2>
        <p className="max-w-3xl mx-auto text-lg text-grok-light-text/80 dark:text-grok-text/80 mb-8">
          Our strength is our community. Connect with us, contribute, and help shape the future of knowledge.
        </p>
        <div className="flex justify-center space-x-8 mb-8">
            <a href="#" className="text-gray-400 hover:text-grok-link transition-colors"><XIcon size={32} /></a>
            <a href="#" className="text-gray-400 hover:text-grok-link transition-colors"><TelegramIcon size={32} /></a>
            <a href="#" className="text-gray-400 hover:text-grok-link transition-colors"><DiscordIcon size={32} /></a>
        </div>
        <button className="px-8 py-3 border-2 border-grok-accent text-grok-accent font-semibold rounded-lg hover:bg-grok-accent hover:text-grok-bg transition-all">
          Contribute to Grokipedia
        </button>
      </section>
    </div>
  );
};

export default HomePage;
