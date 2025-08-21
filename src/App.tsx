import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Phone } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 text-gray-800">
      <header className="p-6 flex justify-between items-center bg-white shadow-md">
        <h1 className="text-2xl font-bold text-blue-600">Porikalan Coaching</h1>
        <nav className="space-x-6">
          <a href="#courses" className="hover:text-blue-500">Courses</a>
          <a href="#about" className="hover:text-blue-500">About</a>
          <a href="#contact" className="hover:text-blue-500">Contact</a>
        </nav>
      </header>

      <main className="p-10">
        <motion.section
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-blue-700 mb-4">Welcome to Porikalan Coaching</h2>
          <p className="text-lg text-gray-600">Your path to success starts here.</p>
        </motion.section>

        <section id="courses" className="grid md:grid-cols-3 gap-6 mb-16">
          {["SSC", "Banking", "Railway"].map((course) => (
            <motion.div
              key={course}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-2xl shadow-md text-center"
            >
              <BookOpen className="mx-auto text-blue-500 mb-4" size={40} />
              <h3 className="text-xl font-semibold mb-2">{course} Coaching</h3>
              <p className="text-gray-600">Comprehensive preparation for {course} exams.</p>
            </motion.div>
          ))}
        </section>

        <section id="about" className="bg-white p-8 rounded-2xl shadow-md mb-16">
          <h3 className="text-2xl font-semibold mb-4">About Us</h3>
          <p className="text-gray-600">
            Porikalan Coaching is dedicated to providing quality education and personalized guidance
            to help students achieve their career goals.
          </p>
        </section>

        <section id="contact" className="text-center">
          <h3 className="text-2xl font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-600 flex justify-center items-center gap-2">
            <Phone /> Call us at <strong>+91 789658787</strong>
          </p>
        </section>
      </main>

      <footer className="text-center p-4 bg-white shadow-inner mt-10">
        <p className="text-gray-500">© {new Date().getFullYear()} Porikalan Coaching. All rights reserved.</p>
      </footer>
    </div>
  )
}
