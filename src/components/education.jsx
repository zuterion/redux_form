import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function EducationForm() {
  const [formData, setFormData] = useState({
    highestQualification: "",
    boardUniversity: "",
    schoolCollegeName: "",
    yearOfPassing: "",
    percentage: "",
    stream: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const navigate=useNavigate();

  const handleSave = () => {
    console.log("Education Data:", formData);
    alert("Education Details Saved!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50 p-6">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-4xl p-8 border-t-8 border-yellow-400">

        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-8">
          Education Details
        </h2>

        <form className="space-y-6">

          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-semibold mb-1">
                Highest Qualification
              </label>
              <select
                name="highestQualification"
                value={formData.highestQualification}
                onChange={handleChange}
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              >
                <option value="">Select</option>
                <option value="10th">10th</option>
                <option value="12th">12th</option>
                <option value="Diploma">Diploma</option>
                <option value="Graduation">Graduation</option>
                <option value="Post Graduation">Post Graduation</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Board / University
              </label>
              <input
                type="text"
                name="boardUniversity"
                value={formData.boardUniversity}
                onChange={handleChange}
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-semibold mb-1">
                School / College Name
              </label>
              <input
                type="text"
                name="schoolCollegeName"
                value={formData.schoolCollegeName}
                onChange={handleChange}
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Stream
              </label>
              <input
                type="text"
                name="stream"
                value={formData.stream}
                onChange={handleChange}
                placeholder="Science / Commerce / Arts"
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-semibold mb-1">
                Year of Passing
              </label>
              <input
                type="number"
                name="yearOfPassing"
                value={formData.yearOfPassing}
                onChange={handleChange}
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Percentage / CGPA
              </label>
              <input
                type="text"
                name="percentage"
                value={formData.percentage}
                onChange={handleChange}
                placeholder="e.g. 85% or 8.5 CGPA"
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={()=>navigate("/address")}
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
              onClick={()=>navigate("/experience")}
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

export default EducationForm;