import Footer from '@/components/footer';
import Header from '@/components/header';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 items-center justify-center py-12">
        {children}
      </main>
      <Footer />
    </div>
  );
}
