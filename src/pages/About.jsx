import { FaFilm, FaHeart, FaSearch, FaStar } from 'react-icons/fa';

export default function About() {
  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #141414 0%, #1a1a1a 100%)',
        minHeight: '100vh',
        color: 'white',
        padding: '3rem 0',
      }}
    >
      <div className="container">
        <div className="text-center mb-5">
          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              background: 'linear-gradient(45deg, #d70913, #ff4d4d)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline-block',
              marginBottom: '1.5rem',
            }}
          >
            About MovieApp
          </h1>
          <p style={{ maxWidth: '800px', margin: '0 auto', color: 'white' }}>
            Your ultimate destination for discovering and exploring the world of cinema
          </p>
        </div>

        <div className="row g-5">
          <div className="col-lg-6">
            <div className="card bg-dark border-secondary h-100">
              <div className="card-body p-4">
                <h2 className="h4 mb-4" style={{ color: '#d70913' }}>
                  Our Mission
                </h2>
                <p style={{ color: 'white', lineHeight: '1.7' }}>
                  At MovieApp, we're passionate about bringing the magic of movies to your fingertips.
                  Our platform is designed to help you discover, explore, and enjoy films from all genres and eras.
                </p>
                <p style={{ color: 'white' }}>
                  Whether you're a casual moviegoer or a dedicated cinephile, we've got something special for you.
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card bg-dark border-secondary h-100">
              <div className="card-body p-4">
                <h2 className="h4 mb-4" style={{ color: '#d70913' }}>
                  Features
                </h2>

                <div className="d-flex align-items-start mb-3">
                  <div className="me-3" style={{ color: '#d70913' }}>
                    <FaSearch size={24} />
                  </div>
                  <div>
                    <h3 className="h5 mb-1" style={{ color: 'white' }}>
                      Discover Movies
                    </h3>
                    <p className="mb-0" style={{ color: 'white' }}>
                      Browse through our extensive collection of films
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start mb-3">
                  <div className="me-3" style={{ color: '#d70913' }}>
                    <FaHeart size={24} />
                  </div>
                  <div>
                    <h3 className="h5 mb-1" style={{ color: 'white' }}>
                      Save Favorites
                    </h3>
                    <p className="mb-0" style={{ color: 'white' }}>
                      Keep track of movies you love
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start">
                  <div className="me-3" style={{ color: '#d70913' }}>
                    <FaStar size={24} />
                  </div>
                  <div>
                    <h3 className="h5 mb-1" style={{ color: 'white' }}>
                      Detailed Information
                    </h3>
                    <p className="mb-0" style={{ color: 'white' }}>
                      Get all the details about your favorite films
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-5 pt-4 border-top border-secondary">
          <p className="mb-2" style={{ color: 'white' }}>
            © {new Date().getFullYear()} MovieApp. All rights reserved.
          </p>
          <p className="mb-0" style={{ color: 'white' }}>
            <a href="#privacy" className="text-decoration-none me-3" style={{ color: '#d70913' }}>
              Privacy Policy
            </a>
            <a href="#terms" className="text-decoration-none" style={{ color: '#d70913' }}>
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
