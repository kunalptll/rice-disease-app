import { useState, useCallback } from 'react'
import { Toaster } from 'react-hot-toast'
import Header from './components/Header'
import UploadSection from './components/UploadSection'
import ResultsSection from './components/ResultsSection'
import InfoSection from './components/InfoSection'
import Footer from './components/Footer'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'
import axios from 'axios'

// API base URL - change for production
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

function App() {
  // State management
  const [selectedImage, setSelectedImage] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [prediction, setPrediction] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  // Handle image selection
  const handleImageSelect = useCallback((file) => {
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file (JPEG, PNG, etc.)')
        return
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setError('Image size must be less than 10MB')
        return
      }

      setSelectedImage(file)
      setImagePreview(URL.createObjectURL(file))
      setPrediction(null)
      setError(null)
    }
  }, [])

  // Handle image removal
  const handleRemoveImage = useCallback(() => {
    setSelectedImage(null)
    setImagePreview(null)
    setPrediction(null)
    setError(null)
  }, [])

  // Handle prediction
  const handlePredict = useCallback(async () => {
    if (!selectedImage) {
      setError('Please select an image first')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', selectedImage)

      const response = await axios.post(`${API_URL}/api/predict`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 30000, // 30 second timeout
      })

      setPrediction(response.data)
    } catch (err) {
      console.error('Prediction error:', err)

      if (err.response) {
        // Server responded with error
        const detail = err.response.data?.detail || '';
        if (detail.includes('Uncertain') || detail.includes('Low confidence')) {
          setError('Invalid Image Detected: The uploaded image does not appear to be a rice leaf. Please upload a clear image of a rice plant leaf.');
        } else {
          setError(detail || 'Server error occurred');
        }
      } else if (err.request) {
        // No response received
        setError('Unable to connect to server. Please ensure the backend is running.')
      } else {
        // Request setup error
        setError(err.message || 'An error occurred during prediction')
      }
    } finally {
      setIsLoading(false)
    }
  }, [selectedImage, API_URL])

  // Handle retry after error
  const handleRetry = useCallback(() => {
    setError(null)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: '#22c55e',
              secondary: '#fff',
            },
          },
          error: {
            duration: 5000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Error Message */}
          {error && (
            <ErrorMessage
              message={error}
              onRetry={handleRetry}
              onDismiss={() => setError(null)}
            />
          )}

          {/* Upload Section */}
          <UploadSection
            selectedImage={selectedImage}
            imagePreview={imagePreview}
            onImageSelect={handleImageSelect}
            onRemoveImage={handleRemoveImage}
            onPredict={handlePredict}
            isLoading={isLoading}
          />

          {/* Loading Spinner */}
          {isLoading && <LoadingSpinner />}

          {/* Results Section */}
          {prediction && !isLoading && (
            <ResultsSection prediction={prediction} imagePreview={imagePreview} />
          )}

          {/* Info Section */}
          <InfoSection />
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App

