import React, { useState } from 'react';

const DEVICON = {
  HTML5: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  CSS3: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  JavaScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  TypeScript: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  React: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  Bootstrap: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg',
  'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  'Express.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
  MongoDB: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
  PostgreSQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  MySQL: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
  Supabase: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg',
  Vercel: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg',
  WordPress: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/wordpress/wordpress-plain.svg',
  Git: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
  GitHub: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
  'VS Code': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
  Postman: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg',
};

export function TechIcon({ name, className = 'h-9 w-9' }) {
  const [failed, setFailed] = useState(false);
  const url = DEVICON[name];

  if (url && !failed) {
    return (
      <img
        src={url}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${className} object-contain ${name === 'Express.js' || name === 'GitHub' || name === 'Vercel' ? 'dark:invert' : ''}`}
      />
    );
  }

  return <FallbackIcon name={name} className={className} />;
}

function FallbackIcon({ name, className = 'h-9 w-9' }) {
  switch (name) {
    case 'HTML5':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#E44D26" d="M5.9 27.6L3.6 2h24.8l-2.3 25.6L16 30.4z" />
          <path fill="#F16529" d="M16 28.3l8.2-2.3 1.9-21.9H16z" />
          <path fill="#EBEBEB" d="M16 13.5h-4.1l-.3-3.2H16V7.2H8.2l.1.9.8 8.6H16zm0 8.2h-.1l-3.5-.9-.2-2.5H9.1l.4 4.9 6.5 1.8z" />
          <path fill="#FFF" d="M16 13.5v3.2h3.8l-.4 4-3.4.9v3.3l6.5-1.8.1-.6.7-8.1.1-.9H16zm0-6.3v3.1h7.5l.1-.7.1-1.5.1-.9z" />
        </svg>
      );
    case 'CSS3':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#1572B6" d="M5.9 27.6L3.6 2h24.8l-2.3 25.6L16 30.4z" />
          <path fill="#33A9DC" d="M16 28.3l8.2-2.3 1.9-21.9H16z" />
          <path fill="#FFF" d="M16 13.4h4.1l.3-3.2H16V7.1h7.8l-.1.9-.8 8.6H16z" />
          <path fill="#EBEBEB" d="M16 21.7h-.1l-3.5-.9-.2-2.5H9.1l.4 4.9 6.5 1.8zm-3.9-8.3l.3 3.2H16v-3.2zM8.2 7.1l.3 3.1H16V7.1z" />
          <path fill="#FFF" d="M19.8 16.6l-.4 4.1-3.4.9v3.3l6.5-1.8.1-.6.5-5.9z" />
        </svg>
      );
    case 'JavaScript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="28" height="28" x="2" y="2" rx="4" fill="#F7DF1E" />
          <path fill="#1E1B18" d="M17.5 23.6c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1s-1.2.5-1.2 1.1c0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.6zm-8.6.2c.4.7.7 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.4h2.5v8.5c0 2.6-1.5 3.8-3.7 3.8-2 0-3.2-1-3.8-2.3z" />
        </svg>
      );
    case 'TypeScript':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="28" height="28" x="2" y="2" rx="4" fill="#3178C6" />
          <path fill="#FFF" d="M18.3 16.5H15v10h-2.5v-10H9.2v-2.2h9.1zm1.3 7.6c.6.4 1.5.7 2.5.7 1.1 0 1.7-.4 1.7-1.1 0-.6-.5-1-1.8-1.5-1.9-.7-2.8-1.7-2.8-3.1 0-1.8 1.5-3.1 3.8-3.1 1.1 0 2 .3 2.6.6l-.6 2c-.5-.3-1.2-.5-2-.5-.9 0-1.4.4-1.4.9 0 .6.6.9 1.9 1.4 2 .8 2.8 1.8 2.8 3.3 0 1.9-1.5 3.2-4.1 3.2-1.3 0-2.5-.3-3.2-.8z" />
        </svg>
      );
    case 'React':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#00D8FF" />
          <g fill="none" stroke="#00D8FF" strokeWidth="1.6">
            <ellipse cx="16" cy="16" rx="12.5" ry="4.8" />
            <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );
    case 'Bootstrap':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="28" height="26" x="2" y="3" rx="6" fill="#7952B3" />
          <path fill="#FFF" d="M11.3 9h5.6c2.4 0 4 1.2 4 3.2 0 1.4-.9 2.5-2.2 2.9v.1c1.7.3 2.7 1.5 2.7 3.2 0 2.3-1.8 3.6-4.5 3.6h-5.6zm2.5 5.4h2.6c1.3 0 2.1-.6 2.1-1.7s-.8-1.7-2.1-1.7h-2.6zm0 5.6h2.9c1.5 0 2.3-.7 2.3-1.9 0-1.2-.9-1.8-2.4-1.8h-2.8z" />
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#06B6D4" d="M16 7.5c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C18.08 14.76 19.77 16.5 23.5 16.5c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C21.42 9.24 19.73 7.5 16 7.5zM8.5 16.5c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C10.58 23.76 12.27 25.5 16 25.5c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C13.92 18.24 12.23 16.5 8.5 16.5z" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#539E43" d="M16 2.2L28 9.1v13.8L16 29.8 4 22.9V9.1z" />
          <path fill="#FFF" d="M13.6 19.6c0 1.2-.8 1.9-2 1.9-.9 0-1.6-.4-2-1l1.2-.8c.2.4.5.6.8.6.4 0 .6-.2.6-.7v-6.4h1.4zm2.1.4c.5.7 1.3 1.1 2.4 1.1 1.5 0 2.5-.8 2.5-2 0-1.1-.7-1.6-2.1-2l-.9-.3c-.8-.2-1.1-.4-1.1-.8 0-.4.4-.7 1-.7.6 0 1.1.2 1.4.7l1.1-.8c-.5-.8-1.3-1.2-2.5-1.2-1.4 0-2.4.8-2.4 2 0 1 .6 1.6 2 2l.9.3c.8.2 1.1.4 1.1.8 0 .5-.4.8-1.1.8-.7 0-1.3-.3-1.6-.9z" />
        </svg>
      );
    case 'Express.js':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="28" height="24" x="2" y="4" rx="6" fill="#2A1058" />
          <text x="16" y="20.5" textAnchor="middle" fill="#FFF" fontSize="13.5" fontWeight="700" fontFamily="system-ui,sans-serif">ex</text>
        </svg>
      );
    case 'REST APIs':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="28" height="26" x="2" y="3" rx="6" fill="#7A2CF0" />
          <path fill="none" stroke="#FFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" d="M12 10.5c-1.5 0-2 .8-2 2v1.8c0 .9-.6 1.5-1.4 1.7.8.2 1.4.8 1.4 1.7v1.8c0 1.2.5 2 2 2m8-11c1.5 0 2 .8 2 2v1.8c0 .9.6 1.5 1.4 1.7-.8.2-1.4.8-1.4 1.7v1.8c0 1.2-.5 2-2 2" />
          <circle cx="16" cy="16" r="1.6" fill="#E9D5FF" />
        </svg>
      );
    case 'MongoDB':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#13AA52" d="M16 2.5s6.5 6.8 6.5 14.3c0 5.5-3.4 9.5-5.6 10.8l-.9.5V2.5z" />
          <path fill="#118E44" d="M16 2.5v25.6l-.9-.5C12.9 26.3 9.5 22.3 9.5 16.8 9.5 9.3 16 2.5 16 2.5z" />
          <path fill="#A3E635" d="M15.4 25.5h1.2v4.3h-1.2z" />
        </svg>
      );
    case 'PostgreSQL':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="#336791" />
          <path fill="#FFF" d="M16 8c-4.4 0-7.5 3.1-7.5 7.2 0 3.2 1.9 5.5 4.4 6.4v2.9c0 .9.7 1.5 1.6 1.5s1.5-.6 1.5-1.5v-2.4c.5.1 1 .1 1.5 0v2.4c0 .9.6 1.5 1.5 1.5s1.6-.6 1.6-1.5v-2.9c2.5-.9 4.4-3.2 4.4-6.4C23.5 11.1 20.4 8 16 8zm-2.6 7.4a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4zm5.2 0a1.2 1.2 0 110-2.4 1.2 1.2 0 010 2.4z" />
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="28" height="26" x="2" y="3" rx="6" fill="#00618A" />
          <path fill="#F29111" d="M7.5 21.5c2.5-5.5 6.8-9.2 12.2-10-1.5 2.2-1.8 4.4-.8 6.4 1.2-1 2.7-1.2 4.2-.8-1.4 1.6-1.8 3.2-1.4 4.8-2.2-1.3-4.6-1.6-7.2-.7 1.3-1.4 1.7-2.9 1.2-4.6-2.4 1-4.8 2.6-8.2 4.9z" />
        </svg>
      );
    case 'Supabase':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#3ECF8E" d="M18.3 28.4c-.8 1-2.4.4-2.4-.9V17.6h10.8c2 0 3 2.3 1.7 3.8z" />
          <path fill="#249361" d="M13.7 3.6c.8-1 2.4-.4 2.4.9v9.9H5.3c-2 0-3-2.3-1.7-3.8z" />
        </svg>
      );
    case 'Cloudinary':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#3448C5" d="M24.2 14.3A7.5 7.5 0 009.8 12a6 6 0 00-1.3 11.9h15.2a5 5 0 00.5-9.6z" />
          <path fill="#FFBF00" d="M16 11l3.6 3.8h-2.2v4.7h-2.8v-4.7h-2.2z" />
        </svg>
      );
    case 'JWT':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="#18181B" />
          <path stroke="#D63AFF" strokeWidth="2.4" strokeLinecap="round" d="M16 6.5v6m0 7v6" />
          <path stroke="#00F2E6" strokeWidth="2.4" strokeLinecap="round" d="M7.8 11.2l5.2 3m6 3.6l5.2 3" />
          <path stroke="#FB015B" strokeWidth="2.4" strokeLinecap="round" d="M24.2 11.2l-5.2 3m-6 3.6l-5.2 3" />
        </svg>
      );
    case 'Google Authentication':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#4285F4" d="M28.4 16.3c0-.9-.1-1.8-.2-2.6H16v5h7c-.3 1.6-1.2 3-2.6 3.9v3.2h4.2c2.5-2.3 3.8-5.6 3.8-9.5z" />
          <path fill="#34A853" d="M16 29c3.5 0 6.4-1.2 8.6-3.2l-4.2-3.2c-1.2.8-2.6 1.3-4.4 1.3-3.4 0-6.2-2.3-7.3-5.4H4.4v3.3C6.5 26 10.9 29 16 29z" />
          <path fill="#FBBC05" d="M8.7 18.5c-.3-.8-.4-1.6-.4-2.5s.1-1.7.4-2.5v-3.3H4.4A12.9 12.9 0 003 16c0 2.1.5 4.1 1.4 5.8z" />
          <path fill="#EA4335" d="M16 8.1c1.9 0 3.6.7 5 1.9l3.7-3.7C22.4 4.2 19.5 3 16 3 10.9 3 6.5 6 4.4 10.2l4.3 3.3c1.1-3.1 3.9-5.4 7.3-5.4z" />
        </svg>
      );
    case 'Vercel':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="#111827" />
          <path fill="#FFF" d="M16 7.5l8.8 15H7.2z" />
        </svg>
      );
    case 'Render':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="28" height="28" x="2" y="2" rx="7" fill="#0F172A" />
          <path fill="#46E3B7" d="M18.5 7.5a6.5 6.5 0 00-6.5 6.5v10.5h4.2V14a2.3 2.3 0 014.6 0 2.3 2.3 0 01-2.3 2.3h-1.2l4.7 8.2h4.7l-4.2-7.1A6.5 6.5 0 0018.5 7.5z" />
        </svg>
      );
    case 'WordPress':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="#21759B" />
          <path fill="#FFF" d="M5.5 16c0 4.2 2.4 7.8 6 9.5L6.7 12.1c-.8 1.2-1.2 2.5-1.2 3.9zm18.1-.5c0-1.3-.5-2.2-.9-2.9-.5-.9-1-1.6-1-2.5 0-1 .7-1.9 1.8-1.9h.1A10.5 10.5 0 0016 5.5c-4 0-7.5 2-9.4 5.1h.7c1.2 0 3-.2 3-.2.6 0 .7.8.1.9 0 0-.6.1-1.3.1l4.1 12.2 2.5-7.4-1.8-4.8c-.6 0-1.2-.1-1.2-.1-.6 0-.5-.9.1-.9 0 0 1.8.2 2.9.2 1.2 0 3-.2 3-.2.6 0 .7.8.1.9 0 0-.6.1-1.3.1l4.1 12.1 1.1-3.8c.5-1.5.9-2.7.9-3.9zm-7.4 1.6l-3.4 9.8c1 .3 2.1.5 3.2.5 1.3 0 2.6-.2 3.8-.7l-3.6-9.6zm8.8-4.6c.1.7.1 1.4 0 2.2-.3 1.4-1 2.9-1.9 4.9l-2.8 8c3.6-2 6-5.9 6-10.3 0-1.7-.4-3.4-1.3-4.8z" />
        </svg>
      );
    case 'Elementor':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect width="28" height="28" x="2" y="2" rx="7" fill="#92003B" />
          <path fill="#FFF" d="M10 9.5h2.7v13H10zm5.3 0H22v2.6h-6.7zm0 5.2H22v2.6h-6.7zm0 5.2H22v2.6h-6.7z" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#F05032" d="M29.4 14.6L17.4 2.6a2 2 0 00-2.8 0l-2.5 2.5 3.1 3.1a2.4 2.4 0 013 3l3 3a2.4 2.4 0 11-1.4 1.4l-2.8-2.8v7.4a2.4 2.4 0 11-2 0v-7.6a2.4 2.4 0 01-1.3-3.1L10.7 6.5 2.6 14.6a2 2 0 000 2.8l12 12a2 2 0 002.8 0l12-12a2 2 0 000-2.8z" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M16 3C8.8 3 3 8.8 3 16c0 5.8 3.7 10.6 8.9 12.4.7.1.9-.3.9-.6v-2.3c-3.6.8-4.4-1.7-4.4-1.7-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 1.3 2 1.3 1.2 2 3 1.4 3.8 1.1.1-.8.5-1.4.8-1.7-2.9-.3-5.9-1.4-5.9-6.4 0-1.4.5-2.6 1.3-3.5-.1-.3-.6-1.6.1-3.4 0 0 1.1-.3 3.6 1.3a12.5 12.5 0 016.5 0c2.5-1.7 3.6-1.3 3.6-1.3.7 1.8.3 3.1.1 3.4.8.9 1.3 2.1 1.3 3.5 0 5-3 6.1-5.9 6.4.5.4.9 1.2.9 2.4v3.6c0 .4.2.8.9.6A13 13 0 0029 16c0-7.2-5.8-13-13-13z" />
        </svg>
      );
    case 'VS Code':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path fill="#0065A9" d="M23.2 2.5L11.5 13.8 5.2 9 2.5 10.5v11L5.2 23l6.3-4.8 11.7 11.3 6.3-3V5.5z" />
          <path fill="#007ACC" d="M23.2 2.5v27l6.3-3V5.5z" />
          <path fill="#1F9CF0" d="M23.2 2.5L11.5 13.8 5.2 9 2.5 10.5 8.8 16l-6.3 5.5L5.2 23l6.3-4.8 11.7 11.3z" opacity=".92" />
          <path fill="#0065A9" d="M11.5 13.8L8.8 16l2.7 2.2L23.2 9.4V2.5z" opacity=".4" />
        </svg>
      );
    case 'Postman':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13.5" fill="#FF6C37" />
          <circle cx="16" cy="16" r="9.2" fill="none" stroke="#FFF" strokeWidth="1.6" opacity=".85" />
          <path fill="#FFF" d="M16 9.2a6.8 6.8 0 104.8 11.6l-4.8-4.8V9.2z" />
          <circle cx="19.8" cy="12.2" r="2.2" fill="#FFF" />
          <circle cx="19.8" cy="12.2" r="1" fill="#FF6C37" />
        </svg>
      );
    case 'Antigravity':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="agy-g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#7A2CF0" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <rect width="28" height="28" x="2" y="2" rx="8" fill="url(#agy-g)" />
          <path fill="#FFF" d="M16 6.8l7.5 17.4h-3.4l-1.7-4.2h-4.8l-1.7 4.2H8.5zm0 5.5l-1.5 4.4h3z" />
          <ellipse cx="16" cy="18.5" rx="10.5" ry="2.8" fill="none" stroke="#FFF" strokeWidth="1.4" opacity=".75" transform="rotate(-18 16 18.5)" />
        </svg>
      );
    default:
      return (
        <span className={`grid place-items-center rounded-xl bg-[var(--pri)] text-xs font-bold text-white ${className}`}>
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
