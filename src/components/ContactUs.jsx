import React, { useState } from "react";
import { apiService } from "../utils/api";
import { validateContactForm, sanitizeFormData } from "../utils/validation";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [validationErrors, setValidationErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (validationErrors[name]) {
      setValidationErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const sanitized = sanitizeFormData(formData);
    const { isValid, errors } = validateContactForm(sanitized);
    if (!isValid) {
      setValidationErrors(errors);
      return;
    }

    setLoading(true);
    setMessage({ type: "", text: "" });
    setValidationErrors({});

    try {
      // Map frontend fields to backend inquiry model
      const inquiryData = {
        name: sanitized.name,
        email: sanitized.email,
        phone: sanitized.phone || "",
        relatedField: sanitized.projectType,
        message: sanitized.message || "",
      };

      await apiService.submitContactForm(inquiryData);
      setMessage({
        type: "success",
        text: "Thank you! We'll get back to you soon.",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "",
        message: "",
      });
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error.response?.data?.message ||
          "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-blue-600 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="inline-block bg-white px-8 py-4 rounded-lg shadow-md text-3xl sm:text-4xl font-bold text-gray-800">
            AJAY BODY{" "}
            <span className="bg-yellow-400 px-2 rounded-lg">MAKERS</span>
          </h2>
          <p className="mt-4 text-lg text-white max-w-2xl mx-auto">
            Need truck body manufacturing or repair services? Contact us today
            for fast and reliable solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                Contact Details
              </h3>
              <p className="text-blue-100 mb-6">
                Visit our workshop or call us for truck body building, repair,
                and fabrication services.
              </p>

              <div className="space-y-6">
                <div>
                  <div className="flex items-start gap-3 mb-2">
                    <div className="bg-yellow-400 rounded-full p-2 flex-shrink-0 mt-1">
                      <svg
                        className="w-5 h-5 text-gray-800"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-blue-100">AJAY BODY MAKERS</p>
                      <p className="text-blue-100">
                        +91 9827368138,+91 9399953813
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-yellow-400 rounded-full p-2 flex-shrink-0 mt-1">
                    <svg
                      className="w-5 h-5 text-gray-800"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-blue-100 m-2">
                      Ajaybodymakers0073@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Map */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3628.5019532601054!2d80.8755846!3d24.5718674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39847f77897f624b%3A0x7332ab54b488832f!2sAJAY%20BODY%20MAKERS!5e0!3m2!1sen!2sin!4v1774161482830!5m2!1sen!2sin"
              className="w-full h-[300px] md:h-[450px] border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Truck Body Workshop Location"
            ></iframe>
          </div>

          <div className="bg-black rounded-lg shadow-lg p-6 sm:p-8">
            <h3 className="text-gray-400 text-sm sm:text-base font-medium mb-6 tracking-wide">
              READY TO DISCUSS ?
            </h3>

            {message.text && (
              <div
                className={`mb-4 p-4 rounded-lg ${
                  message.type === "success"
                    ? "bg-green-100 text-green-800 border border-green-300"
                    : "bg-red-100 text-red-800 border border-red-300"
                }`}
              >
                {message.text}
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 border-b-2 border-gray-200 focus:border-yellow-400 outline-none transition-colors text-gray-700 placeholder-gray-400"
                />
                {validationErrors.name && (
                  <p className="text-red-400 text-sm mt-1">
                    {validationErrors.name}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number (Optional)"
                    className="w-full px-4 py-3 border-b-2 border-gray-200 focus:border-yellow-400 outline-none transition-colors text-gray-700 placeholder-gray-400"
                  />
                  {validationErrors.phone && (
                    <p className="text-red-400 text-sm mt-1">
                      {validationErrors.phone}
                    </p>
                  )}
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email Address"
                    required
                    className="w-full px-4 py-3 border-b-2 border-gray-200 focus:border-yellow-400 outline-none transition-colors text-gray-700 placeholder-gray-400"
                  />
                  {validationErrors.email && (
                    <p className="text-red-400 text-sm mt-1">
                      {validationErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="relative">
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-b-2 border-gray-200 focus:border-yellow-400 outline-none transition-colors text-gray-700 appearance-none bg-transparent cursor-pointer"
                >
                  <option value="">Select Service</option>
                  <option>Truck Body Manufacturing</option>
                  <option>Bulk Mover Body</option>
                  <option>Truck Repair</option>
                  <option>Fabrication Work</option>
                  <option>Maintenance</option>
                  <option value="Other">Other</option>
                </select>
                <svg
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
                {validationErrors.projectType && (
                  <p className="text-red-400 text-sm mt-1">
                    {validationErrors.projectType}
                  </p>
                )}
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project..."
                  rows="4"
                  className="w-full px-4 py-3 border-b-2 border-gray-200 focus:border-yellow-400 outline-none transition-colors text-gray-700 placeholder-gray-400 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-yellow-500 text-black font-bold text-sm sm:text-base px-8 py-3 rounded hover:bg-yellow-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "SENDING..." : "GET FREE QUOTE"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
