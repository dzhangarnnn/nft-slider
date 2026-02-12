import { Inter, Poppins } from "next/font/google";
import './globals.scss';
import { StoreProvider } from "@/lib/store";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["500"],
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable}`}>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
