export default function Testimonials() {
    const users = ["Ali", "Dilshod", "Malika"];
  
    return (
      <section className="max-w-6xl mx-auto py-14 px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          Bizning mamnun mijozlarimiz
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((name, i) => (
            <div
              key={i}
              className="bg-white shadow rounded-2xl p-6 text-center border"
            >
              <p className="text-gray-600 italic mb-3">
                “Mahsulot sifati juda a’lo! Yetkazib berish tez va qulay.”
              </p>
              <h4 className="font-semibold text-green-700">{name}</h4>
              <p className="text-yellow-500 text-sm mt-1">★★★★★</p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  