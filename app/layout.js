import './globals.css';

export const metadata = {
  title: 'Agentic Capabilities',
  description: 'Discover what this autonomous agent can do.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
