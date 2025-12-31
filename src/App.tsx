import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Home, 
  ArrowLeft, 
  Search, 
  Rocket, 
  Ghost, 
  Zap,
  RefreshCw,
  MapPin,
  Compass
} from 'lucide-react'

function App() {
  const [currentPage, setCurrentPage] = useState(0)

  const pages = [
    {
      id: 'space',
      title: 'Lost in Space',
      subtitle: '404 - Page Not Found',
      description: 'Looks like you\'ve drifted into uncharted territory.',
      theme: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900',
      icon: Rocket
    },
    {
      id: 'ghost',
      title: 'Boo! Nothing Here',
      subtitle: '404 - Vanished',
      description: 'This page has disappeared like a ghost in the night.',
      theme: 'bg-gradient-to-br from-gray-900 via-gray-800 to-black',
      icon: Ghost
    },
    {
      id: 'electric',
      title: 'Circuit Broken',
      subtitle: '404 - Connection Lost',
      description: 'The digital pathway to this page has been disconnected.',
      theme: 'bg-gradient-to-br from-cyan-900 via-blue-900 to-indigo-900',
      icon: Zap
    }
  ]

  const FloatingElements = ({ pageId }: { pageId: string }) => {
    if (pageId === 'space') {
      return (
        <>
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
          <motion.div
            className="absolute top-20 right-20 w-16 h-16 border-2 border-purple-400 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-32 left-16 w-8 h-8 bg-pink-400 rounded-full opacity-60"
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </>
      )
    }

    if (pageId === 'ghost') {
      return (
        <>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gray-400 rounded-full opacity-30"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
              }}
              animate={{
                y: [-20, 20, -20],
                opacity: [0.1, 0.5, 0.1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </>
      )
    }

    if (pageId === 'electric') {
      return (
        <>
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-px h-8 bg-cyan-400"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                transform: `rotate(${Math.random() * 360}deg)`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scaleY: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 0.5 + Math.random() * 0.5,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </>
      )
    }

    return null
  }

  const currentPageData = pages[currentPage]

  return (
    <div className={`min-h-screen ${currentPageData.theme} relative overflow-hidden`}>
      <FloatingElements pageId={currentPageData.id} />
      
      <div className="absolute top-6 left-6 z-20">
        <div className="flex space-x-2">
          {pages.map((_, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setCurrentPage(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentPage ? 'bg-white' : 'bg-white/30'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center min-h-screen p-8"
        >
          <div className="text-center text-white max-w-2xl">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-8"
            >
              <currentPageData.icon size={120} className="mx-auto mb-6 opacity-80" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-6xl md:text-8xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
            >
              404
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl font-semibold mb-4"
            >
              {currentPageData.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg md:text-xl opacity-80 mb-12"
            >
              {currentPageData.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center px-8 py-4 bg-white text-gray-900 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all"
              >
                <Home className="mr-2" size={20} />
                Go Home
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center px-8 py-4 border-2 border-white text-white rounded-full font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all"
              >
                <ArrowLeft className="mr-2" size={20} />
                Go Back
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center justify-center px-8 py-4 border-2 border-white/50 text-white rounded-full font-semibold text-lg hover:border-white hover:bg-white/10 transition-all"
              >
                <Search className="mr-2" size={20} />
                Search
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-16 flex justify-center space-x-8"
            >
              <motion.button
                whileHover={{ y: -5 }}
                onClick={() => setCurrentPage((prev) => (prev + 1) % pages.length)}
                className="flex flex-col items-center text-white/60 hover:text-white transition-colors"
              >
                <RefreshCw size={24} className="mb-2" />
                <span className="text-sm">Try Another</span>
              </motion.button>

              <motion.button
                whileHover={{ y: -5 }}
                className="flex flex-col items-center text-white/60 hover:text-white transition-colors"
              >
                <MapPin size={24} className="mb-2" />
                <span className="text-sm">Site Map</span>
              </motion.button>

              <motion.button
                whileHover={{ y: -5 }}
                className="flex flex-col items-center text-white/60 hover:text-white transition-colors"
              >
                <Compass size={24} className="mb-2" />
                <span className="text-sm">Explore</span>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      <motion.div
        className="absolute bottom-6 right-6 text-white/40 text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        {currentPage + 1} / {pages.length}
      </motion.div>
    </div>
  )
}

export default App