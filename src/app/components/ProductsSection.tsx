"use client";
import { useState } from "react";
import ProductCard from "./ProductCard";

export default function ProductsSection() {
  const allProducts = [
    // 🏕️ Chodirlar
    { id: 1, name: "2 kishilik chodir", price: "$120", image: "/tent1.jpg", category: "chodirlar" },
    { id: 2, name: "4 kishilik chodir", price: "$180", image: "/tent2.jpg", category: "chodirlar" },
    { id: 3, name: "Oilaviy chodir", price: "$250", image: "/tent3.jpg", category: "chodirlar" },
    { id: 4, name: "Tog‘ chodiri", price: "$210", image: "/tent4.jpg", category: "chodirlar" },

    // 🪑 Mebel
    { id: 5, name: "Kamp kreslosi", price: "$80", image: "/chair.jpg", category: "mebel" },
    { id: 6, name: "Katlanadigan stol", price: "$60", image: "/table.jpg", category: "mebel" },
    { id: 7, name: "Kamp stul to‘plami", price: "$95", image: "/chairs.jpg", category: "mebel" },
    { id: 8, name: "Oshxona stoli", price: "$130", image: "/kitchentable.jpg", category: "mebel" },

    // 🍳 Oshxona jihozlari
    { id: 9, name: "Kamp qozon", price: "$45", image: "/pot.jpg", category: "oshxona" },
    { id: 10, name: "Gaz plitasi", price: "$65", image: "/stove.jpg", category: "oshxona" },
    { id: 11, name: "Kamp choynagi", price: "$37", image: "/teapot.jpg", category: "oshxona" },
    { id: 12, name: "Oshxona to‘plami", price: "$90", image: "/cookset.jpg", category: "oshxona" },

    // 💤 Yotish uchun sumkalar
    { id: 13, name: "Uyqu xaltasi", price: "$60", image: "/sleepbag.jpg", category: "sumkalar" },
    { id: 14, name: "Kamp gilami", price: "$35", image: "/mat.jpg", category: "sumkalar" },
    { id: 15, name: "Issiqlik saqlovchi sumka", price: "$55", image: "/warmbag.jpg", category: "sumkalar" },
    { id: 16, name: "Kichik uyqu xaltasi", price: "$40", image: "/sleepmini.jpg", category: "sumkalar" },

    // 🧭 Aksessuarlar
    { id: 17, name: "Kamp fonar", price: "$27", image: "/flashlight.jpg", category: "aksessuarlar" },
    { id: 18, name: "Termos", price: "$25", image: "/thermos.jpg", category: "aksessuarlar" },
    { id: 19, name: "Kamp supurgi", price: "$10", image: "/broom.jpg", category: "aksessuarlar" },
    { id: 20, name: "Stakan to‘plami", price: "$15", image: "/cups.jpg", category: "aksessuarlar" },
  ];

  const [category, setCategory] = useState("barchasi");
  const [showAll, setShowAll] = useState(false);

  // Filter bo‘yicha mahsulotlar
  const filteredProducts =
    category === "barchasi"
      ? allProducts
      : allProducts.filter((p) => p.category === category);

  const visibleProducts = showAll
    ? filteredProducts
    : filteredProducts.slice(0, 12);

  const categories = [
    { key: "barchasi", label: "Barchasi" },
    { key: "chodirlar", label: "Chodirlar" },
    { key: "mebel", label: "Mebel" },
    { key: "oshxona", label: "Oshxona jihozlari" },
    { key: "sumkalar", label: "Yotish uchun sumkalar" },
    { key: "aksessuarlar", label: "Aksessuarlar" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 text-center">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6">
        Kategoriyalar va Mahsulotlar
      </h2>

      {/* Kategoriya tugmalari */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => {
              setCategory(cat.key);
              setShowAll(false);
            }}
            className={`px-4 py-2 rounded-full text-sm sm:text-base border transition ${
              category === cat.key
                ? "bg-green-700 text-white border-green-700"
                : "bg-white text-gray-700 border-gray-300 hover:bg-green-50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Mahsulotlar grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mb-10">
        {visibleProducts.map((item) => (
          <ProductCard key={item.id} {...item} />
        ))}
      </div>

      {/* Tugma */}
      {filteredProducts.length > 12 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="bg-green-700 text-white px-6 py-2 rounded-xl hover:bg-green-800 transition"
        >
          {showAll ? "Kamroq ko‘rsatish" : "Barcha mahsulotlarni ko‘rish"}
        </button>
      )}
    </section>
  );
}
