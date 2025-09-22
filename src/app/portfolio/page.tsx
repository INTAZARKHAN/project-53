export default function PortfolioPage() {
  return (
    <div className="p-6 border border-blue-400 rounded-lg shadow-sm">
      <h2 className="text-3xl font-bold text-blue-600 mb-4">Portfolio</h2>
      <p className="text-gray-700 mb-2">
        A showcase of my professional work and projects.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border border-blue-300 rounded-lg hover:shadow-lg transition">
          <h3 className="font-semibold text-blue-500">Project 1</h3>
          <p>Modern Business Website</p>
        </div>
        <div className="p-4 border border-blue-300 rounded-lg hover:shadow-lg transition">
          <h3 className="font-semibold text-blue-500">Project 2</h3>
          <p>Portfolio for a Designer</p>
        </div>
        <div className="p-4 border border-blue-300 rounded-lg hover:shadow-lg transition">
          <h3 className="font-semibold text-blue-500">Project 3</h3>
          <p>Responsive Web App</p>
        </div>
      </div>
    </div>
  );
}
