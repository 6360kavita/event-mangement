import { motion } from 'framer-motion'

const GalleryImage = ({ image }) => {
  return (
    <motion.div className="h-80 w-full relative overflow-hidden">
      <motion.img
        src={image.src}
        alt={image.alt}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        whileHover={{ scale: 1.1 }}
      />
      
      {/* Shimmer effect */}
      <motion.div 
        className="absolute inset-0 bg-gradient-x opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(-45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)"
        }}
        animate={{ 
          backgroundPositionX: ["0%", "100%", "0%"],
          backgroundSize: "200% 100%"
        }}
        transition={{ 
          duration: 2, 
          repeat: Infinity,
          repeatType: "reverse"
        }}
      />
    </motion.div>
  )
}

export default GalleryImage
