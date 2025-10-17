"use client";
import { useState } from "react";

export default function AboutPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !message) {
      setError("Iltimos, barcha maydonlarni to‘ldiring!");
      return;
    }

    setError("");
    setLoading(true);

    // 💡 bu yerda siz haqiqiy backend yoki EmailJS ulashingiz mumkin
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
      setLoading(false);
      alert("Xabaringiz yuborildi ✅");
    }, 1000);
  };

  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800">
        Biz bilan bog‘laning
      </h1>

      <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
        Sizda savol, taklif yoki fikr bormi? Quyidagi formani to‘ldirib yuboring — biz albatta javob beramiz.
      </p>

      <div className="bg-white shadow-lg border border-gray-100 rounded-2xl p-8 md:p-10">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 w-full max-w-2xl mx-auto"
        >
          {/* Ism */}
          <div className="flex flex-col text-left">
            <label htmlFor="name" className="font-medium mb-1 text-gray-700">
              Ismingiz
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ismingizni kiriting"
              className="border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col text-left">
            <label htmlFor="email" className="font-medium mb-1 text-gray-700">
              Elektron pochta
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              className="border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          {/* Xabar */}
          <div className="flex flex-col text-left">
            <label htmlFor="message" className="font-medium mb-1 text-gray-700">
              Xabaringiz
            </label>
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Xabaringizni shu yerda yozing..."
              className="border border-gray-300 rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-600"
            ></textarea>
          </div>

          {/* Xato xabar */}
          {error && <p className="text-red-500 text-sm">{error}</p>}

          {/* Yuborish tugmasi */}
          <button
            type="submit"
            disabled={loading}
            className={`${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-700 hover:bg-green-800"
            } text-white font-semibold py-3 rounded-xl transition`}
          >
            {loading ? "Yuborilmoqda..." : "Xabarni yuborish"}
          </button>
        </form>
      </div>
    </section>
  );
}
