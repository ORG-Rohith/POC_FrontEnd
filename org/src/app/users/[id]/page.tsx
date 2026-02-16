"use client";
import Header from "@/src/components/Header";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const ViewUserPage = () => {
    const router = useRouter();
  const params = useParams();
  const { id } = params;

  const [user, setUser] = useState<any>(null);
   useEffect(() => {

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      router.push("/login");
      }},[]);

  useEffect(() => {

    
    const fetchUser = async () => {
      try {
        const res = await fetch(`http://localhost:3001/person/${id}`);
        const data = await res.json();
        setUser(data);
      } catch (error) {
        console.error("Failed to fetch user", error);
      }
    };

    if (id) fetchUser();
  }, [id]);

  if (!user) {
    return (
      <div>
        <Header name="View User" />
        <p className="text-center text-gray-400 mt-10">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <Header name="User Details" />

      <div className="max-w-3xl mx-auto mt-6 bg-[#1e1e1e] p-6 rounded-lg border border-[#1f1f1f] text-gray-300">
        <h2 className="text-xl mb-4">User Information</h2>

        <div className="grid grid-cols-2 gap-4">
          <p><strong>First Name:</strong> {user.firstName}</p>
          <p><strong>Last Name:</strong> {user.lastName}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Created:</strong> {new Date(user.createdAt).toLocaleString()}</p>
          <p><strong>Updated:</strong> {new Date(user.updatedAt).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
};

export default ViewUserPage;
