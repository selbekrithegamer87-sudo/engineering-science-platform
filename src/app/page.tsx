export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation */}
      <nav className="bg-primary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Engineering Science</h1>
          <ul className="flex gap-6">
            <li><a href="/lessons" className="hover:text-accent">Lessons</a></li>
            <li><a href="/problems" className="hover:text-accent">Problems</a></li>
            <li><a href="/resources" className="hover:text-accent">Resources</a></li>
            <li><a href="#login" className="hover:text-accent">Login</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold text-primary mb-4">
          Master Engineering Science
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Comprehensive learning platform for preparatory class students
        </p>
        <button className="bg-secondary hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition">
          Get Started
        </button>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-primary mb-12">
            Key Features
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <div className="text-4xl mb-4">📚</div>
              <h4 className="text-xl font-bold text-primary mb-2">Comprehensive Lessons</h4>
              <p className="text-gray-600">
                Detailed lessons covering all aspects of engineering science
              </p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <div className="text-4xl mb-4">✏️</div>
              <h4 className="text-xl font-bold text-primary mb-2">Problem Sets</h4>
              <p className="text-gray-600">
                Practice with hundreds of problems and detailed solutions
              </p>
            </div>
            <div className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition">
              <div className="text-4xl mb-4">📊</div>
              <h4 className="text-xl font-bold text-primary mb-2">Track Progress</h4>
              <p className="text-gray-600">
                Monitor your learning journey with progress tracking
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2026 Engineering Science Platform. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
