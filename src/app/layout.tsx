import "./globals.css";

export const metadata = {
  title: "ASK-AI",
  description: "Modern AI Assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        {/* SMALL BRAND TEXT */}
        <div
          style={{
            position: "fixed",
            top: "18px",
            right: "24px",
            fontSize: "0.7rem",
            color: "#94a3b8",
            letterSpacing: "1px",
            zIndex: 999,
            opacity: 0.8,
          }}
        >
          by Tomiwa
        </div>

        {children}

      </body>
    </html>
  );
}