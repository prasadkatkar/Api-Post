import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Product } from "./assets/Component/Product";
import { SinglePostPage } from "./assets/Component/Post";
import { PostSubmit } from "./assets/Component/PostSubmit";

function App() {
  return (
    <div className="flex">
      <div>
        <Routes>
          <Route path="/" element={<PostSubmit />} />
        </Routes>
      </div>
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/posts/:id" element={<SinglePostPage />} />
      </Routes>
    </div>
  );
}

export default App;
