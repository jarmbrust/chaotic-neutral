import type { Metadata } from 'next';
import { Metamorphous, Oldenburg, Macondo_Swash_Caps } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

// const metamorphous = Metamorphous({
//   weight: '400',
//   variable: '--font-metamorphous',
//   subsets: ['latin'],
// });

// const oldenburg = Oldenburg({
//   weight: '400',
//   variable: '--font-oldenburg',
//   subsets: ['latin'],
// });

const macondo = Macondo_Swash_Caps({
  weight: '400',
  variable: '--font-macondo',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Games by James',
  description: 'D&D Campaign in the World of Oosular',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-screen">
      <body
        className={`${macondo.variable} ${macondo.variable} antialiased bg-gray-950 text-white h-screen flex flex-col`}
      >
        <nav className="sticky top-0 z-10 w-full flex justify-center py-6 bg-gray-950 border-b border-gray-800">
          <ul className="flex gap-8 text-lg font-semibold text-cyan-600">
            <li>
              <Link href="/" className="hover:text-teal-100">Home</Link>
            </li>
            <li>
              <Link href="/dnd" className="hover:text-teal-100">DnD Campaign</Link>
            </li>
          </ul>
        </nav>
        <main className="flex-1 flex flex-col px-4 sm:px-8 md:px-32 bg-gray-950">{children}</main>
        <footer className="row-start-3 flex gap-[24px] flex-wrap items-left justify-start">
          <p className="text-lg">
            &copy; {new Date().getFullYear()} James Armbrust. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
