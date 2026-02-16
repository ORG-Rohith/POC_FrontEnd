"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const router = useRouter(); 

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/person/signup", { 
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to create user");
      }

      toast.success("User created successfully");
      router.push("/login");

    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-[#bfc3d6] flex flex-col justify-center">
      <h2 className="text-3xl font-semibold text-[#4b4b8f] text-center mb-6">
        Registration
      </h2>

      <div className="flex items-center justify-center">
        <div className="w-[900px] h-[520px] bg-white rounded-lg shadow-lg flex overflow-hidden">
          
          <form onSubmit={handleSubmit} className="w-1/2 p-10">

            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <label className="text-sm text-gray-500">First Name</label>
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 focus:outline-none focus:border-[#4b4b8f] py-1"
                />
              </div>

              <div>
                <label className="text-sm text-gray-500">Last Name</label>
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full border-b border-gray-300 focus:outline-none focus:border-[#4b4b8f] py-1"
                />
              </div>
            </div>

            <div className="mb-5">
              <label className="text-sm text-gray-500">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border-b border-gray-300 focus:outline-none focus:border-[#4b4b8f] py-1"
              />
            </div>

            <div className="mb-5">
              <label className="text-sm text-gray-500">Phone Number</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border-b border-gray-300 focus:outline-none focus:border-[#4b4b8f] py-1"
              />
            </div>

            <div className="mb-8">
              <label className="text-sm text-gray-500">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border-b border-gray-300 focus:outline-none focus:border-[#4b4b8f] py-1"
              />
            </div>

            <Button type="submit" variant="org" size="sizeorg">
              Register
            </Button>
          </form>

          <div className="w-1/2 bg-[#14162e] flex items-center justify-center">
            <Image
              src="/usermanagement.png"
              alt="Illustration"
              width={260}
              height={260}
            />
          </div>

        </div>
      </div>
    </div>
  );
}
