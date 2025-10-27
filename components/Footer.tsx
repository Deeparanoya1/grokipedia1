
import React from 'react';
import { XIcon, TelegramIcon, DiscordIcon } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-grok-light-bg/50 dark:bg-grok-bg/50 border-t border-gray-200/20 dark:border-gray-700/50 mt-16">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center text-gray-500 dark:text-gray-400">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-grok-link transition-colors">
            <XIcon />
          </a>
          <a href="#" className="hover:text-grok-link transition-colors">
            <TelegramIcon />
          </a>
          <a href="#" className="hover:text-grok-link transition-colors">
            <DiscordIcon />
          </a>
        </div>
        <p className="text-sm">
          © 2025 Grokipedia Community – Not affiliated with Elon Musk or Grok.
        </p>
        <p className="text-xs mt-2">
          This is a fan-driven project for educational purposes only. This is not investment advice.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
