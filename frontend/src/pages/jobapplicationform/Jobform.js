import React, { useState } from "react";
import { toast } from "react-toastify"
import Apis from "../../backendapis/Backendapis";
import axios from "axios"

export default function JobApplicationForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    resume: null,
    coverLetter: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      resume: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token"); 
      
      if (!token) {
        toast.error("Please login first to submit an application");
        return;
      }

      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      const response = await axios.post(Apis.jobapplicationform.url, data, {
        headers: { 
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}` 
        },
      });

      if (response.data.success === true) {
        toast.success(response.data.message);
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          position: "",
          experience: "",
          coverLetter: "",
          resume: null,
        });
      } else {
        toast.error(response.data.message)
      }

    } catch (error) {
      console.error(error);
      if (error.response && error.response.data && error.response.data.message === "No token provided") {
        toast.error("Please login to submit an application");
      } else {
        toast.error("Server Error");
      }
    }
  };

  return (
    <div className="mt-20 flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg space-y-5"
      >
        <h2 className="text-2xl font-bold text-gray-700 mb-4">
          Job Application Form
        </h2>

        {/* Full Name */}
        <div>
          <label className="block text-gray-600 mb-1">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
            placeholder="Enter your full name"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-gray-600 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
            placeholder="Enter your email"
            required
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block text-gray-600 mb-1">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
            placeholder="Enter your phone number"
            required
          />
        </div>

        {/* Position */}
        <div>
          <label className="block text-gray-600 mb-1">Position Applied For</label>
          <select
            name="position"
            value={formData.position}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
            required
          >
            <option value="">Select position</option>
            <option value="Frontend developer">Frontend Developer</option>
            <option value="Backend developer">Backend Developer</option>
            <option value="Fullstack developer">Full Stack Developer</option>
            <option value="UI/UX designer">UI/UX Designer</option>
          </select>
        </div>

        {/* Experience */}
        <div>
          <label className="block text-gray-600 mb-1">Years of Experience</label>
          <input
            type="number"
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
            placeholder="e.g. 2"
            min="0"
            required
          />
        </div>

        {/* Resume */}
        <div>
          <label className="block text-gray-600 mb-1">Upload Resume</label>
          <input
            type="file"
            name="resume"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
        </div>

        {/* Cover Letter */}
        <div>
          <label className="block text-gray-600 mb-1">Cover Letter</label>
          <textarea
            name="coverLetter"
            value={formData.coverLetter}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400"
            rows="4"
            placeholder="Write your cover letter here..."
          ></textarea>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white font-semibold py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
}