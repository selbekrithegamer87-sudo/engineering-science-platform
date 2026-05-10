'use client';

import Link from 'next/link';
import { useState } from 'react';

interface Lesson {
  id: string;
  title: string;
  description: string;
  course: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: string;
}

const lessons: Lesson[] = [
  {
    id: '1',
    title: 'Introduction to Mechanics',
    description: 'Learn the fundamental concepts of classical mechanics including Newton\'s laws and motion',
    course: 'Physics',
    difficulty: 'easy',
    duration: '45 min',
  },
  {
    id: '2',
    title: 'Thermodynamics Basics',
    description: 'Understand heat, temperature, and energy transformations in thermodynamic systems',
    course: 'Physics',
    difficulty: 'medium',
    duration: '60 min',
  },
  {
    id: '3',
    title: 'Electromagnetic Waves',
    description: 'Explore the nature of electromagnetic radiation and wave propagation',
    course: 'Physics',
    difficulty: 'hard',
    duration: '75 min',
  },
  {
    id: '4',
    title: 'Circuit Analysis',
    description: 'Master DC and AC circuit analysis using Ohm\'s law and Kirchhoff\'s rules',
    course: 'Electronics',
    difficulty: 'medium',
    duration: '55 min',
  },
  {
    id: '5',
    title: 'Signal Processing Fundamentals',
    description: 'Introduction to digital and analog signal processing techniques',
    course: 'Electronics',
    difficulty: 'hard',
    duration: '90 min',
  },
  {
    id: '6',
    title: 'Material Properties',
    description: 'Study the mechanical and physical properties of engineering materials',
    course: 'Materials Science',
    difficulty: 'medium',
    duration: '50 min',
  },
];

export default function LessonsPage() {
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const courses = Array.from(new Set(lessons.map(l => l.course)));
  const difficulties = ['easy', 'medium', 'hard'];

  const filteredLessons = lessons.filter(lesson => {
    const courseMatch = selectedCourse === 'all' || lesson.course === selectedCourse;
    const difficultyMatch = selectedDifficulty === 'all' || lesson.difficulty === selectedDifficulty;
    return courseMatch && difficultyMatch;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-primary text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:text-accent">Engineering Science</Link>
          <ul className="flex gap-6">
            <li><Link href="/" className="hover:text-accent">Home</Link></li>
            <li><Link href="/lessons" className="hover:text-accent font-bold">Lessons</Link></li>
            <li><Link href="/problems" className="hover:text-accent">Problems</Link></li>
            <li><Link href="/resources" className="hover:text-accent">Resources</Link></li>
          </ul>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-primary mb-4">Engineering Science Lessons</h1>
          <p className="text-lg text-gray-600">
            Comprehensive lessons covering all aspects of engineering science for preparatory classes
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 bg-white p-6 rounded-lg shadow">
          {/* Course Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Filter by Course</label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              <option value="all">All Courses</option>
              {courses.map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Filter by Difficulty</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
            >
              <option value="all">All Levels</option>
              {difficulties.map(difficulty => (
                <option key={difficulty} value={difficulty}>
                  {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map(lesson => (
            <div key={lesson.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 border border-gray-200">
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-bold text-primary flex-1">{lesson.title}</h3>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getDifficultyColor(lesson.difficulty)}`}>
                  {lesson.difficulty}
                </span>
              </div>

              <p className="text-gray-700 mb-4 text-sm">{lesson.description}</p>

              <div className="flex justify-between items-center text-gray-600 text-sm mb-4">
                <span className="bg-blue-50 px-3 py-1 rounded">{lesson.course}</span>
                <span>⏱️ {lesson.duration}</span>
              </div>

              <button className="w-full bg-secondary hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition">
                Start Lesson
              </button>
            </div>
          ))}
        </div>

        {filteredLessons.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No lessons found matching your filters.</p>
          </div>
        )}

        {/* Stats */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-lg border border-blue-200">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-secondary">{lessons.length}</div>
              <p className="text-gray-600 mt-2">Total Lessons</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary">{courses.length}</div>
              <p className="text-gray-600 mt-2">Courses</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary">100+</div>
              <p className="text-gray-600 mt-2">Hours of Content</p>
            </div>
          </div>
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
