import { Route, Router, Routes } from "react-router-dom";
import Contact from "./Contact";
import Home from "./Home";
import Layout from "./Layout";

function App() {
  return (
    <div className="white">
    <Layout>
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
    </Layout>
    </div>
  );
}

export default App;
