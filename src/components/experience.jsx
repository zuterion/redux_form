import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ExperienceForm() {
  const [formData, setFormData] = useState({
    companyName: "",
    jobTitle: "",
    employmentType: "",
    startDate: "",
    endDate: "",
    currentlyWorking: false,
    skills: "",
    responsibilities: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const navigate=useNavigate();
  

  const handleSave = () => {
    console.log("Experience Data:", formData);
    alert("Experience Details Saved!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50 p-6">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-4xl p-8 border-t-8 border-yellow-400">

        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-8">
          Work Experience
        </h2>

        <form className="space-y-6">

          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-semibold mb-1">
                Company Name
              </label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Job Title
              </label>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-semibold mb-1">
                Employment Type
              </label>
              <select
                name="employmentType"
                value={formData.employmentType}
                onChange={handleChange}
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              >
                <option value="">Select</option>
                <option value="Full Time">Full Time</option>
                <option value="Part Time">Part Time</option>
                <option value="Internship">Internship</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-semibold mb-1">
                End Date
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                disabled={formData.currentlyWorking}
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

            <div className="flex items-center mt-6">
              <input
                type="checkbox"
                name="currentlyWorking"
                checked={formData.currentlyWorking}
                onChange={handleChange}
                className="mr-2 accent-yellow-500"
              />
              <label className="text-sm font-semibold">
                Currently Working Here
              </label>
            </div>

          </div>

          {/* Row 4 - Skills */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              Key Skills
            </label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. React, Node.js, Python"
              className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          {/* Row 5 - Responsibilities */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              Responsibilities
            </label>
            <textarea
              name="responsibilities"
              value={formData.responsibilities}
              onChange={handleChange}
              rows="3"
              className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={()=>navigate("/education")}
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
              onClick={()=>navigate("/hobby")}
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

export default ExperienceForm;