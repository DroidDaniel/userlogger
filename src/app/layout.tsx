import "./globals.css";

export const metadata = {
  title: "User Logger Dashboard",
  description: "Dashboard UI for Token and Request Metadata",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
