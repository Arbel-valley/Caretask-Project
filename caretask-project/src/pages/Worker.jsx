import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Worker = () => {
  const { speciality } = useParams();
  const [filterWork, setFilterWork] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();

  const { workers } = useContext(AppContext);

  const applyFilter = () => {
    if (Array.isArray(workers)) {
      if (speciality) {
        setFilterWork(workers.filter((item) => item.speciality === speciality));
      } else {
        setFilterWork(workers);
      }
    }
  };

  useEffect(() => {
    console.log("Context workers in Worker.jsx:", workers);
    applyFilter();
  }, [workers, speciality]);

  return (
    <div>
      <p className="text-gray-600">Browse through the workers specialist.</p>
      <div className="flex flex-cols sm:flex-row items-start gap-5 mt-5">
        <button
          className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${
            showFilter ? "bg-primary text-white" : ""
          }`}
          onClick={() => setShowFilter((prev) => !prev)}
        >
          Filters
        </button>

        {/* Sidebar filter */}
        <div
          className={`flex-col gap-4 text-sm text-gray-600 ${
            showFilter ? "flex" : "hidden sm:flex"
          }`}
        >
          {[
            "Cleaning Service",
            "Hairstylist",
            "Plumber",
            "Programming Private Tutor",
            "Makeup Artist",
            "Handyman",
          ].map((item, index) => (
            <p
              key={index}
              onClick={() =>
                speciality === item
                  ? navigate("/worker")
                  : navigate(`/worker/${item}`)
              }
              className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${
                speciality === item ? "bg-indigo-100 text-black" : ""
              }`}
            >
              {item}
            </p>
          ))}
        </div>

        {/* Worker Cards */}
        <div className="w-full grid grid-cols-auto gap-4 gap-y-6">
          {Array.isArray(filterWork) && filterWork.length > 0 ? (
            filterWork.map((item, index) => (
              <div
                key={index}
                onClick={() => navigate(`/appointment/${item._id}`)}
                className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
              >
                <img className="bg-blue-50" src={item.image} alt={item.name} />
                <div className="p-4">
                  <div className="flex items-center gap-2 text-sm text-center text-green-500">
                    <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                    <p>Available</p>
                  </div>
                  <p className="text-gray-900 text-lg font-medium">{item.name}</p>
                  <p className="text-gray-900 text-sm">{item.speciality}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400">No workers found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Worker;
