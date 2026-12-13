import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CBEBirr Plus - USSD Automation & Banking',
  description: 'Advanced CBE Birr and Other Bank USSD automation app with automated account name lookup, overlay management, and 9-tap cancel support.',
  openGraph: {
    title: 'CBEBirr Plus - USSD Automation & Banking',
    description: 'Advanced CBE Birr and Other Bank USSD automation app with automated account name lookup, overlay management, and 9-tap cancel support.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
      </head>
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
