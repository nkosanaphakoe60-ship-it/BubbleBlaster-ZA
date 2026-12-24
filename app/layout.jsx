import "./globals.css";

export const metadata = {
  title: "BubbleBlaster ZA | Big bubbles. Big fun.",
  description: "Discover the 132-hole electric bubble blaster. South African launch updates coming soon.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
