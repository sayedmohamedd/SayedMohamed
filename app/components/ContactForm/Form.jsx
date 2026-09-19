"use client";

import { useState } from "react";

const Form = () => {
  const [emailData, setEmailData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    email: "",
  });

  const [loading, setLoading] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEmailData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatus({
      type: "",
      message: "",
    });

    if (name === "email") {
      setErrors({
        email: validateEmail(value) ? "" : "Invalid email format",
      });
    }
  };

  const sendMail = async (e) => {
    e.preventDefault();

    const { name, email, phone, message } = emailData;

    if (!name || !email || !phone || !message || !validateEmail(email)) {
      setStatus({
        type: "error",
        message: "Please fill all fields correctly.",
      });

      return;
    }

    setLoading(true);

    setStatus({
      type: "",
      message: "",
    });

    try {
      const res = await fetch("/api/sendmail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({
          type: "success",
          message: "Message sent successfully 🚀",
        });

        setEmailData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });

        setErrors({
          email: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.message || "Failed to send message.",
        });
      }
    } catch (error) {
      console.error("Error sending message:", error);

      setStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <form
        onSubmit={sendMail}
        className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md space-y-5"
      >
        <h3 className="text-xl text-white font-semibold mb-2">
          Send me a message 🚀
        </h3>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={emailData.name}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-primary"
        />

        <div className="grid md:grid-cols-2 gap-4">
          <div className="min-w-0">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={emailData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-primary"
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={emailData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-primary"
          />
        </div>

        <textarea
          name="message"
          placeholder="Your Message..."
          value={emailData.message}
          onChange={handleChange}
          rows={5}
          className="w-full px-4 py-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none focus:border-primary resize-none"
        />

        {status.message && (
          <div
            className={`rounded-xl px-4 py-3 text-sm ${
              status.type === "success"
                ? "bg-green-500/10 border border-green-500/20 text-green-400"
                : "bg-red-500/10 border border-red-500/20 text-red-400"
            }`}
          >
            {status.message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-primary text-white font-medium hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default Form;
