import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Employee Shift Board",
  description: "Shift management system"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
