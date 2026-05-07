import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path='/' element={<Dashboard />} />
         </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;