import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full h-[250px] sm:h-[400px]">
      <Image
        src="/camp-bg.jpg"
        alt="Camping"
        fill
        className="object-cover brightness-75"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
        <h1 className="text-2xl sm:text-5xl font-bold mb-3">
          Zo‘r jihozlar bilan sarguzashtlarni kashf eting
        </h1>
        <p className="text-sm sm:text-lg max-w-md">
          200+ turli mahsulotlar, 2500+ mijozlar, 20,000+ yetkazib berishlar
        </p>
      </div>
    </section>
  );
}
