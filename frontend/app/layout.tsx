import './globals.css';
import { Providers } from './providers';

export const metadata = {
  title: 'SubSmart M2M Vault',
  description: 'Autonomous AI-driven micro-swaps on Base',
  other: {
    "base:app_id": "6a104e5276994f99114a9c17"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta name="base:app_id" content="6a104e5276994f99114a9c17" />
      </head>
      <body className="bg-black text-white antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}