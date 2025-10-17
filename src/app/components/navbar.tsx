import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="text-2xl font-bold text-green-700">
          Piknic
        </Link>

        <div className="flex gap-6 text-sm sm:text-base">
          <Link href="/">Bosh sahifa</Link>
          <Link href="/mahsulotlar">Mahsulotlar</Link>
          <Link href="/about">Aloqa</Link>
          <Link
            href="/blog"
            className="text-green-700 font-semibold hover:underline"
          >
            Blog
          </Link>
        </div>
      </div>
    </nav>
  );
}
