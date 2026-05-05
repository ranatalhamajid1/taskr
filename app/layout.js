import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata = {
  title: "taskr — Project & Task Manager",
  description: "A full-stack project and task management app built with Next.js, SQLite, and a premium dark UI. Manage projects, tasks, priorities, statuses, and due dates.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div className="app-shell">
          <Sidebar />
          <main className="main-content">{children}</main>
        </div>
      </body>
    </html>
  );
}
