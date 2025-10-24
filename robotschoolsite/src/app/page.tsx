'use client';

import { useState } from 'react';
import Game from './components/game';
import BookADemo from './components/BookADemo';
import Navbar from './components/Navbar';
import Image from 'next/image';

export default function Home() {
  const [isGameOpen, setIsGameOpen] = useState(false);
  const [hoverCard, setHoverCard] = useState<number | null>(null);

  const openGame = () => setIsGameOpen(true);
  const closeGame = () => setIsGameOpen(false);

  // Dummy courses data
  const courses = [
    {
      id: 1,
      title: "Robotics Fundamentals",
      description: "Perfect for beginners! Learn the basics of robotics and programming.",
      price: "$149",
      duration: "8 weeks",
      level: "Beginner",
      image: "/globe.svg",
      color: "from-blue-400 to-blue-600"
    },
    {
      id: 2,
      title: "Advanced Robot Building",
      description: "Take your skills to the next level with complex robot designs and programming.",
      price: "$199",
      duration: "10 weeks",
      level: "Intermediate",
      image: "/window.svg",
      color: "from-purple-400 to-purple-600"
    },
    {
      id: 3,
      title: "AI & Robotics Mastery",
      description: "Combine artificial intelligence with robotics for smart, autonomous creations.",
      price: "$249",
      duration: "12 weeks",
      level: "Advanced",
      image: "/file.svg",
      color: "from-green-400 to-green-600"
    }
  ];

  // Dummy stats data
  const stats = [
    { value: "5,000+", label: "Students Enrolled" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "150+", label: "Robotics Projects" },
    { value: "25+", label: "Expert Instructors" }
  ];

  // Why choose us data
  const benefits = [
    {
      title: "Hands-on Learning",
      description: "Our curriculum focuses on practical, hands-on projects that make learning fun and effective.",
      icon: "🤖"
    },
    {
      title: "Expert Instructors",
      description: "Learn from industry professionals with years of experience in robotics and education.",
      icon: "👨‍🏫"
    },
    {
      title: "Small Class Sizes",
      description: "We maintain small groups to ensure personalized attention for every student.",
      icon: "👥"
    },
    {
      title: "State-of-the-Art Equipment",
      description: "Access to the latest robotics technology and tools for an optimal learning experience.",
      icon: "🔧"
    }
  ];

  return (
    <>
      <Navbar />
      <div className="relative w-full min-h-[91vh]">
        {/* Enhanced Hero Section */}
        <div className="relative w-full overflow-hidden">
          <video
            className="absolute inset-0 w-full h-[80vh] object-cover centered-video"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Children robotics demo video"
            onError={(e) => console.error('Video playback error', e)}
            controls={false}
          >
            <source src="/videos/childvideo.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70"></div>

          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-8 h-[65vh]">
            <div className="animate-fadeIn">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white drop-shadow-lg max-w-4xl mb-6">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-green-500">
                  Ignite Your Child&apos;s Passion for Robotics
                </span>
              </h1>
              <p className="mt-4 text-base md:text-xl text-gray-100 max-w-2xl mx-auto animate-slideUp">
                Interactive, hands-on learning experiences for kids aged 8–16. Fun projects, mentor guidance, and a supportive community.
              </p>
              <div className="mt-8 flex flex-wrap gap-4 justify-center">
                <button
                  onClick={openGame}
                  className="px-8 py-4 bg-gradient-to-r from-green-400 to-blue-600 text-white text-lg font-bold rounded-full shadow-lg hover:scale-105 transform transition duration-300 animate-pulse"
                >
                  Try Our Demo Game
                </button>
                <a href="#courses" className="px-8 py-4 bg-white text-blue-600 text-lg font-bold rounded-full shadow-lg hover:bg-blue-50 transition duration-300">
                  Explore Courses
                </a>
              </div>
            </div>
          </div>
        </div>

        {isGameOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50">
            <div className="relative bg-white p-6 rounded-xl shadow-2xl max-w-2xl w-full">
              <button
                onClick={closeGame}
                className="absolute top-3 right-3 text-gray-600 hover:text-red-600 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition duration-300"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <Game />
            </div>
          </div>
        )}

        {/* Stats Section */}
        <div className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose <span className="text-blue-600">RoboKids</span></h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Course Cards Section */}
        <div id="courses" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Our Popular Courses</h2>
            <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">Discover our most sought-after robotics programs designed to inspire and educate young minds.</p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                  onMouseEnter={() => setHoverCard(course.id)}
                  onMouseLeave={() => setHoverCard(null)}
                >
                  <div className={`h-48 bg-gradient-to-r ${course.color} flex items-center justify-center p-6 relative overflow-hidden`}>
                    <div className="relative h-24 w-24">
                      <Image
                        src={course.image}
                        alt={course.title}
                        width={96}
                        height={96}
                        className={`transition-all duration-500 ${hoverCard === course.id ? 'scale-110' : 'scale-100'}`}
                      />
                    </div>
                    <div className={`absolute inset-0 bg-black opacity-0 ${hoverCard === course.id ? 'opacity-10' : ''} transition-opacity duration-300`}></div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
                      <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">{course.level}</span>
                    </div>
                    <p className="text-gray-600 mb-4">{course.description}</p>
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-2xl font-bold text-blue-600">{course.price}</span>
                        <span className="text-gray-500 text-sm ml-1">/ {course.duration}</span>
                      </div>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300">
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Book A Demo Section */}
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
          <BookADemo />
        </div>

      </div>
      <div className='mb-4'>
        <footer className="py-2 text-center w-full text-gray-600 text-sm">
          &copy; 2024 RoboKids. All rights reserved.
        </footer>
      </div>
    </>
  );
}
