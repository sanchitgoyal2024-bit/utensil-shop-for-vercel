import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

export const metadata = {
  title: 'The Utensil Shop | Premium Wholesale & Retail Quality',
  description: 'Shop top quality cooking utensils, pots, pans, and cutlery for both home and commercial use.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main style={{ minHeight: 'calc(100vh - 350px)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
