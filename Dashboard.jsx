import { motion } from 'framer-motion'
import { Calendar, Users, DollarSign, Ticket, Activity, BarChart3 } from 'lucide-react'
import { useState, useEffect } from 'react'
import StatsCard from '../StatsCard.jsx'

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalEvents: 124,
    bookings: 89,
    revenue: 45230,
    attendees: 2345
  })

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-800 via-gray-600 to-black dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-6">
            Control
            <br />
            <span>Center</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Monitor your events, track performance, and make data-driven decisions
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          <StatsCard 
            icon={BarChart3}
            title="Total Events"
            value={stats.totalEvents}
            change="+12%"
            color="from-blue-500 to-blue-600"
          />
          <StatsCard 
            icon={Ticket}
            title="Bookings"
            value={stats.bookings}
            change="+28%"
            color="from-emerald-500 to-emerald-600"
          />
          <StatsCard 
            icon={DollarSign}
            title="Revenue"
            value={`$${stats.revenue.toLocaleString()}`}
            change="+15%"
            color="from-purple-500 to-purple-600"
          />
          <StatsCard 
            icon={Users}
            title="Attendees"
            value={stats.attendees.toLocaleString()}
            change="+8%"
            color="from-orange-500 to-orange-600"
          />
        </motion.div>

        {/* Upcoming Events & Recent Bookings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 dark:border-gray-800/50 shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <Calendar className="h-10 w-10 bg-blue-500/20 text-blue-600 p-3 rounded-2xl" />
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Upcoming Events</h3>
                <p className="text-gray-600 dark:text-gray-300">Next 7 days</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { title: "Tech Summit 2025", date: "Mar 15", status: "Confirmed" },
                { title: "Music Festival", date: "Jul 20", status: "Pending" },
                { title: "Corporate Gala", date: "Sep 10", status: "Confirmed" }
              ].map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl hover:shadow-md transition-all duration-300"
                >
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{event.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{event.date}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    event.status === 'Confirmed' 
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' 
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200'
                  }`}>
                    {event.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Recent Bookings */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-3xl p-8 border border-white/50 dark:border-gray-800/50 shadow-2xl"
          >
            <div className="flex items-center gap-4 mb-8">
              <Activity className="h-10 w-10 bg-purple-500/20 text-purple-600 p-3 rounded-2xl" />
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Recent Bookings</h3>
                <p className="text-gray-600 dark:text-gray-300">Last 24 hours</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { name: "Sarah Johnson", event: "Wedding Expo", amount: "$1,200", time: "2h ago" },
                { name: "Mike Chen", event: "Startup Pitch", amount: "$450", time: "5h ago" },
                { name: "Emma Wilson", event: "Art Exhibition", amount: "$250", time: "12h ago" }
              ].map((booking, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl hover:shadow-md transition-all duration-300"
                >
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{booking.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{booking.event}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-emerald-600 text-lg">{booking.amount}</p>
                    <p className="text-xs text-gray-500">{booking.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
