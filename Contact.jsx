import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true)
    }, 1000)
  }

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-white via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-800 to-gray-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-6">
            Let's Create
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-300">Magic Together</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Ready to bring your vision to life? Get in touch and let's discuss your next unforgettable event.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl p-10 border border-white/40 dark:border-gray-700/40 shadow-2xl hover:shadow-3xl transition-shadow duration-500">
              <Phone className="h-16 w-16 bg-blue-500/20 text-blue-600 p-4 rounded-3xl mb-6 inline-block" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Phone</h3>
              <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                +1 (555) 123-4567
              </p>
            </div>

            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl p-10 border border-white/40 dark:border-gray-700/40 shadow-2xl hover:shadow-3xl transition-shadow duration-500">
              <Mail className="h-16 w-16 bg-emerald-500/20 text-emerald-600 p-4 rounded-3xl mb-6 inline-block" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Email</h3>
              <p className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent break-all">
                hello@eventhub.com
              </p>
            </div>

            <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl p-10 border border-white/40 dark:border-gray-700/40 shadow-2xl hover:shadow-3xl transition-shadow duration-500">
              <MapPin className="h-16 w-16 bg-purple-500/20 text-purple-600 p-4 rounded-3xl mb-6 inline-block" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Visit Us</h3>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                123 Event Street<br />
                Downtown, NY 10001<br />
                United States
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl p-12 border border-white/50 dark:border-gray-800/50 shadow-2xl"
          >
            {submitted ? (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-20"
              >
                <div className="w-24 h-24 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl">
                  <Send className="h-12 w-12 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Message Sent!</h3>
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                  We'll get back to you within 24 hours. Thank you for reaching out!
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setFormData({ name: '', email: '', message: '' })
                    setSubmitted(false)
                  }}
                  className="px-12 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                >
                  Send Another
                </motion.button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-4">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-5 border-2 border-gray-200 dark:border-gray-700 rounded-3xl bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-lg placeholder-gray-500 font-medium"
                    placeholder="What's your name?"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-4">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-5 border-2 border-gray-200 dark:border-gray-700 rounded-3xl bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-lg placeholder-gray-500 font-medium"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-4">
                    Tell us about your event
                  </label>
                  <textarea
                    rows="6"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-5 border-2 border-gray-200 dark:border-gray-700 rounded-3xl bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 text-lg placeholder-gray-500 font-medium resize-vertical"
                    placeholder="We'd love to hear about your vision..."
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full p-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white text-xl font-bold rounded-3xl shadow-2xl hover:shadow-3xl hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 transition-all duration-300 flex items-center justify-center gap-3"
                >
                  <Send className="h-7 w-7" />
                  Send Message
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Contact
