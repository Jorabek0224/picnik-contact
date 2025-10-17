"use client";
import { ShoppingCart, Star } from "lucide-react";

interface ProductCardProps {
  id: number;
  name: string;
  price: string;       // Masalan "$120"
  oldPrice?: string;   // Masalan "$150"
  image: string;
  rating?: number;
  category: string;
}

export default function ProductCard({
  id,
  name,
  price,
  oldPrice,
  image,
  rating = 5,
}: ProductCardProps) {
  // 🔢 Narxlarni raqamga aylantiramiz
  const numericPrice = Number(price.replace("$", ""));
  const numericOldPrice = oldPrice ? Number(oldPrice.replace("$", "")) : null;

  // 💸 Chegirma foizi hisoblanadi
  const discount =
    numericOldPrice && numericPrice
      ? Math.round(((numericOldPrice - numericPrice) / numericOldPrice) * 100)
      : 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition relative group">
      {/* Rasm */}
      <div className="relative w-full h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
        {/* 🛒 Savatcha tugmasi */}
        <button className="absolute bottom-3 right-3 bg-green-700 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition">
          <ShoppingCart size={18} />
        </button>
      </div>

      {/* Ma’lumotlar */}
      <div className="p-4 text-left">
        <h3 className="font-semibold text-sm sm:text-base mb-2 line-clamp-1">{name}</h3>

        {/* ⭐ Reyting */}
        <div className="flex items-center mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              className={i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}
            />
          ))}
        </div>

        {/* 💰 Narxlar */}
        <div className="flex items-center gap-2">
          {/* Eski narx */}
          {oldPrice && (
            <span className="text-gray-400 line-through text-sm">{oldPrice}</span>
          )}

          {/* Yangi narx */}
          <span className="text-green-700 font-bold text-base">{price}</span>

          {/* Chegirma foizi */}
          {discount > 0 && (
            <span className="text-red-600 font-semibold text-sm">-{discount}%</span>
          )}
        </div>
      </div>
    </div>
  );
}
