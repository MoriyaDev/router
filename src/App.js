
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Side from './components/side';
import Header from './components/header';
import News from './components/news';
import Sports from './components/Sports';
import Tech from './components/Tech';
import Economy from './components/Economy';
import Content from './components/content'
import About from './components/about'
import Contact from './components/contact'
function App() {
  return (
    <div className="layout">
      <Header />

      <div className="main-area" style={{ display: 'flex' }}>
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Content />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} /> 
            <Route path="/news" element={<News />} />
            <Route path="/sports" element={<Sports />} />
            <Route path="/tech" element={<Tech />} />
            <Route path="/economy" element={<Economy />} />
            <Route path="/" element={<News />} /> 
          </Routes>
        </div>

        {/* סרגל צדדי */}
        <Side />
      </div>
    </div>
  );
}

export default App;
