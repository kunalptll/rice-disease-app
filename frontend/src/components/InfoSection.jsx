import { motion } from 'framer-motion'

const diseaseInfo = [
  {
    name: 'Bacterial Leaf Blight',
    scientific: 'Xanthomonas oryzae pv. oryzae',
    symptoms: 'Yellow to white lesions starting from leaf tips or margins, progressing downward',
    treatment: 'Use resistant varieties, apply copper-based bactericides, improve field drainage',
    prevention: 'Use certified disease-free seeds, crop rotation, avoid working in wet fields',
    color: 'red'
  },
  {
    name: 'Brown Spot',
    scientific: 'Bipolaris oryzae',
    symptoms: 'Brown oval or cylindrical spots with gray centers on leaves',
    treatment: 'Apply fungicides (azoxystrobin, trifloxystrobin), improve nutrient management',
    prevention: 'Use healthy seeds, balanced fertilization, proper water management',
    color: 'orange'
  },
  {
    name: 'Leaf Blast',
    scientific: 'Magnaporthe oryzae',
    symptoms: 'Diamond-shaped lesions with gray centers and brown borders on leaves',
    treatment: 'Apply triazole or strobilurin fungicides, silicon-based fertilizers',
    prevention: 'Use resistant varieties, avoid excessive nitrogen, maintain proper plant spacing',
    color: 'purple'
  },
  {
    name: 'Leaf Scald',
    scientific: 'Microdochium oryzae',
    symptoms: 'Oblong lesions with light brown or tan centers and dark brown margins on leaf tips',
    treatment: 'Apply fungicides (propiconazole, azoxystrobin), remove infected plant debris',
    prevention: 'Use resistant varieties, avoid excessive nitrogen fertilization, ensure proper spacing',
    color: 'amber'
  },
  {
    name: 'Sheath Blight',
    scientific: 'Rhizoctonia solani',
    symptoms: 'Oval or irregular greenish-gray lesions on leaf sheaths near the waterline',
    treatment: 'Apply fungicides (validamycin, hexaconazole), reduce plant density',
    prevention: 'Avoid excessive nitrogen, maintain proper water management, use clean seeds',
    color: 'teal'
  },
  {
    name: 'Healthy Rice Leaf',
    scientific: 'Normal',
    symptoms: 'Green, healthy leaves with no spots or lesions',
    treatment: 'Continue regular maintenance, balanced fertilization, proper irrigation',
    prevention: 'Follow good agricultural practices, regular monitoring, integrated pest management',
    color: 'green'
  }
]

const InfoSection = () => {
  return (
    <motion.div
      id="info"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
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
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        Disease Information
      </h2>

      <p className="text-gray-600 mb-8">
        Rice is one of the most important staple crops globally. Understanding these common
        diseases helps in early detection and proper management. Click on each disease to learn more.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {diseaseInfo.map((disease, index) => (
          <motion.div
            key={disease.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
            className="border-2 border-gray-100 rounded-xl p-5 hover:border-primary-300 transition-colors"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className={`
                w-3 h-3 rounded-full mt-1.5 flex-shrink-0
                ${disease.color === 'red' ? 'bg-red-500' : ''}
                ${disease.color === 'orange' ? 'bg-orange-500' : ''}
                ${disease.color === 'purple' ? 'bg-purple-500' : ''}
                ${disease.color === 'amber' ? 'bg-amber-500' : ''}
                ${disease.color === 'teal' ? 'bg-teal-500' : ''}
                ${disease.color === 'green' ? 'bg-green-500' : ''}
              `} />
              <div>
                <h3 className="font-bold text-lg text-gray-800">{disease.name}</h3>
                <p className="text-sm text-gray-500 italic">{disease.scientific}</p>
              </div>
            </div>

            <div className="space-y-3 mt-4">
              <div>
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Symptoms
                </h4>
                <p className="text-sm text-gray-600 mt-1">{disease.symptoms}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Treatment
                </h4>
                <p className="text-sm text-gray-600 mt-1">{disease.treatment}</p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Prevention
                </h4>
                <p className="text-sm text-gray-600 mt-1">{disease.prevention}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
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
          <div>
            <p className="text-sm font-semibold text-amber-800">Disclaimer</p>
            <p className="text-sm text-amber-700 mt-1">
              This AI-based detection system is for educational and screening purposes only.
              Always consult with agricultural experts for confirmation and proper treatment recommendations.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default InfoSection

