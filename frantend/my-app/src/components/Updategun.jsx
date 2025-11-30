import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
const Updategun = () => {
  const { id } = useParams();
  const [value, setValue] = useState({
      name: "",
    price: "",
    contity: "",
    discription: "",
  });
  const Navigator = useNavigate();
  useEffect(() => {
    if (id) {
      const fetchuser = async () => {
        try {
          const response = await axios.get(`http://localhost:8070/gun/${id}`

          );
        console.log("api data:", response.data)
          setValue(response.data);
          console.log(response.data);
        } catch (e) {
          console.error("error fetching user data",e);
        }
      };
      fetchuser();
    }
  }, [id]);
  const handlechange = (e) => {
    setValue({ ...value, [e.target.name]: e.target.value });
  };
  const handlesubmite = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:8070/gun/${id}`,
        value
      );
      alert("product update")
      console.log("response", response.data.product);
      Navigator("/");
    } catch (error) {
      console.error("error:", error);
    }
  };
  return (
    <form onSubmit={handlesubmite} className="card">

        <h2 className="my-text">update you form </h2>
      <input
        onChange={handlechange}
        type="text"
        name="name"
        value={value.name}
        placeholder="enter you name"
        className="inputBox"
      />
       <input
        onChange={handlechange}
        type="text"
        name="price"
        value={value.price}
        placeholder="enter you price"
        className="inputBox"
      />
       <input
        onChange={handlechange}
        type="text"
        name="contity"
        value={value.contity}
        placeholder="enter you contity"
        className="inputBox"
      />
       <input
        onChange={handlechange}
        type="text"
        name="discription"
        value={value.discription}
        placeholder="enter you discription"
        className="inputBox"
      /> 
      <button typo="submit" className="submitBtn">submite</button>
    </form>
  );
};

export default Updategun;
