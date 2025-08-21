import React, { useEffect, useState } from "react";
import axios from "axios";
import Apis from "../../backendapis/Backendapis";
import { toast } from "react-toastify";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_BASE_URL = "http://localhost:4000";

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(Apis.getUserApplicationsById.url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.data.success) {
          setApplications(response.data.data);
        } else {
          toast.error(response.data.message);
        }
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch applications");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getResumeUrl = (resumePath) => {
    if (!resumePath) return null;
    
    if (resumePath.startsWith('http')) {
      return resumePath;
    }
    
    return `${API_BASE_URL}/${resumePath}`;
  };

  return (
    <div className="mt-20 p-6 flex justify-center">
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">
          My Job Applications
        </h2>

        {loading ? (
          <p className="text-gray-500">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="text-gray-500">You haven't applied for any jobs yet.</p>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div
                key={app._id}
                className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold text-gray-800">
                  {app.position}
                </h3>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Full Name:</span> {app.fullName}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Email:</span> {app.email}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Phone:</span> {app.phone}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Experience:</span>{" "}
                  {app.experience} years
                </p>
                <p className="text-sm text-gray-600 mt-2">
                  <span className="font-medium">Cover Letter:</span> <br />
                  {app.coverLetter}
                </p>

                {app.resume && (
                  <div className="mt-3 flex space-x-4">
                    {/* View Resume */}
                    <a
                      href={getResumeUrl(app.resume)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:underline"
                    >
                      View Resume
                    </a>

                    {/* Download Resume */}
                    <a
                      href={getResumeUrl(app.resume)}
                      download
                      className="text-green-500 hover:underline"
                    >
                      Download Resume
                    </a>
                  </div>
                )}

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}