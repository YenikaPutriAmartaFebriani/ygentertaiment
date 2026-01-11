import { Inter } from 'next/font/google';
import Providers from './providers'; // pastikan import sesuai nama file
import StyledComponentsRegistry from './registry'; // optional, jika pakai Next.js App Router

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Your App',
  description: 'Styled Components with Theming',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}