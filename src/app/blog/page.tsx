import Image from "next/image";

const blogs = [
  {
    id: 1,
    title: "Tabiatdagi sayohat sizni ilhomlantiradi",
    desc: "Tabiat bag‘rida dam olish, toza havo va tinchlik – bu sizga yangi energiya beradi.",
    image: "/blog1.jpg",
  },
  {
    id: 2,
    title: "Chodir tanlash bo‘yicha maslahatlar",
    desc: "Sarguzashtlaringiz uchun to‘g‘ri chodir tanlash muhim. Mana ba’zi tavsiyalar.",
    image: "/blog2.jpg",
  },
  {
    id: 3,
    title: "Eng yaxshi kamp kreslolar 2025",
    desc: "Yangi modellar va ularning afzalliklarini birgalikda ko‘rib chiqamiz.",
    image: "/blog3.jpg",
  },
  {
    id: 4,
    title: "Oilaviy camping uchun tayyorgarlik",
    desc: "Bolalar bilan tabiat qo‘ynida sayohat qilish uchun kerakli narsalar ro‘yxati.",
    image: "/blog4.jpg",
  },
  {
    id: 5,
    title: "Loyihangizni yanada qulay qilish uchun gadjetlar",
    desc: "Zamonaviy camping gadjetlarining eng foydali turlari haqida.",
    image: "/blog5.jpg",
  },
  {
    id: 6,
    title: "Kamp o‘rindig‘ining qulay variantlari",
    desc: "Sarguzashtda qulaylik muhim — eng yaxshi o‘rindiqlar ro‘yxati bilan tanishing.",
    image: "/blog6.jpg",
  },
  {
    id: 7,
    title: "Tog‘da tunash uchun jihozlar",
    desc: "Tog‘da kechani xavfsiz va qulay o‘tkazish uchun kerakli narsalar.",
    image: "/blog7.jpg",
  },
  {
    id: 8,
    title: "Camping paytida ovqat tayyorlash sirlar",
    desc: "Tabiat qo‘ynida mazali taomlar tayyorlash uchun 5 ta maslahat.",
    image: "/blog8.jpg",
  },
  {
    id: 9,
    title: "Camping joyini to‘g‘ri tanlash",
    desc: "Xavfsiz, chiroyli va qulay joyni qanday tanlash mumkin – bilib oling.",
    image: "/blog9.jpg",
  },
];

export default function BlogPage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      {/* Header */}
      <section className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
          Sayohat va Lager Blogi
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Camping, tabiat va sarguzashtlar haqidagi foydali maqolalar bilan
          tanishing.
        </p>
      </section>

      {/* Blog grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white border rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            <div className="relative w-full h-48">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5 flex flex-col justify-between h-[200px]">
              <h3 className="text-lg font-semibold mb-2">{blog.title}</h3>
              <p className="text-sm text-gray-600 mb-3">{blog.desc}</p>
              <button className="text-green-700 font-semibold hover:underline text-sm">
                Batafsil o‘qish →
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
