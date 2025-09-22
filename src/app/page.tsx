export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between">
      <div className="max-w-lg">
        <h1 className="text-4xl font-bold mb-4">
          Welcome, <span className="text-blue-600">Intazar Khan</span>
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Building modern web experiences with Next.js 15 and Tailwind CSS.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <a
            href="/services"
            className="border-2 border-blue-500 text-blue-600 rounded-lg p-4 text-center hover:bg-blue-50"
          >
            Services
          </a>
          <a
            href="/about"
            className="border-2 border-blue-500 text-blue-600 rounded-lg p-4 text-center hover:bg-blue-50"
          >
            About
          </a>
          <a
            href="/portfolio"
            className="border-2 border-blue-500 text-blue-600 rounded-lg p-4 text-center hover:bg-blue-50"
          >
            Portfolio
          </a>
          <a
            href="/contact"
            className="border-2 border-blue-500 text-blue-600 rounded-lg p-4 text-center hover:bg-blue-50"
          >
            Contact
          </a>
        </div>
      </div>

      {/* Right side image */}
      <div className="mt-8 md:mt-0 md:ml-8">
        <img
          src="/exercise.jpg"
          alt="Exercising"
          className="w-80 h-auto rounded-lg shadow-lg border-2 border-blue-400"
        />
      </div>
    </section>
  );
}
