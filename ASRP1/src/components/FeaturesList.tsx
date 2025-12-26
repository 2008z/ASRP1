import Image from 'next/image';

export default function FeaturesList() {
  return (
    <section className="w-full flex flex-col items-center justify-center py-12">
      <Image src="/cfw-features.png" alt="CFW Features" width={180} height={120} className="mb-6 rounded-xl shadow-xl" />
      <h2 className="text-4xl font-bold text-blue-300 mb-4">مميزات CFW</h2>
      <ul className="list-disc pl-6 text-lg text-gray-200">
        <li>سرعة عالية وأداء ممتاز</li>
        <li>دعم فني متواصل 24/7</li>
        <li>تحديثات مستمرة</li>
        <li>مجتمع نشط ومميز</li>
        <li>حماية وخصوصية متقدمة</li>
      </ul>
    </section>
  );
}
