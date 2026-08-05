import { motion } from 'framer-motion'

const LoadingSpinner = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="card mb-8"
    >
      <div className="flex flex-col items-center justify-center py-16">
        {/* Animated Rice Plant Icon */}
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-24 h-24 mb-6"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="#22c55e" 
            strokeWidth="1.5"
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="w-full h-full"
          >
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
            <path d="M12 6v6l4 2"/>
            <path d="M8 14c.5-2 2-4 4-4s3.5 2 4 4"/>
            <path d="M8 10c.5-1 1.5-2 4-2s3.5 1 4 2"/>
          </svg>
        </motion.div>

        {/* Loading Text */}
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Analyzing Image...
        </h3>
        <p className="text-gray-500 text-center max-w-md">
          Our AI model is currently processing your rice leaf image to detect any diseases.
          This may take a few seconds.
        </p>

        {/* Progress Indicator */}
        <div className="mt-8 flex items-center gap-2">
          <motion.div
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-1 w-8 bg-primary-500 rounded-full"
          />
          <motion.div
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            className="h-1 w-8 bg-primary-500 rounded-full"
          />
          <motion.div
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
            className="h-1 w-8 bg-primary-500 rounded-full"
          />
        </div>
      </div>
    </motion.div>
  )
}

export default LoadingSpinner

