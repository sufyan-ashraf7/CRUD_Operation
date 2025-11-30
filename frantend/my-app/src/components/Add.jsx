import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Add = () => {
  
  const [ formdata, setFormData] = useState({});
  const Navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({ ...formdata, [e.target.name]: e.target.value });
  };
  const handlesubmit = async (e) => {



    e.preventDefault();
    try {
      await axios
        .post("http://localhost:8070/gun", formdata)
        .then((res) => setFormData("Response:", res.data.NewUser));
      Navigate("/");
    } catch (error) {
      console.error("Error:", error);
    }
     
  };

 

  return (
    <form onSubmit={handlesubmit} className="card">
      <h3 className="text-center font-bold ">guns</h3>
      <input
        onChange={handleChange}
        type="text"
        name="name"
        value={formdata.name}
        placeholder="enter you name"
        className="inputBox"
        
      />


      <input
        onChange={handleChange}
        type="text"
        name="price"
        value={formdata.price}
        placeholder="enter you price"
        className="inputBox"
      />
      

      <input
        onChange={handleChange}
        type="text"
        name="contity"
        value={formdata.contity}
        placeholder="enter you contity"
        className="inputBox"
      />
      

      <input
        onChange={handleChange}
        type="text"
        name="discription"
        value={formdata.discription}
        placeholder="enter you discription"
        className="inputBox"
      />
      

      <button typo="submit" className="submitBtn">create</button>
    </form>
  );
};

export default Add;
