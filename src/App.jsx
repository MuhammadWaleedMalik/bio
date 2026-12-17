import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './views/Home';
import About from './views/About';
import Login from './views/Login';
import Signup from './views/Signup';
import Pricing from './views/Pricing';
import Contact from './views/Contact';
import Privacy from './views/Privacy';
import Cookies from './views/Cookies';
import './utils/colors.css';
import './i18n';
import ProtectedRouteWrapper from './components/ProtectedRoutesWrapper';
import TermsAndConditions from './views/Terms';

import Article from './views/Functionalities/Article';



function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route path="/pricing" element={<Pricing />} />

             
              <Route path="/article" element={<ProtectedRouteWrapper Component={Article} />} />
           
         
             




            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;