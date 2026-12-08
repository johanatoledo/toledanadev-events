
import { Cormorant_Garamond, Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata = {
  title: {
    default: "ToledanaDev Events | Experiencias Digitales",
    template: "%s | ToledanaDev Events",
  },
  description:
    "Invitaciones digitales interactivas y experiencias personalizadas para bodas, quinceaños, cumpleaños y eventos especiales.",
  applicationName: "ToledanaDev Events",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${cormorant.variable} ${montserrat.variable} ${plusJakarta.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
