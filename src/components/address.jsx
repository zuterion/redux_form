import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddressForm() {
  const [formData, setFormData] = useState({
    // Present Address
    presentStreet: "",
    presentCity: "",
    presentState: "",
    presentPincode: "",

    // Permanent Address
    permanentStreet: "",
    permanentCity: "",
    permanentState: "",
    permanentPincode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const navigate=useNavigate();

  const handleSave = () => {
    console.log("Address Data:", formData);
    alert("Address Saved Successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50 p-6">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-4xl p-8 border-t-8 border-yellow-400">

        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-8">
          Address Details
        </h2>

        <form className="space-y-8">

          {/* ---------------- Present Address ---------------- */}
          <div>
            <h3 className="text-xl font-semibold text-yellow-500 mb-4">
              Present Address
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  name="presentStreet"
                  value={formData.presentStreet}
                  onChange={handleChange}
                  className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="presentCity"
                  value={formData.presentCity}
                  onChange={handleChange}
                  className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  State
                </label>
                <input
                  type="text"
                  name="presentState"
                  value={formData.presentState}
                  onChange={handleChange}
                  className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Pincode
                </label>
                <input
                  type="number"
                  name="presentPincode"
                  value={formData.presentPincode}
                  onChange={handleChange}
                  className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

            </div>
          </div>

          {/* ---------------- Permanent Address ---------------- */}
          <div>
            <h3 className="text-xl font-semibold text-yellow-500 mb-4">
              Permanent Address
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  name="permanentStreet"
                  value={formData.permanentStreet}
                  onChange={handleChange}
                  className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="permanentCity"
                  value={formData.permanentCity}
                  onChange={handleChange}
                  className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  State
                </label>
                <input
                  type="text"
                  name="permanentState"
                  value={formData.permanentState}
                  onChange={handleChange}
                  className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">
                  Pincode
                </label>
                <input
                  type="number"
                  name="permanentPincode"
                  value={formData.permanentPincode}
                  onChange={handleChange}
                  className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
                />
              </div>

            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={()=>navigate("/")}
              type="button"
              className="bg-gray-400 text-white px-5 py-2 rounded-lg hover:bg-gray-500 transition"
            >
              Prev
            </button>

            <button
              type="button"
              onClick={handleSave}
              className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition shadow-md"
            >
              Save
            </button>

            <button
              onClick={()=>navigate("/education")}
              type="button"
              className="bg-yellow-600 text-white px-5 py-2 rounded-lg hover:bg-yellow-700 transition"
            >
              Next
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default AddressForm;