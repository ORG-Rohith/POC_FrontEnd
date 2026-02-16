"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showForgot, setShowForgot] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");




  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleVerifyEmail = async () => {
  if (!resetEmail) {
    toast.error("Please enter email");
    return;
  }

  try {
    const res = await fetch("http://localhost:3001/person/checkemail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email: resetEmail }),
    });

    const data = await res.json();

    if (data === true || data.exists === true) {
      toast.success("User found. Enter new password");
      setShowPassword(true);
    } else {
      toast.error("User not found");
      setShowPassword(false);
    }
  } catch (error) {
    toast.error("Server error");
  }
};


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { email, password } = formData;

    if (email === "admin@gmail.com" && password === "admin") {
      localStorage.setItem("isLoggedIn", "true");
      toast.success("Login successful");
      router.push("/dashboard");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/person/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data === true || data.success === true) {
        localStorage.setItem("isLoggedIn", "true");
        toast.success("Login successful");
        router.push("/dashboard");
      } else {
        toast.error("Invalid username or password");
      }
    } catch {
      toast.error("Server error");
    }
  };

 
  const handleForgotPassword = async () => {
  if (!resetEmail || !newPassword || !confirmPassword) {
    toast.error("Enter email, new password, and confirm password");
    return;
  }

  if (newPassword !== confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  try {
    const res = await fetch("http://localhost:3001/person/resetpassword", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: resetEmail,
        password: newPassword,
      }),
    });

    const data = await res.json();

    if (data === true || data.success === true) {
      toast.success("Password reset successful");

      setShowForgot(false);
      setShowPassword(false);
      setResetEmail("");
      setNewPassword("");
      setConfirmPassword("");
    } else {
      toast.error("Reset failed");
    }
  } catch {
    toast.error("Server error");
  }
};


  return (
    <div className="min-h-screen bg-[#bfc3d6] flex items-center justify-center">
      <div className="w-[900px] h-[520px] bg-white rounded-lg shadow-lg flex overflow-hidden">

        {/* LEFT FORM */}
        <form onSubmit={handleSubmit} className="w-1/2 p-10">
          <h2 className="text-2xl font-semibold text-[#4b4b8f] mb-8">
            Login
          </h2>

          <div className="mb-6">
            <label className="text-sm text-gray-500">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border-b border-gray-300 focus:outline-none focus:border-[#4b4b8f] py-1"
            />
          </div>

          <div className="mb-3">
            <label className="text-sm text-gray-500">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border-b border-gray-300 focus:outline-none focus:border-[#4b4b8f] py-1"
            />
          </div>

          <div className="text-right mb-6">
            <button
              type="button"
              onClick={() => setShowForgot(true)}
              className="text-sm text-[#4b4b8f] hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#4b4b8f] to-[#6a6acb] text-white py-3 rounded-full shadow-lg hover:opacity-90 transition mb-4"
          >
            Login
          </button>

          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="px-3 text-sm text-gray-400">OR</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          <button
            type="button"
            onClick={() => router.push("/register")}
            className="w-full flex items-center justify-center gap-3 border py-3 rounded-full hover:bg-gray-50 transition"
          >
            Signup
          </button>
        </form>

        <div className="w-1/2 bg-[#14162e]  flex items-center justify-center">
          <Image
            src="/usermanagement.png"
            alt="Rocket"
            width={300}
            height={300}
          />
        </div>
      </div>

      {showForgot && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-lg w-[400px] shadow-lg">

            <h3 className="text-xl font-semibold mb-4 text-[#4b4b8f]">
              Reset Password
            </h3>

            <div className="flex gap-2 mb-4">
              <input
                type="email"
                placeholder="Enter your email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                className="w-full border px-3 py-2 rounded focus:outline-none focus:ring"
              />

              <button
                onClick={handleVerifyEmail}
                className="px-3 py-2 bg-[#4b4b8f] text-white rounded"
              >
                Verify
              </button>
            </div>

            {showPassword && (
              <>
                <input
                  type="password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full border px-3 py-2 rounded mb-4 focus:outline-none focus:ring"
                />
                  <input
                  type="password"
                  placeholder="Enter conform password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full border px-3 py-2 rounded mb-4 focus:outline-none focus:ring"
                />

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => {
                      setShowForgot(false);
                      setShowPassword(false);
                    }}
                    className="px-4 py-2 border rounded"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleForgotPassword}
                    className="px-4 py-2 bg-[#4b4b8f] text-white rounded"
                  >
                    Reset Password
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
