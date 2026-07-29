import Header from "./Header";
import Sidebar from "./Sidebar";

type AppLayoutProps = {
  title: string;
  children: React.ReactNode;
};

export default function AppLayout({
  title,
  children,
}: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <Header title={title} />

        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
