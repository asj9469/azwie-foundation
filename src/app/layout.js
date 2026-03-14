import './globals.css';

export const metadata = {
  title: 'Azwie Foundation',
  description: 'Promoting health equity, cultural diversity, youth development, and community engagement through research and action.',
  keywords: 'Azwie Foundation, health equity, community engagement, cultural diversity, youth development',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
