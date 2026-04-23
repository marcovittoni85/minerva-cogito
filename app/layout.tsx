import "./globals.css";

export const metadata = {
  title: "Minerva Cogito",
  description: "Selective intelligence and signals",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
