import { useState } from 'react'
import { Play, Mail, MapPin, Calendar } from 'lucide-react'
import './App.css'

function App() {
  const [currentTrack, setCurrentTrack] = useState<string | null>(null)

  const tracks = [
    { title: "Streets Tell Stories", artist: "Cashflow Harlem", duration: "3:24", featured: true },
    { title: "Harlem Nights", artist: "Cashflow Harlem", duration: "4:12", featured: false },
    { title: "Poetry in Motion", artist: "Cashflow Harlem", duration: "2:56", featured: false },
    { title: "Cash Flow Dreams", artist: "Cashflow Harlem", duration: "3:45", featured: true }
  ]

  const playTrack = (title: string) => {
    setCurrentTrack(currentTrack === title ? null : title)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black bg-opacity-90 backdrop-blur-sm z-50 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-yellow-400">CH</div>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-white hover:text-yellow-400 transition-colors">Home</a>
              <a href="#about" className="text-white hover:text-yellow-400 transition-colors">About</a>
              <a href="#music" className="text-white hover:text-yellow-400 transition-colors">Music</a>
              <a href="#contact" className="text-white hover:text-yellow-400 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 text-center px-4">
          <div className="text-6xl md:text-8xl font-bold text-yellow-400 mb-4">CH</div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">CASHFLOW</h1>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">HARLEM</h2>
          <p className="text-xl md:text-2xl mb-2 text-gray-300">Rapper • Poet • Storyteller • Author</p>
          <p className="text-lg md:text-xl mb-8 text-gray-400">From the streets to the stage</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center space-x-2">
              <Play size={20} />
              <span>Listen Now</span>
            </button>
            <button className="border-2 border-yellow-400 text-yellow-400 px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition-colors">
              Shop Merch
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">About Cashflow</h2>
              <p className="text-lg text-gray-300 mb-6">
                Born and raised in the heart of Harlem, Cashflow Harlem represents the raw authenticity of street poetry combined with the lyrical mastery of modern hip-hop.
              </p>
              <p className="text-lg text-gray-300 mb-6">
                As a rapper, poet, storyteller, and author, Cashflow brings the untold stories of urban life to center stage, painting vivid pictures with words that resonate deep within the soul.
              </p>
              <p className="text-lg text-gray-300 mb-8">
                From intimate poetry sessions to high-energy rap performances, every verse carries the weight of experience and the hope of transformation.
              </p>
              
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">5+</div>
                  <div className="text-sm text-gray-400">Years Active</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">50+</div>
                  <div className="text-sm text-gray-400">Performances</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">4</div>
                  <div className="text-sm text-gray-400">Books Published</div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
                  <div className="text-8xl font-bold text-black">CH</div>
                </div>
                <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-black px-4 py-2 rounded-full">
                  <p className="text-sm text-gray-300">Cashflow Harlem</p>
                  <p className="text-xs text-gray-500">Artist • Poet • Author</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Music Section */}
      <section id="music" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Latest Tracks</h2>
            <p className="text-lg text-gray-400">Experience the raw energy and poetic flow that defines Cashflow Harlem's unique sound</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {tracks.map((track, index) => (
              <div key={index} className="bg-gray-900 rounded-lg p-6 hover:bg-gray-800 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button 
                      onClick={() => playTrack(track.title)}
                      className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center hover:bg-yellow-300 transition-colors"
                    >
                      <Play size={20} className="text-black ml-1" />
                    </button>
                    <div>
                      <h3 className="font-semibold text-lg">{track.title}</h3>
                      <p className="text-gray-400">{track.artist}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {track.featured && (
                      <div className="text-xs text-yellow-400 font-semibold mb-1">FEATURED</div>
                    )}
                    <div className="text-gray-400">{track.duration}</div>
                  </div>
                </div>
                {currentTrack === track.title && (
                  <div className="mt-4 bg-yellow-400 h-1 rounded-full animate-pulse"></div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button className="border-2 border-yellow-400 text-yellow-400 px-8 py-3 rounded-full font-semibold hover:bg-yellow-400 hover:text-black transition-colors">
              View Full Discography
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
            <p className="text-lg text-gray-400">Have questions, want to collaborate, or just want to say hi? We'd love to hear from you.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail size={24} className="text-black" />
              </div>
              <h3 className="font-semibold text-lg mb-2">General Inquiries</h3>
              <p className="text-gray-400">info@cashflowharlem.com</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar size={24} className="text-black" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Booking & Events</h3>
              <p className="text-gray-400">booking@cashflowharlem.com</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={24} className="text-black" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Location</h3>
              <p className="text-gray-400">New York, NY</p>
            </div>
          </div>
          
          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-4">Follow the Journey</h3>
            <div className="text-6xl font-bold text-yellow-400 mb-4">CH</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400 mb-2">© 2025 Cashflow Harlem. All rights reserved.</p>
            <p className="text-gray-500">Follow @cashflowharlem on all platforms</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
