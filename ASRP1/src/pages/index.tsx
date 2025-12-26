
import Head from 'next/head';
import Hero from '../components/Hero';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 to-gray-900">
      <Head>
        <title>سيرفر CFW الفخم</title>
        <meta name="description" content="موقع لسيرفر CFW الفخم" />
      </Head>
      <Hero />
      <main className="flex-1 w-full flex flex-col items-center">
        <nav className="mb-8 flex gap-6">
          <a href="/about" className="text-lg text-white hover:text-blue-400 transition">معلومات عن السيرفر</a>
          <a href="/features" className="text-lg text-white hover:text-blue-400 transition">مميزات CFW</a>
          <a href="/contact" className="text-lg text-white hover:text-blue-400 transition">تواصل معنا</a>
        </nav>
        <section className="max-w-2xl bg-gray-800 bg-opacity-70 rounded-xl p-8 shadow-xl">
          <h2 className="text-3xl font-bold mb-4 text-blue-300">مرحبًا بك في عالم الفخامة</h2>
          <p className="text-lg text-gray-200">سيرفر CFW يقدم لك أفضل الخدمات والمميزات لعشاق التقنية والألعاب. انضم إلينا الآن واستمتع بتجربة لا مثيل لها!</p>
        </section>
      </main>
      <footer className="w-full py-4 text-center text-gray-400 border-t border-gray-700 mt-8">
        &copy; {new Date().getFullYear()} سيرفر CFW. جميع الحقوق محفوظة.
      </footer>
    </div>
  );
}
