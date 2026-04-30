import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ContractUploader from './components/ContractUploader';
import HowItWorks from './components/HowItWorks';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ContractUploader />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
      </Routes>
    </Router>
  );
}

export default App;