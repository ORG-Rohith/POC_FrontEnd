"use client";

import Header from "@/src/components/Header";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const AddUserPage = () => {
  const router = useRouter();
   useEffect(() => {
  
      const isLoggedIn = localStorage.getItem("isLoggedIn");
  
      if (!isLoggedIn) {
        router.push("/login");
        }},[]);
  

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Submit → Call API
  const handleSubmit = async () => {

    
    if (
      !form.firstName ||
      !form.lastName ||
      !form.email ||
      !form.phone ||
      !form.password
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:3001/person/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error("Failed to create user");
      }

      alert("User created successfully");

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    router.push("/dashboard");
  };

  return (
    <>
      <Header name="Add User" />

      <div className="max-w-xl mx-auto bg-[#1e1e1e] p-6 rounded-xl mt-6 border border-[#1f1f1f] text-gray-100">
        <h2 className="text-xl mb-4">Add New User</h2>

        <div className="space-y-4">
          <input
            name="firstName"
            placeholder="First Name"
            className="w-full p-2 rounded bg-[#2a2a2a]"
            onChange={handleChange}
          />

          <input
            name="lastName"
            placeholder="Last Name"
            className="w-full p-2 rounded bg-[#2a2a2a]"
            onChange={handleChange}
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            className="w-full p-2 rounded bg-[#2a2a2a]"
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            className="w-full p-2 rounded bg-[#2a2a2a]"
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            className="w-full p-2 rounded bg-[#2a2a2a]"
            onChange={handleChange}
          />

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="bg-amber-50 text-black px-4 py-2 rounded hover:bg-black hover:text-white disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              onClick={handleCancel}
              className="bg-gray-600 px-4 py-2 rounded hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddUserPage;
