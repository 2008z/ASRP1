import '../styles/globals.css';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div dir="rtl" lang="ar">
      {children}
    </div>
  );
}
