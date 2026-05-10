'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';

const lessonContent: Record<string, any> = {
  '1': {
    title: 'Introduction to Mechanics',
    course: 'Physics',
    duration: '45 min',
    difficulty: 'easy',
    content: `
      <h2>Introduction to Mechanics</h2>
      <p>Mechanics is the branch of physics that deals with the motion of objects and the forces acting upon them.</p>
      
      <h3>Newton's Laws of Motion</h3>
      <p><strong>First Law (Law of Inertia):</strong> An object in motion stays in motion, and an object at rest stays at rest unless acted upon by an external force.</p>
      
      <p><strong>Second Law (F=ma):</strong> The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass.</p>
      
      <p><strong>Third Law (Action-Reaction):</strong> For every action, there is an equal and opposite reaction.</p>
      
      <h3>Key Concepts</h3>
      <ul>
        <li>Displacement and Velocity</li>
        <li>Acceleration and Forces</li>
        <li>Momentum and Impulse</li>
        <li>Work and Energy</li>
        <li>Kinetic and Potential Energy</li>
      </ul>
    `,
  },
  '2': {
    title: 'Thermodynamics Basics',
    course: 'Physics',
    duration: '60 min',
    difficulty: 'medium',
    content: `
      <h2>Thermodynamics Basics</h2>
      <p>Thermodynamics is the study of heat, energy, and work in physical and chemical processes.</p>
      
      <h3>Laws of Thermodynamics</h3>
      <p><strong>Zeroth Law:</strong> If two objects are in thermal equilibrium with a third object, they are in thermal equilibrium with each other.</p>
      
      <p><strong>First Law:</strong> Energy cannot be created or destroyed, only transformed.</p>
      
      <p><strong>Second Law:</strong> The entropy of an isolated system always increases over time.</p>
      
      <h3>Important Terms</h3>
      <ul>
        <li>Temperature</li>
        <li>Heat and Work</li>
        <li>Internal Energy</li>
        <li>Entropy</li>
        <li>Enthalpy</li>
      </ul>
    `,
  },
};

export default function LessonDetail() {
  const params = useParams();
  const id = params.id as string;
  const lesson = lessonContent[id];

  if (!lesson) {
    return (
      <main className="min-h-screen bg-gray-50">
        <nav className="bg-primary text-white shadow-lg">
          <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold">Engineering Science</Link>
          </div>
        </nav>
        <div className="max-w-4xl mx-auto px-4 py-12">
          <p className="text-center text-gray-600">Lesson not found</p>
          <div className="text-center mt-4">
            <Link href="/lessons" className="text-secondary hover:underline">Back to Lessons</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-primary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:text-accent">Engineering Science</Link>
          <ul className="flex gap-6">
            <li><Link href="/" className="hover:text-accent">Home</Link></li>
            <li><Link href="/lessons" className="hover:text-accent">Lessons</Link></li>
            <li><Link href="/problems" className="hover:text-accent">Problems</Link></li>
            <li><Link href="/resources" className="hover:text-accent">Resources</Link></li>
          </ul>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/lessons" className="text-secondary hover:underline">← Back to Lessons</Link>
        </div>

        {/* Lesson Header */}
        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">{lesson.title}</h1>
          
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold">
              {lesson.course}
            </span>
            <span className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-semibold">
              {lesson.difficulty}
            </span>
            <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
              ⏱️ {lesson.duration}
            </span>
          </div>
        </div>

        {/* Lesson Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-8">
              <div 
                className="prose prose-sm max-w-none text-gray-700"
                dangerouslySetInnerHTML={{ __html: lesson.content }}
              />
            </div>

            {/* Learning Objectives */}
            <div className="bg-white rounded-lg shadow p-8 mt-8">
              <h3 className="text-2xl font-bold text-primary mb-4">Learning Objectives</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span>Understand the fundamental principles and concepts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span>Apply knowledge to solve practical problems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 text-xl">✓</span>
                  <span>Develop critical thinking and analytical skills</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            {/* Progress Card */}
            <div className="bg-white rounded-lg shadow p-6 sticky top-4">
              <h3 className="text-xl font-bold text-primary mb-4">Your Progress</h3>
              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Completion</span>
                  <span>0%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-secondary h-3 rounded-full w-0" />
                </div>
              </div>

              <button className="w-full bg-secondary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition mb-3">
                Continue Learning
              </button>

              <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded transition">
                Mark as Complete
              </button>
            </div>

            {/* Resources Card */}
            <div className="bg-white rounded-lg shadow p-6 mt-6">
              <h3 className="text-lg font-bold text-primary mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-secondary hover:underline">📄 PDF Notes</a></li>
                <li><a href="#" className="text-secondary hover:underline">🎥 Video Tutorial</a></li>
                <li><a href="#" className="text-secondary hover:underline">📊 Interactive Simulation</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-12">
          <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-6 rounded transition">
            ← Previous Lesson
          </button>
          <button className="bg-secondary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded transition">
            Next Lesson →
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-primary text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2026 Engineering Science Platform. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
