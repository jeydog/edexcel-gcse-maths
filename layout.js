import "../styles/globals.css";

export const metadata = {
  title: "GCSE Edexcel Maths Higher Revision",
  description: "Complete revision guide for GCSE Edexcel Maths Higher Tier",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-indigo-50 text-gray-800">
        {children}
      </body>
    </html>
  );
}
