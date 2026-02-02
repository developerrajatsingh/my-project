import './globals.css';

export const metadata = {
  title: 'Rajat Singh | Shopify Developer',
  description: 'Shopify Developer & Digital Marketer'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}