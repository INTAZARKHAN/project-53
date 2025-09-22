export default function ContactPage() {
  return (
    <div className="p-6 border border-blue-400 rounded-lg shadow-sm">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">Contact Me</h2>
      <p className="mb-4 text-gray-700">Get in touch via email or phone:</p>
      <ul className="space-y-2">
        <li>Email: <span className="text-blue-500">intazar@example.com</span></li>
        <li>Phone: <span className="text-blue-500">+92-300-1234567</span></li>
      </ul>
    </div>
  );
}
