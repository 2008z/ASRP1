
import Head from 'next/head';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 to-gray-900">
      <Head>
        <title>تواصل معنا | CFW</title>
      </Head>
      <main className="max-w-2xl bg-gray-800 bg-opacity-70 rounded-xl p-8 shadow-xl mt-12">
        <ContactForm />
      </main>
    </div>
  );
}
