
import Head from 'next/head';
import ServerInfo from '../components/ServerInfo';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 to-gray-900">
      <Head>
        <title>معلومات عن السيرفر | CFW</title>
      </Head>
      <main className="max-w-2xl bg-gray-800 bg-opacity-70 rounded-xl p-8 shadow-xl mt-12">
        <ServerInfo />
      </main>
    </div>
  );
}
