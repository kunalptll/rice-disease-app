import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'

const UploadSection = ({ 
  selectedImage, 
  imagePreview, 
  onImageSelect, 
  onRemoveImage, 
  onPredict,
  isLoading 
}) => {
  const [isDragActive, setIsDragActive] = useState(false)

  // Handle file drop
  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      onImageSelect(acceptedFiles[0])
    }
  }, [onImageSelect])

  // Configure dropzone
  const { getRootProps, getInputProps, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: false,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
  })

  return (
    <motion.div 
      id="upload"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="card mb-8"
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          className="text-primary-600"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="17 8 12 3 7 8"/>
          <line x1="12" y1="3" x2="12" y2="15"/>
        </svg>
        Upload Leaf Image
      </h2>

      {/* Dropzone Area */}
      <AnimatePresence mode="wait">
        {!selectedImage ? (
          <motion.div
            key="dropzone"
            {...getRootProps()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`
              dropzone flex flex-col items-center justify-center py-16
              ${isDragActive ? 'dropzone-active' : ''}
              ${isDragReject ? 'border-red-400 bg-red-50' : ''}
            `}
          >
            <input {...getInputProps()} />
            
            <div className="w-20 h-20 mb-4 bg-primary-100 rounded-full flex items-center justify-center">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="40" 
                height="40" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="#22c55e" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
            
            <p className="text-lg text-gray-600 mb-2">
              {isDragActive 
                ? 'Drop the image here...' 
                : 'Drag & drop a rice leaf image here'}
            </p>
            <p className="text-sm text-gray-400 mb-4">
              or click to browse files
            </p>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span>Supported formats:</span>
              <span className="bg-gray-100 px-2 py-1 rounded">JPEG</span>
              <span className="bg-gray-100 px-2 py-1 rounded">PNG</span>
              <span className="bg-gray-100 px-2 py-1 rounded">WebP</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative"
          >
            {/* Image Preview */}
            <div className="relative rounded-xl overflow-hidden bg-gray-100 border-2 border-gray-200">
              <img 
                src={imagePreview} 
                alt="Preview" 
                className="w-full h-80 object-contain bg-gray-50"
              />
              
              {/* Remove Button */}
              <button
                onClick={onRemoveImage}
                className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-600 
                         w-10 h-10 rounded-full flex items-center justify-center
                         shadow-lg transition-all duration-200 hover:scale-110"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>

            {/* File Info */}
            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Selected file:</p>
                <p className="font-medium text-gray-800 truncate max-w-md">
                  {selectedImage.name}
                </p>
                <p className="text-xs text-gray-400">
                  {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
              
              {/* Change Image Button */}
              <button
                onClick={onRemoveImage}
                className="btn-secondary"
              >
                Change Image
              </button>
            </div>

            {/* Predict Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onPredict}
              disabled={isLoading}
              className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="spinner w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Analyzing Image...</span>
                </>
              ) : (
                <>
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                  <span>Detect Disease</span>
                </>
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default UploadSection

