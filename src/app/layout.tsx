import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'El Tocom RD Restaurante | Cocina Dominicana Auténtica',
  description: 'Disfruta de la auténtica cocina dominicana en El Tocom RD. Ofrecemos exquisitas parrilladas, salmón, sangría y un ambiente acogedor en Santo Domingo. ¡Para llevar, entrega o consumo en el lugar!',
  keywords: ["restaurante, comida dominicana, parrillada, salmón, sangría, Santo Domingo, El Tocom RD, comida a domicilio, para llevar, cenar en"],
  openGraph: {
    "title": "El Tocom RD Restaurante | Cocina Dominicana Auténtica",
    "description": "Disfruta de la auténtica cocina dominicana en El Tocom RD. Ofrecemos exquisitas parrilladas, salmón, sangría y un ambiente acogedor en Santo Domingo.",
    "url": "https://eltocomrd.com",
    "siteName": "El Tocom RD",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/several-candles-stand-wooden-shelf_8353-9660.jpg",
        "alt": "Interior del restaurante El Tocom RD"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "El Tocom RD Restaurante | Cocina Dominicana Auténtica",
    "description": "Disfruta de la auténtica cocina dominicana en El Tocom RD. Ofrecemos exquisitas parrilladas, salmón, sangría y un ambiente acogedor en Santo Domingo.",
    "images": [
      "http://img.b2bpic.net/free-photo/several-candles-stand-wooden-shelf_8353-9660.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
