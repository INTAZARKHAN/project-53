export default function ServicesPage() {
  return (
    <div className="p-8 border border-blue-400 rounded-lg shadow-md bg-white">
      <h2 className="text-3xl font-bold text-blue-600 mb-6 text-center">
        My Services
      </h2>

      <ul className="space-y-4 text-gray-700 text-lg">
        <li className="p-4 border border-blue-300 rounded-md hover:bg-blue-50 transition">
          ✅ Custom Web Development
        </li>
        <li className="p-4 border border-blue-300 rounded-md hover:bg-blue-50 transition">
          ✅ Responsive UI with TailwindCSS
        </li>
        <li className="p-4 border border-blue-300 rounded-md hover:bg-blue-50 transition">
          ✅ Next.js & TypeScript Solutions
        </li>
        <li className="p-4 border border-blue-300 rounded-md hover:bg-blue-50 transition">
          ✅ Portfolio & Business Websites
        </li>
      </ul>
    </div>
  );
}
