import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts'

// Color mapping for diseases
const getDiseaseColor = (diseaseName) => {
  const colors = {
    'Bacterial Leaf Blight': '#ef4444',
    'Brown Spot': '#f97316',
    'Healthy Rice Leaf': '#22c55e',
    'Leaf Blast': '#a855f7',
    'Leaf Scald': '#f59e0b', // amber
    'Sheath Blight': '#14b8a6', // teal
    'Uncertain': '#6b7280',
    'Uncertain / Not a Rice Leaf': '#6b7280'
  }
  return colors[diseaseName] || '#6b7280'
}

// Get disease badge class
const getDiseaseBadgeClass = (diseaseName) => {
  const classes = {
    'Bacterial Leaf Blight': 'disease-bacterial',
    'Brown Spot': 'disease-brown',
    'Healthy Rice Leaf': 'disease-healthy',
    'Leaf Blast': 'disease-blast',
    'Leaf Scald': 'disease-scald',
    'Sheath Blight': 'disease-sheath',
  }
  return classes[diseaseName] || 'bg-gray-100 text-gray-800'
}

// Disease information data
const diseaseInfo = {
  'Bacterial Leaf Blight': {
    description: "Bacterial Leaf Blight is caused by Xanthomonas oryzae pv. oryzae. It causes wilting of seedlings and yellowing and drying of leaves, starting from the tip and margins. It is one of the most destructive diseases of rice.",
    treatment: [
      "Use balanced fertilization, avoiding excess nitrogen.",
      "Ensure proper field drainage to reduce humidity.",
      "Apply copper-based fungicides or antibiotics like streptomycin/agrimycin.",
      "Use resistant rice varieties if available in your region.",
      "Remove weed hosts and plow under rice stubble/straw."
    ]
  },
  'Brown Spot': {
    description: "Brown Spot is caused by the fungus Cochliobolus miyabeanus. It appears as round to oval brown spots on leaves with a grey center and yellow halo. It is often associated with nutrient-deficient soils, particularly Silicon, Potassium, and Manganese deficiency.",
    treatment: [
      "Improve soil fertility with proper fertilization (Potassium and Silicon).",
      "Treat seeds with fungicides like carbendazim or mancozeb before sowing.",
      "Apply fungicides like Iprodione, Propiconazole, or Azoxystrobin.",
      "Practice crop rotation and proper water management."
    ]
  },
  'Leaf Blast': {
    description: "Leaf Blast is caused by the fungus Pyricularia oryzae (Magnaporthe oryzae). It forms spindle-shaped lesions with white or gray centers and reddish-brown borders. It can affect all parts of the plant and is favored by high humidity and high nitrogen levels.",
    treatment: [
      "Avoid excessive nitrogen fertilizer application.",
      "Maintain a flooded field (water acts as a barrier to spore dispersal).",
      "Apply systemic fungicides like Tricyclazole, Isoprothiolane, or Kasugamycin.",
      "Plant resistant varieties and adjust planting time to avoid peak disease season.",
      "Destroy infected crop residue."
    ]
  },
  'Leaf Scald': {
    description: "Leaf Scald is caused by the fungus Microdochium oryzae. It typically occurs on mature leaves, forming oblong lesions with light brown or tan centers and distinct dark brown margins, often starting from leaf tips or edges and progressing inward in a zonate (target-like) pattern.",
    treatment: [
      "Use resistant varieties to prevent outbreaks.",
      "Avoid excessive nitrogen fertilization, which increases susceptibility.",
      "Ensure proper plant spacing to improve air circulation and reduce canopy humidity.",
      "Apply appropriate fungicides (e.g., propiconazole, azoxystrobin) at early disease stages.",
      "Remove and destroy infected plant debris after harvest."
    ]
  },
  'Sheath Blight': {
    description: "Sheath Blight is caused by the fungus Rhizoctonia solani. It appears as oval or irregular greenish-gray spots with dark-brown margins on leaf sheaths just above the waterline. As the disease progresses, it can spread upward to the leaves, reducing grain yield and quality.",
    treatment: [
      "Reduce plant density to lower the micro-climate humidity within the crop canopy.",
      "Avoid excessive nitrogen fertilizer application.",
      "Select and plant resistant or tolerant rice varieties.",
      "Apply effective fungicides (e.g., validamycin, hexaconazole) when symptoms are first observed.",
      "Maintain proper water management and remove weeds that act as alternate hosts."
    ]
  },
  'Healthy Rice Leaf': {
    description: "The rice plant appears healthy with no visible signs of major diseases. The leaves are green and free from lesions or discoloration.",
    treatment: [
      "Continue standard crop management practices.",
      "Monitor fields regularly for any early signs of pests or diseases.",
      "Maintain proper water levels and balanced fertilization.",
      "Keep the field clean from weeds."
    ]
  },
  'Uncertain': {
    description: "The model is uncertain about the diagnosis. The image might be blurry, too dark, or not contain a rice leaf.",
    treatment: [
      "Please upload a clearer image.",
      "Ensure the leaf is in focus and well-lit.",
      "Try to capture the affected area clearly."
    ]
  },
  'Uncertain / Not a Rice Leaf': {
    description: "The uploaded image does not appear to be a clear rice leaf. The model has low confidence in its prediction.",
    treatment: [
      "Please upload a valid image of a rice leaf.",
      "Ensure the image is not of another plant (e.g., banana, corn).",
      "Make sure the image is clear and well-lit."
    ]
  }
}

