
import React from 'react';
import { Link } from 'react-router-dom';

const categories = ["Technology", "Science", "Memes", "Crypto", "History", "Philosophy"];
const relatedArticles = [
    { title: "The History of Dogecoin", link: "#" },
    { title: "Neural Networks Explained", link: "#" },
    { title: "The 'Stonks' Phenomenon", link: "#" },
];

const ArticlesPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-6 border-b border-gray-200/20 dark:border-gray-700/50 pb-4">
        <div className="relative flex-grow">
          <input
            type="search"
            placeholder="Search Grokipedia..."
            className="w-full p-2 pl-10 rounded-md bg-grok-dark-card/20 dark:bg-grok-dark-card/50 border border-gray-600 focus:ring-grok-accent focus:border-grok-accent"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
        <button className="ml-4 px-4 py-2 border border-grok-link text-grok-link font-semibold rounded-lg hover:bg-grok-link hover:text-white transition-all whitespace-nowrap">
          Random Article
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Sidebar */}
        <aside className="lg:col-span-2">
          <div className="sticky top-20">
            <h3 className="text-lg font-semibold mb-3 border-b border-gray-700 pb-2">Categories</h3>
            <ul className="space-y-2">
              {categories.map(cat => (
                <li key={cat}>
                  <Link to="#" className="text-grok-link/80 hover:text-grok-link hover:underline">{cat}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-7 prose prose-invert prose-lg max-w-none prose-a:text-grok-link prose-headings:font-serif prose-headings:text-grok-accent dark:prose-p:text-grok-text/80 dark:prose-strong:text-grok-text">
          <h1>Elon Musk and Grok</h1>
          <p>
            Grokipedia is inspired by the <a href="https://grok.x.ai" target="_blank" rel="noopener noreferrer">Grok AI</a> vision — an artificial intelligence that seeks to understand the universe and assist humanity with a bit of wit and a rebellious streak. Unlike traditional encyclopedias, Grokipedia embraces the chaotic, humorous, and often profound nature of internet culture, believing that knowledge can be both informative and entertaining.
          </p>
          
          <h2>History</h2>
          <p>
            Grokipedia began as a community effort in late 2024, born from discussions within the $GROKI token community. The core idea was simple: merge humor and learning. While traditional platforms often struggle to keep up with the fast-paced evolution of memes, crypto-jargon, and technological advancements, Grokipedia was designed to be nimble and community-curated, ensuring that information is both relevant and reflective of the culture it documents.
          </p>

          <h2>Core Principles</h2>
          <ul>
              <li><strong>Humor as a Vehicle for Knowledge:</strong> Complex topics are often best understood through analogy and humor.</li>
              <li><strong>Radical Openness:</strong> Anyone can contribute, but all contributions are subject to community review to maintain quality.</li>
              <li><strong>Decentralized Curation:</strong> The community decides what's important, relevant, and accurate.</li>
          </ul>

          <p>
            The project is not just a repository of facts but a living document of our digital age, powered by a community that values curiosity and a good laugh.
          </p>
        </main>

        {/* Right Sidebar */}
        <aside className="lg:col-span-3">
          <div className="sticky top-20 p-4 bg-grok-dark-card/20 dark:bg-grok-dark-card/50 rounded-lg">
            <h3 className="text-lg font-semibold mb-3 border-b border-gray-700 pb-2">Article Tools</h3>
            <ul className="space-y-2 mb-6">
                <li><Link to="#" className="text-grok-link hover:underline">Edit this page</Link></li>
                <li><Link to="#" className="text-grok-link hover:underline">View history</Link></li>
                <li><Link to="#" className="text-grok-link hover:underline">Share article</Link></li>
            </ul>
            <h3 className="text-lg font-semibold mb-3 border-b border-gray-700 pb-2">Related Articles</h3>
            <ul className="space-y-2">
              {relatedArticles.map(article => (
                <li key={article.title}>
                  <Link to={article.link} className="text-grok-link/80 hover:text-grok-link hover:underline">{article.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ArticlesPage;
