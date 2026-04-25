import { motion } from 'framer-motion'
import { Image, Search, Filter } from 'lucide-react'
import { useState } from 'react'
import GalleryImage from '../GalleryImage.jsx'

const galleryImages = [
  {
    id: 1,
    src: "https://sp-ao.shortpixel.ai/client/to_auto,q_lossy,ret_img/https://www.ptaufiqphotography.com/wp-content/uploads/2024/06/ptaufiq-indian-wedding-rajkot-India-ceremony-couple-portraits.jpg",
    alt: "Wedding ceremony",
    category: "weddings"
  },
  {
    id: 2,
    src: "https://img.freepik.com/premium-photo/corporate-meeting-professional-realistic-executive-boardroom-hightech-futuristic-clean-desi_979520-31742.jpg?w=2000",
    alt: "Art gallery opening",
    category: "corporate"
  },
  {
    id: 3,
    src: "https://tse2.mm.bing.net/th/id/OIP.ld4bLbcY0d69aRu6-J2ergHaEG?rs=1&pid=ImgDetMain&o=7&rm=3",
    alt: "Music festival crowd",
    category: "festivals"
  },
  {
    id: 4,
    src: "https://images.squarespace-cdn.com/content/v1/62fbfbed423b4f1bb8caed31/f0a0b3bd-2bbd-4984-864e-8a8e7a8629fc/v2-eorg7-dfmkj.jpg?format=1000w",
    alt: "Conference keynote",
    category: "corporate"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&h=600&fit=crop",
    alt: "Gala dinner setup",
    category: "weddings"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1574680178055-beac25b2c1bb?w=800&h=600&fit=crop",
    alt: "Startup event networking",
    category: "corporate"
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
    alt: "Live concert performance",
    category: "festivals"
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1517457373958-b7bdd4587206?w=800&h=600&fit=crop",
    alt: "Tech conference expo",
    category: "corporate"
  }
]

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  const filteredImages = galleryImages.filter(image => {
    const matchesFilter = filter === 'all' || image.category === filter
    const matchesSearch = image.alt.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="min-h-screen py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-gray-800 via-gray-600 to-black dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-6">
            Moment
            <br />
            <span>Captured</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Relive the magic through our stunning collection of event memories
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12 items-center justify-center">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search memories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 pr-6 py-4 w-full lg:w-96 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl border border-gray-200 dark:border-gray-700 rounded-3xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg font-medium"
            />
          </div>

          <div className="flex items-center gap-2 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl px-6 py-3 rounded-3xl border border-gray-200 dark:border-gray-700 shadow-lg">
            <Filter className="h-5 w-5 text-gray-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-transparent border-none outline-none text-lg font-semibold text-gray-900 dark:text-white cursor-pointer"
            >
              <option value="all">All Events</option>
              <option value="corporate">Corporate</option>
              <option value="weddings">Weddings</option>
              <option value="festivals">Festivals</option>
            </select>
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          layout
        >
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, y: -10 }}
              className="group relative overflow-hidden rounded-3xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl border-2 border-white/30 dark:border-gray-700/50 shadow-xl hover:shadow-2xl hover:border-blue-300/50 transition-all duration-500 cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <GalleryImage image={image} />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{image.alt}</h3>
                  <span className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-2xl text-white font-semibold text-sm">
                    {image.category.toUpperCase()}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-8"
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-full object-contain rounded-3xl shadow-2xl"
              initial={{ scale: 0.8, rotate: -5 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.4 }}
            />
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Gallery
