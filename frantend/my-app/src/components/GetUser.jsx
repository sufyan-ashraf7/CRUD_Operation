import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import axios from "axios";
const GetUser = () => {
  const [user, setUser] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:8070/gun")
      .then((res) => setUser(res.data.product));
  }, []);

  const handleDelete = async (userId) => {

      const ask = window.confirm("Are you sure you want to delete this?");

  if (!ask) {
    return; 
  }
    try {
      await axios.delete(`http://localhost:8070/delete/${userId}`);
      setUser(user.filter((user) => user._id !== userId));
    

    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  return (
    <>
      <Link to="/add">
        <button className="bg-green-400 text-white px-4 py-2 rounded mb-9">click to add data</button>
      </Link>
      
      <div className="grid md:grid-cols-3 gap-4 mt-4">
        {user.map((items) => (
          <div key={items._id} className="bg-gray-200 shadow p-9 rounded border">
            
            <h1 className="text-lg font-bold"><span className="font-semibold">NAME:  </span>{items.name}</h1>
            <h4 className="text-gray-700"><span className="font-semibold">PRICE:  </span>{items.price}</h4>
            <h4 className="text-gray-700"><span className="font-semibold">CONTITY:  </span>{items.contity}</h4>
            <h2 className="text-gray-700"><span className="font-semibold">DISCRIPTION:  </span>{items.discription}</h2>
            <div className="py-5 px-3 flex space-x-9 ">
              <Link to={`/gun/${items._id}`}>
 
 
                <button className="bg-white-900 text-red-500" >edit</button>
                 </Link>
                 <Link onClick={()=>handleDelete(items._id)}>
                 <button className="bg-white-900 text-green-500">delete</button>
                 </Link>
                </div>
          </div>
          
        ))}
        
      </div>
    </>
  );
};

export default GetUser;
