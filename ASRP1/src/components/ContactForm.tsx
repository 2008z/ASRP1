import Image from 'next/image';

export default function ContactForm() {
  return (
    <section className="w-full flex flex-col items-center justify-center py-12">
      <Image src="/cfw-contact.png" alt="Contact CFW" width={120} height={120} className="mb-6 rounded-full shadow-lg" />
      <h2 className="text-4xl font-bold text-blue-300 mb-4">تواصل معنا</h2>
      <form className="flex flex-col gap-4 w-full max-w-md bg-gray-800 bg-opacity-70 rounded-xl p-8 shadow-xl">
        <input type="text" placeholder="اسمك" className="p-3 rounded bg-gray-700 text-white" />
        <input type="email" placeholder="بريدك الإلكتروني" className="p-3 rounded bg-gray-700 text-white" />
        <textarea placeholder="رسالتك" className="p-3 rounded bg-gray-700 text-white" rows={4}></textarea>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition">إرسال</button>
      </form>
    </section>
  );
}
