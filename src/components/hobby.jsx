import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function HobbyForm() {
  const [formData, setFormData] = useState({
    hobbies: "",
    sports: "",
    creativeActivities: "",
    achievements: "",
    volunteering: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  
  const navigate=useNavigate();

  const handleSubmit = () => {
    console.log("Hobby Data:", formData);
    alert("Form Submitted Successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50 p-6">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-4xl p-8 border-t-8 border-yellow-400">

        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-8">
          Hobbies & Interests
        </h2>

        <form className="space-y-6">

          {/* Row 1 */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              General Hobbies
            </label>
            <input
              type="text"
              name="hobbies"
              value={formData.hobbies}
              onChange={handleChange}
              placeholder="e.g. Reading, Travelling, Music"
              className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
            />
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-semibold mb-1">
                Sports Activities
              </label>
              <input
                type="text"
                name="sports"
                value={formData.sports}
                onChange={handleChange}
                placeholder="e.g. Cricket, Football"
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">
                Creative Activities
              </label>
              <input
                type="text"
                name="creativeActivities"
                value={formData.creativeActivities}
                onChange={handleChange}
                placeholder="e.g. Painting, Writing"
                className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
              />
            </div>

          </div>

          {/* Row 3 */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              Achievements (If Any)
            </label>
            <textarea
              name="achievements"
              value={formData.achievements}
              onChange={handleChange}
              rows="3"
              className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
            ></textarea>
          </div>

          {/* Row 4 */}
          <div>
            <label className="block text-sm font-semibold mb-1">
              Volunteering / Social Activities
            </label>
            <textarea
              name="volunteering"
              value={formData.volunteering}
              onChange={handleChange}
              rows="3"
              className="w-full p-2 text-sm border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={()=>navigate("/experience")}
              type="button"
              className="bg-gray-400 text-white px-5 py-2 rounded-lg hover:bg-gray-500 transition"
            >
              Prev
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700 transition shadow-md"
            >
              Submit
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default HobbyForm;