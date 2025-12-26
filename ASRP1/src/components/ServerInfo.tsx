import Image from 'next/image';

export default function ServerInfo() {
  return (
    <section className="w-full flex flex-col items-center justify-center py-12">
      <Image src="/cfw-server.png" alt="CFW Server" width={180} height={120} className="mb-6 rounded-xl shadow-xl" />
      <h2 className="text-4xl font-bold text-blue-300 mb-4">عن سيرفر CFW</h2>
      <p className="text-lg text-gray-200 mb-4">سيرفر CFW تم تأسيسه ليقدم أفضل تجربة للمستخدمين في عالم التقنية والألعاب. فريقنا يضم نخبة من الخبراء لضمان الجودة والاحترافية.</p>
      <ul className="list-disc pl-6 text-lg text-gray-200">
        <li>تأسس عام 2022</li>
        <li>أكثر من 10,000 عضو نشط</li>
        <li>دعم فني متواصل 24/7</li>
        <li>مجتمع متعاون واحترافي</li>
      </ul>
    </section>
  );
}
