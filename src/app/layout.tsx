import type { Metadata } from 'next';
import { Noto_Sans_JP } from 'next/font/google';
import './globals.css';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  variable: '--font-japanese',
  weight: ['400', '500', '700'],
});

export const metadata: Metadata = {
  title: 'Global Girl Friends - グローバル恋愛ゲーム',
  description: 'ポリアモリー対応の恋愛ビジュアルノベルゲーム。5人の多国籍ヒロインとの物語を楽しもう！',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
