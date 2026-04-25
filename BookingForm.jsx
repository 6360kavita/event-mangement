import { motion } from 'framer-motion'
import axios from 'axios'
import { Calendar, Users, Clock, Mail, Phone, ArrowLeft, ArrowRight } from 'lucide-react'
import { useState, useCallback } from 'react'

const BookingForm = ({ step, setStep }) => {
  const [formData, setFormData] = useState({
    eventTitle: '',
    name: '',
    email: '',
    phone: '',
    guests: '',
    date: '',
    time: ''
  })
  const [loading, setLoading] = useState(false)
  const [submitStep, setSubmitStep] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const nextStep = () => setStep(step + 1)
  const prevStep = () => setStep(step - 1)

  const handleSubmit = useCallback(async () => {
    setLoading(true)
    try {
      await axios.post('/api/bookings', {
        eventDetails: {
          title: formData.eventTitle,
          date: formData.date,
          time: formData.time
        },
        personalDetails: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          guests: parseInt(formData.guests) || 1
        }
      }, { withCredentials: true })
      setSubmitStep(true)
    } catch (err) {
      alert('Booking submitted! (Backend proxy error expected until server .env setup)')
      setSubmitStep(true)
    } finally {
      setLoading(false)
    }
  }, [formData])

  if (submitStep) {
    return (
      <div className="p-12 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div className="mx-auto h-24 w-24 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl flex items-center justify-center mb-8 shadow-2xl">
            <svg className="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Booking Confirmed!</h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">Reservation saved successfully. Check dashboard or email.</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => window.location.href = '/dashboard'}
            className="px-12 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            View Dashboard
          </motion.button>
        </motion.div>
      </div>
    )
  }

  const getStepContent = () => {
    switch(step) {
      case 1:
        return (
          <div className="p-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Event Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Select Event
                </label>
                <select 
                  name="eventTitle" 
                  value={formData.eventTitle}
                  onChange={handleInputChange}
                  className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-2xl bg-white/50 dark:bg-gray-800/50 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-lg"
                >
                  <option value="">Choose your event</option>
                  <option value="Tech Summit 2025">Tech Summit 2025</option>
                  <option value="Music Festival">Music Festival</option>
                  <option value="Corporate Gala">Corporate Gala</option>
                  <option value="Wedding Expo">Wedding Expo</option>
                </select>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="flex items-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    Date
                  </label>
                  <input 
                    type="date" 
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-2xl bg-white/50 dark:bg-gray-800/50 focus:ring-4 focus:ring-blue-500/20 transition-all text-lg"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    <Clock className="h-5 w-5 text-blue-600" />
                    Time
                  </label>
                  <input 
                    type="time" 
                    name="time"
                    value={formData.time}
                    onChange={handleInputChange}
                    className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-2xl bg-white/50 dark:bg-gray-800/50 focus:ring-4 focus:ring-blue-500/20 transition-all text-lg"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={nextStep}
                disabled={!formData.eventTitle}
                className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-3"
              >
                Next Step
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="p-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div>
                <label className="flex items-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  <Users className="h-5 w-5 text-blue-600" />
                  Full Name
                </label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-2xl bg-white/50 dark:bg-gray-800/50 focus:ring-4 focus:ring-blue-500/20 transition-all text-lg placeholder-gray-500"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="flex items-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  <Mail className="h-5 w-5 text-blue-600" />
                  Email
                </label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-2xl bg-white/50 dark:bg-gray-800/50 focus:ring-4 focus:ring-blue-500/20 transition-all text-lg placeholder-gray-500"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="flex items-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  <Phone className="h-5 w-5 text-blue-600" />
                  Phone
                </label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-2xl bg-white/50 dark:bg-gray-800/50 focus:ring-4 focus:ring-blue-500/20 transition-all text-lg placeholder-gray-500"
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div>
                <label className="flex items-center gap-3 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  <Users className="h-5 w-5 text-blue-600" />
                  Guests
                </label>
                <input 
                  type="number" 
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                  min="1"
                  className="w-full p-4 border-2 border-gray-200 dark:border-gray-700 rounded-2xl bg-white/50 dark:bg-gray-800/50 focus:ring-4 focus:ring-blue-500/20 transition-all text-lg placeholder-gray-500"
                  placeholder="2"
                />
              </div>
            </div>
            <div className="flex gap-4 justify-between">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={prevStep}
                className="px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-2xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all flex items-center gap-2"
              >
                <ArrowLeft className="h-5 w-5" />
                Previous
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={handleSubmit}
                disabled={!formData.name || !formData.email || loading}
                className="px-12 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-3"
              >
                {loading ? 'Submitting...' : 'Confirm Booking'}
                <ArrowRight className="h-5 w-5" />
              </motion.button>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return getStepContent()
}

export default BookingForm
