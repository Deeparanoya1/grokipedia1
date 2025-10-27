
import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

export const XIcon: React.FC<IconProps> = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const TelegramIcon: React.FC<IconProps> = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M22 2L2 9.5l7.5 2.5L12 19.5l2.5-7.5L22 2zM12 12l-2 4.5v-4L4.5 10l15-6.5L12 12z" />
  </svg>
);

export const DiscordIcon: React.FC<IconProps> = ({ size = 24, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M20.317 4.369a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.369-.42.839-.619 1.319a18.168 18.168 0 00-5.485 0 18.6 18.6 0 00-.62-1.319.074.074 0 00-.079-.037A19.713 19.713 0 003.683 4.37a.074.074 0 00-.037.079C3.793 6.519 3.947 8.5 4.047 10.339a.074.074 0 00.037.079c2.088 1.64 4.248 2.62 6.279 3.14.075.018.149-.037.168-.111.074-.3.149-.6.223-.918.018-.093-.056-.168-.149-.187a6.96 6.96 0 01-1.515-.445.074.074 0 01-.018-.111c.018-.019.037-.037.056-.056a12.032 12.032 0 004.806 0c.018.019.037.037.056.056a.074.074 0 01-.018.111 6.96 6.96 0 01-1.515.445.074.074 0 00-.149.187c.074.318.149.618.223.918.019.074.093.129.168.111 2.031-.52 4.19-1.5 6.279-3.14a.075.075 0 00.037-.079c.099-1.839.254-3.819.408-5.96a.074.074 0 00-.037-.079zM8.03 15.168c-.84 0-1.515-.74-1.515-1.64s.675-1.64 1.515-1.64c.84 0 1.515.74 1.515 1.64.019.9-.675 1.64-1.515 1.64zm7.94 0c-.84 0-1.515-.74-1.515-1.64s.675-1.64 1.515-1.64c.84 0 1.515.74 1.515 1.64s-.675 1.64-1.515 1.64z" />
  </svg>
);

export const BscIcon: React.FC<IconProps> = ({ size = 32, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2L6.5 5.5V12.5L12 16L17.5 12.5V5.5L12 2Z" fill="#F0B90B"/>
      <path d="M12 2L6.5 5.5L12 9L17.5 5.5L12 2Z" fill="#D9A60A"/>
      <path d="M6.5 12.5L12 16V22L6.5 18.5V12.5Z" fill="#F0B90B"/>
      <path d="M12 22V16L6.5 12.5L12 9L17.5 12.5L12 16V22Z" fill="#D9A60A"/>
      <path d="M17.5 12.5V18.5L12 22V16L17.5 12.5Z" fill="#F0B90B"/>
      <path d="M3.5 8L6.5 9.75V14.25L3.5 16V8Z" fill="#F0B90B"/>
      <path d="M20.5 8V16L17.5 14.25V9.75L20.5 8Z" fill="#F0B90B"/>
      <path d="M12 9L17.5 12.5L12 16L6.5 12.5L12 9Z" fill="#F0B90B"/>
    </svg>
  );
  
