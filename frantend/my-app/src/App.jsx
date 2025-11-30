import { Route, Routes } from "react-router-dom";
import GetUser from "./components/GetUser";
import Add from "./components/Add";
import Updategun from "./components/updategun";


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<GetUser />}></Route>
        <Route path="add" element={<Add/>}></Route>
        <Route path="/gun/:id"element={<Updategun/>}></Route>
      </Routes>
    </div>
  );
};

export default App;
