import { motion } from 'framer-motion'
import { Calendar, MapPin, DollarSign, ArrowRight } from 'lucide-react'

const EventCard = ({ event }) => {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="group bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 dark:border-gray-800/50 shadow-xl hover:shadow-2xl hover:border-blue-200/50 transition-all duration-500 overflow-hidden relative"
    >
      <div className="relative rounded-2xl overflow-hidden mb-6 h-64 bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-600/30 group-hover:to-purple-600/30 transition-all duration-500">
        <img 
          src={event.image} 
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 leading-tight">
        {event.title}
      </h3>
      
      <div className="space-y-3 mb-6">
        <div className="flex items-center text-gray-600 dark:text-gray-300 gap-2">
          <Calendar className="h-5 w-5" />
          <span>{event.date}</span>
        </div>
        <div className="flex items-center text-gray-600 dark:text-gray-300 gap-2">
          <MapPin className="h-5 w-5" />
          <span>{event.location}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center bg-gradient-to-r from-emerald-500/20 to-blue-500/20 backdrop-blur-sm rounded-2xl px-4 py-2 border border-emerald-200/50 text-emerald-700 font-bold text-lg">
          <DollarSign className="h-5 w-5 mr-2" />
          {event.price}
        </div>
        <a
          href="/booking"
          className="group flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors duration-300"
        >
          Book Now
          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
      
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  )
}

export default EventCard
