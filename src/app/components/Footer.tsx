export default function Footer() {
    return (
      <footer className="bg-green-800 text-white mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-12 px-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/favicon.ico" alt="logo" className="w-8 h-8" />
              <h2 className="text-xl font-bold">Piknic</h2>
            </div>
            <p className="text-gray-200 text-sm md:text-base">
              Tabiat bilan uyg‘unlikda sayohatni boshlang. Eng yaxshi turistik mahsulotlar bizda!
            </p>
            <div className="flex gap-4 mt-4 text-sm">
              <a href="#" className="hover:text-gray-300">Facebook</a>
              <a href="#" className="hover:text-gray-300">Instagram</a>
              <a href="#" className="hover:text-gray-300">Twitter</a>
            </div>
          </div>
  
          <div>
            <h3 className="font-semibold mb-3">Kompaniya</h3>
            <ul className="space-y-2 text-gray-200 text-sm md:text-base">
              <li><a href="#">Biz haqimizda</a></li>
              <li><a href="#">Karyera</a></li>
              <li><a href="#">Aloqa</a></li>
            </ul>
          </div>
  
          <div>
            <h3 className="font-semibold mb-3">Yordam</h3>
            <ul className="space-y-2 text-gray-200 text-sm md:text-base">
              <li><a href="#">Qo‘llab-quvvatlash</a></li>
              <li><a href="#">Buyurtma holati</a></li>
              <li><a href="#">Qaytarish siyosati</a></li>
            </ul>
          </div>
  
          <div>
            <h3 className="font-semibold mb-3">Savollar</h3>
            <ul className="space-y-2 text-gray-200 text-sm md:text-base">
              <li><a href="#">Tez-tez so‘raladigan savollar</a></li>
              <li><a href="#">Xavfsizlik</a></li>
              <li><a href="#">Yetkazib berish</a></li>
            </ul>
          </div>
        </div>
  
        <div className="bg-green-900 text-center py-3 text-xs sm:text-sm text-gray-300">
          © 2025 Piknic. Barcha huquqlar himoyalangan.
        </div>
      </footer>
    );
  }
  