const ResultsSection = ({ prediction, imagePreview }) => {
  const { disease_name, confidence, all_probabilities } = prediction

  // Sort probabilities for display
  const sortedProbabilities = [...all_probabilities].sort(
    (a, b) => b.probability - a.probability
  )

  // Check if prediction is uncertain
  const isUncertain = disease_name.includes('Uncertain')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card mb-8"
    >
      {/* Header */}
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
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
        Prediction Results
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image Preview */}
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Uploaded Image
          </h3>
          <div className="rounded-xl overflow-hidden border-2 border-gray-200">
            <img
              src={imagePreview}
              alt="Analyzed leaf"
              className="w-full h-64 object-contain bg-gray-50"
            />
          </div>
        </div>

        {/* Prediction Details */}
        <div>
          {/* Main Prediction */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Detected Disease
            </h3>
            <div className={`
              inline-flex items-center px-4 py-2 rounded-xl text-lg font-bold
              ${isUncertain
                ? 'bg-gray-100 text-gray-700'
                : 'bg-primary-100 text-primary-800'}
            `}>
              {isUncertain ? (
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
                  className="mr-2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              ) : (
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
                  className="mr-2"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              )}
              {disease_name}
            </div>
          </div>

          {/* Confidence Score */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
              Confidence Score
            </h3>
            <div className="flex items-end gap-3">
              <span className="text-4xl font-bold" style={{ color: getDiseaseColor(disease_name) }}>
                {(confidence * 100).toFixed(1)}%
              </span>
              <span className="text-sm text-gray-500 mb-1">
                {confidence >= 0.8 ? 'High confidence' : confidence >= 0.6 ? 'Medium confidence' : 'Low confidence'}
              </span>
            </div>

            {/* Confidence Bar */}
            <div className="mt-3 h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${confidence * 100}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-full rounded-full"
                style={{
                  backgroundColor: getDiseaseColor(disease_name)
                }}
              />
            </div>
          </div>

          {/* Recommendation for uncertain */}
          {isUncertain && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 flex-shrink-0"
                >
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <p className="text-sm text-amber-800">
                  Please upload a clearer image of the rice leaf for better analysis.
                  Ensure good lighting and focus on the affected area.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Disease Information and Treatment */}
      <div className="mt-8 pt-8 border-t border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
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
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          Disease Information & Treatment
        </h3>

        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6">
          <div className="mb-4">
            <h4 className="font-bold text-blue-900 mb-2">Description</h4>
            <p className="text-blue-800 leading-relaxed">
              {diseaseInfo[disease_name]?.description || diseaseInfo['Uncertain'].description}
            </p>
          </div>

          <div>
            <h4 className="font-bold text-blue-900 mb-2">Recommended Treatment</h4>
            <ul className="list-disc list-inside space-y-1 text-blue-800">
              {(diseaseInfo[disease_name]?.treatment || diseaseInfo['Uncertain'].treatment).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Probability Chart */}
      <div className="mt-8 pt-8 border-t border-gray-100">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
          All Class Probabilities
        </h3>

        {/* Bar Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={sortedProbabilities}
              layout="vertical"
              margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
              <XAxis
                type="number"
                domain={[0, 1]}
                tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
                stroke="#6b7280"
              />
              <YAxis
                type="category"
                dataKey="class"
                width={150}
                stroke="#6b7280"
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                formatter={(value) => [`${(value * 100).toFixed(2)}%`, 'Probability']}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
              />
              <Bar dataKey="probability" radius={[0, 4, 4, 0]}>
                {sortedProbabilities.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.class === disease_name ? getDiseaseColor(disease_name) : '#9ca3af'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Probability Bars (Alternative Display) */}
        <div className="mt-6 space-y-3">
          {sortedProbabilities.map((item, index) => (
            <motion.div
              key={item.class}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4"
            >
              <div className="w-40 text-sm font-medium text-gray-700 truncate">
                {item.class}
              </div>
              <div className="flex-grow h-6 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.probability * 100}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="h-full probability-bar"
                  style={{
                    backgroundColor: item.class === disease_name
                      ? getDiseaseColor(disease_name)
                      : '#9ca3af'
                  }}
                />
              </div>
              <div className="w-16 text-right text-sm font-semibold text-gray-700">
                {(item.probability * 100).toFixed(1)}%
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default ResultsSection

