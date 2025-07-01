import { useRouter } from "next/router";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  const router = useRouter();

  return (
    <div className="bg-white text-gray-900">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center text-white px-6 overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1581093588401-09b2a6c28a94?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60"></div>

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-md">
            Welcome to Aura
          </h1>
          <p className="mt-6 text-lg md:text-xl max-w-xl mx-auto text-white/90">
            The most intuitive programming playground – run, learn, and innovate in-browser.
          </p>
          <button
            onClick={() => router.push("/playground")}
            className="mt-8 px-6 py-3 bg-white text-gray-800 font-medium rounded-full hover:bg-gray-200 transition"
          >
            Try Aura Now →
          </button>
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <Image
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80"
          alt="Developers collaborating"
          width={600}
          height={400}
          className="rounded-xl shadow-lg"
        />
        <div>
          <h2 className="text-3xl font-bold mb-4">What is Aura?</h2>
          <p className="text-lg mb-4">
            Aura is a lightweight, expressive interpreted language built entirely in-browser.
            It’s designed for students, creators, and future engineers to deeply understand programming.
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>⚡ Zero setup — runs right in your browser</li>
            <li>🧠 Beginner-friendly syntax</li>
            <li>🛠️ Built from scratch: lexer, parser, interpreter</li>
            <li>💻 Open-source and extendable for innovators</li>
          </ul>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-100 py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">Core Features</h2>
        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            ["🔤 Clean Syntax", "Write `print \"Hello\"` and see results instantly."],
            ["🚀 In-Browser Execution", "No setup, no installs, just code."],
            ["📚 Built for Learning", "Perfect for CS students and beginners."],
            ["🧩 Fully Extendable", "Tweak syntax, add features, own it."],
          ].map(([title, desc], i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-10">Aura in Action</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80",
          ].map((src, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl shadow-lg hover:scale-[1.03] transition"
            >
              <Image
                src={src}
                alt={`Aura showcase ${i + 1}`}
                width={600}
                height={400}
                className="rounded-lg"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Visionary Quote Section */}
      <section className="bg-black text-white py-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <Image
            src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=600&q=80"
            alt="Tech Leader"
            width={160}
            height={160}
            className="rounded-full mx-auto mb-6 border-4 border-white shadow-xl"
          />
          <h2 className="text-2xl md:text-3xl font-semibold italic mb-4">
            “Tools like Aura are shaping how the next generation will learn to code — fast, intuitive, and fun.”
          </h2>
          <p className="text-white/70 text-lg">— Tech Visionary & Innovator</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1f1c2c] text-white text-center py-20 px-6">
        <h2 className="text-3xl font-bold mb-4">Start your Aura journey</h2>
        <p className="mb-6 text-lg">Code. Learn. Experiment. Right here, right now.</p>
        <button
          onClick={() => router.push("/playground")}
          className="px-6 py-3 bg-white text-[#1f1c2c] rounded-full text-lg font-semibold hover:bg-gray-100 transition"
        >
          Launch Playground →
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-6 text-center text-sm">
        © 2025 Aura. Crafted with ❤️ by Arun.
      </footer>
    </div>
  );
}
