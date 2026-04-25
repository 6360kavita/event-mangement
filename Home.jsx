import { motion } from 'framer-motion'
import Hero from '../Hero.jsx'

const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-6">
              Premium Event Experiences
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
              Discover unforgettable moments with our world-class event management platform. From intimate gatherings to grand celebrations, we create magic.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="/events"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transform transition-all duration-300 max-w-sm text-center"
              >
                Explore Events
              </a>
              <a
                href="/booking"
                className="px-8 py-4 border-2 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 hover:scale-105 transform transition-all duration-300"
              >
                Book Now
              </a>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  )
}

export default Home
