import { motion } from 'framer-motion'
import { useState } from 'react'
import BookingForm from '../BookingForm.jsx'

const Booking = () => {
  const [step, setStep] = useState(1)

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-800 to-gray-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-6">
            Book Your
            <br />
            <span className="text-blue-600 dark:text-blue-400">Event</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Secure your spot with our seamless booking experience
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 dark:border-gray-800/50 overflow-hidden"
        >
          <BookingForm step={step} setStep={setStep} />
        </motion.div>
      </div>
    </div>
  )
}

export default Booking
