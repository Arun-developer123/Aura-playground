import { useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";
import { motion } from "framer-motion";

const programs = [
  {
    title: "Print Hello World",
    code: `print "Hello World"`,
    output: `Hello World`,
  },
  {
    title: "Addition of Two Numbers",
    code: `let x = 5
let y = 10
let sum = x + y
print sum`,
    output: `15`,
  },
  {
    title: "Ask User Name",
    code: `let name = ask "What is your name?"
print "Hello " + name`,
    output: `Hello <user input>`,
  },
  {
    title: "If-Else Example",
    code: `let age = 18
if age >= 18
  print "You are an adult"
else
  print "You are a minor"
end`,
    output: `You are an adult`,
  },
  {
    title: "While Loop Example",
    code: `let i = 1
while i <= 5
  print i
  let i = i + 1
end`,
    output: `1\n2\n3\n4\n5`,
  },
  {
    title: "Simple Function",
    code: `define greet name
  print "Hello " + name
end

greet "Aura"`,
    output: `Hello Aura`,
  },
  {
    title: "Function with Default Value",
    code: `define welcome name
  if name == null
    name = "Guest"
  end
  print "Welcome " + name
end

welcome "Arun"
welcome null`,
    output: `Welcome Guest\nWelcome Arun`,
  },
  {
    title: "Function Return Value",
    code: `define square n
  return n * n
end

let result = square 6
print result`,
    output: `36`,
  },
  {
    title: "Ask User Age and Validate",
    code: `let age = ask "Enter your age:"
if age >= 18
  print "Eligible"
else
  print "Not eligible"
end`,
    output: `Eligible or Not eligible (based on input)`,
  },
  {
    title: "String Concatenation",
    code: `let first = "Hello"
let last = "Dear"
print first + " " + last`,
    output: `Hello Dear`,
  },
  {
    title: "Class with Method",
    code: `class Person
  init name
    this.name = name
  end

  define greet
    print "Hi " + this.name
  end
end

let p = Person("Aura")
p.greet`,
    output: `Hi Aura`,
  },
  {
    title: "Multiple Method Calls",
    code: `define double x
  print x * 2
end

define triple x
  print x * 3
end

double(4)
triple(3)`,
    output: `8\n9`,
  },
  {
    title: "Nested If Example",
    code: `let marks = 85
if marks >= 60
  if marks >= 90
    print "Excellent"
  else
    print "Good"
  end
else
  print "Fail"
end`,
    output: `Good`,
  },
  {
    title: "Factorial Using While Loop",
    code: `let n = 5
let fact = 1
while n > 0
  let fact = fact * n
  let n = n - 1
end
print fact`,
    output: `120`,
  },
  {
    title: "Function Calling Function",
    code: `define add a b
  return a + b
end

define calc
  return add(4, 6)
end

print calc()`,
    output: `10`,
  },
  {
    title: "Use of `this` and Assignment",
    code: `class Counter
  init
    this.count = 0
  end

  define inc
    this.count = this.count + 1
  end

  define show
    print this.count
  end
end

let c = Counter()
c.inc
c.inc
c.show`,
    output: `2`,
  },
  {
    title: "Student Grade System",
    code: `class Student
  init name marks
    this.name = name
    this.marks = marks
  end

  define grade
    if this.marks >= 90
      print "A"
    else if this.marks >= 75
      print "B"
    else
      print "C"
    end
  end
end

let s = Student("Arun", 88)
s.grade()`,
    output: `B`,
  },
  {
    title: "Bank Object Simulation",
    code: `class Bank
  init balance
    this.balance = balance
  end

  define deposit amount
    this.balance = this.balance + amount
  end

  define display
    print this.balance
  end
end

let b = Bank(1000)
b.deposit(500)
b.display()`,
    output: `1500`,
  },
  {
    title: "Quiz Object Simulation",
    code: `class Quiz
  init
    this.question = ""
    this.answer = ""
  end

  define setQuestion q
    this.question = q
  end

  define setAnswer a
    this.answer = a
  end

  define run
    print this.question
    let user = ask "Answer: "
    if user == this.answer
      print "Correct!"
    else
      print "Wrong!"
    end
  end
end

let q = Quiz()
q.setQuestion("2 + 2?")
q.setAnswer("4")
q.run()`,
    output: `Correct! or Wrong! based on input`,
  }
];



export default function Home() {
  const router = useRouter();
  const [selectedProgram, setSelectedProgram] = useState<number | null>(null);

  return (
    <div className="bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center text-white px-6 overflow-hidden bg-black">

  {/* ✅ Background logo image */}  
  <div className="absolute inset-0 z-0">
    <Image
  src="/logo.png"
  alt="Aura Logo"
  width={800}
  height={800}
  className="absolute z-0 pointer-events-none object-contain left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
  style={{ opacity: 0.45 }}
/>
  </div>



  {/* ✅ Foreground text content */}
  <motion.div
    initial={{ opacity: 0, y: -30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="relative z-20"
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

    <button
      onClick={() => {
        const section = document.getElementById("programs-section");
        section?.scrollIntoView({ behavior: "smooth" });
      }}
      className="mt-4 px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
    >
      View Programs →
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
            ["🔤 Clean Syntax", 'Write `print "Hello"` and see results instantly.'],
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

      {/* Programs Section */}
      <section id="programs-section" className="bg-white py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">Sample Aura Programs</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {programs.map((prog, i) => (
            <div
              key={i}
              onClick={() => setSelectedProgram(i)}
              className="border rounded-xl p-6 shadow hover:shadow-lg cursor-pointer transition text-left"
            >
              <h3 className="text-xl font-semibold mb-2">{prog.title}</h3>
              <p className="text-sm text-gray-500">Click to view code & output</p>
            </div>
          ))}
        </div>

        {selectedProgram !== null && (
  <div className="mt-12 max-w-3xl mx-auto text-left bg-gray-100 p-6 rounded-xl shadow-inner">
    <h3 className="text-2xl font-bold mb-4">
      {programs[selectedProgram].title}
    </h3>
    <p className="text-sm text-gray-500 mb-2">Aura Code:</p>
    <pre className="bg-black text-green-400 p-4 rounded mb-4 whitespace-pre-wrap">
      {programs[selectedProgram].code}
    </pre>
    <p className="text-sm text-gray-500 mb-2">Expected Output:</p>
    <pre className="bg-gray-800 text-yellow-300 p-4 rounded whitespace-pre-wrap">
      {programs[selectedProgram].output}
    </pre>

    <button
      onClick={() => {
        localStorage.setItem(
          "selectedAuraCode",
          programs[selectedProgram].code
        );
        router.push("/playground");
      }}
      className="mt-6 px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
    >
      Run in Playground →
    </button>
  </div>
)}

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
