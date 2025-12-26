import Image from 'next/image';

export default function Hero() {
  return (
    <section className="w-full flex flex-col items-center justify-center py-16">
      <Image src="/cfw-logo.png" alt="CFW Logo" width={120} height={120} className="mb-6 rounded-full shadow-lg" />
      <h1 className="text-6xl font-extrabold text-blue-400 mb-4 drop-shadow-lg">سيرفر CFW الفخم</h1>
      <p className="text-2xl text-gray-200 mb-6">انضم لأفضل مجتمع تقني وألعاب في العالم العربي</p>
      <a href="/contact" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl text-xl transition">انضم الآن</a>
    </section>
  );
}
