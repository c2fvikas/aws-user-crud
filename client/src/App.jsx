import "./App.css";
import { Toaster } from "react-hot-toast";
import User from "./components/User.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// edit/add pages handled in modals inside User component
function App() {
  return (
    <>
    <Toaster />
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<User />} />
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
