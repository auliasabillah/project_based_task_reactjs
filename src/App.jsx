import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Aulia from "./Aulia";
import Zefanya from "./Zefanya";
import Egalia from "./Egalia";

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/aulia" element={<Aulia />} />
      <Route path="/zefanya" element={<Zefanya />} />
      <Route path="/egalia" element={<Egalia />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;