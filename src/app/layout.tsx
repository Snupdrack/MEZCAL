import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mezcal Francisco Ruiz | Mezcal Artesanal de Oaxaca",
  description:
    "Mezcal Artesanal Francisco Ruiz. Elaborado en pequeños lotes con maguey Espadín maduro, cocido en hornos de piedra y destilado en alambique de cobre. Mitla, Oaxaca, México. 45% Alc. Vol.",
  keywords: [
    "Mezcal Francisco Ruiz",
    "Mezcal Artesanal",
    "Espadín",
    "Oaxaca",
    "México",
    "Mitla",
    "Maguey",
    "Cremas de Mezcal",
  ],
  icons: {
    icon: "/mezcal-brand.png",
  },
  openGraph: {
    title: "Mezcal Francisco Ruiz | Mezcal Artesanal de Oaxaca",
    description:
      "Mezcal Artesanal Francisco Ruiz. 100% Maguey Espadín. Embotellado, a granel y cremas. Hecho en Mitla, Oaxaca, México.",
    type: "website",
    images: ["/mezcal-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className="dark">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
