"use client";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

type UsersDataTableProps = {
  users: any[];
};

const UsersDataTable = ({ users }: UsersDataTableProps) => {
  const router = useRouter();

  const [tableUsers, setTableUsers] = useState<any[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);

  const [filters, setFilters] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    createdAt: "",
    updatedAt: ""
  });

  useEffect(() => {
    setTableUsers(users);
  }, [users]);

  const formatDate = (date: string) => {
    if (!date) return "-";
    const parsed = new Date(date);
    return isNaN(parsed.getTime()) ? "-" : parsed.toLocaleDateString();
  };

  // Delete User
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:3001/person/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");

      setTableUsers((prev) => prev.filter((user) => user.id !== id));

      toast.success("User deleted successfully");
    } catch {
      toast.error("Failed to delete user");
    }
  };

  // Apply Filters
  const filteredUsers = tableUsers.filter((user) => {
    return (
      user.firstName?.toLowerCase().includes(filters.firstName.toLowerCase()) &&
      user.lastName?.toLowerCase().includes(filters.lastName.toLowerCase()) &&
      user.email?.toLowerCase().includes(filters.email.toLowerCase()) &&
      user.phone?.toLowerCase().includes(filters.phone.toLowerCase()) &&
      (filters.createdAt === "" || formatDate(user.createdAt).includes(filters.createdAt)) &&
      (filters.updatedAt === "" || formatDate(user.updatedAt).includes(filters.updatedAt))
    );
  });

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="bg-[#1e1e1e] shadow-lg rounded-xl p-4 md:p-6 border border-[#1f1f1f]">
      <h2 className="text-lg font-medium mb-4 text-gray-100">Users List</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left text-gray-300">

          {/* TABLE HEAD */}
          <thead className="bg-[#2a2a2a] text-gray-400">
            <tr>
              <th className="p-3">First Name</th>
              <th className="p-3">Last Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Password</th>
              <th className="p-3">Created Date</th>
              <th className="p-3">Updated Date</th>
              <th className="p-3">Actions</th>
            </tr>

            {/* FILTER ROW */}
            <tr className="bg-[#1f1f1f]">
              <th className="p-2">
                <input
                  placeholder="Filter"
                  className="w-full bg-[#2a2a2a] px-2 py-1 rounded border border-gray-700 text-sm"
                  value={filters.firstName}
                  onChange={(e) => setFilters({ ...filters, firstName: e.target.value })}
                />
              </th>

              <th className="p-2">
                <input
                  placeholder="Filter"
                  className="w-full bg-[#2a2a2a] px-2 py-1 rounded border border-gray-700 text-sm"
                  value={filters.lastName}
                  onChange={(e) => setFilters({ ...filters, lastName: e.target.value })}
                />
              </th>

              <th className="p-2">
                <input
                  placeholder="Filter"
                  className="w-full bg-[#2a2a2a] px-2 py-1 rounded border border-gray-700 text-sm"
                  value={filters.email}
                  onChange={(e) => setFilters({ ...filters, email: e.target.value })}
                />
              </th>

              <th className="p-2">
                <input
                  placeholder="Filter"
                  className="w-full bg-[#2a2a2a] px-2 py-1 rounded border border-gray-700 text-sm"
                  value={filters.phone}
                  onChange={(e) => setFilters({ ...filters, phone: e.target.value })}
                />
              </th>

              <th className="p-2 text-gray-500 text-center">—</th>

              <th className="p-2">
                <input
                  placeholder="Date"
                  className="w-full bg-[#2a2a2a] px-2 py-1 rounded border border-gray-700 text-sm"
                  value={filters.createdAt}
                  onChange={(e) => setFilters({ ...filters, createdAt: e.target.value })}
                />
              </th>

              <th className="p-2">
                <input
                  placeholder="Date"
                  className="w-full bg-[#2a2a2a] px-2 py-1 rounded border border-gray-700 text-sm"
                  value={filters.updatedAt}
                  onChange={(e) => setFilters({ ...filters, updatedAt: e.target.value })}
                />
              </th>

              <th className="p-2 text-gray-500 text-center">—</th>
            </tr>
          </thead>

          {/* TABLE BODY */}
          <tbody>
            {currentUsers.length === 0 ? (
              <tr>
                <td colSpan={8} className="text-center p-6 text-gray-400">
                  No matching data found
                </td>
              </tr>
            ) : (
              currentUsers.map((user, index) => (
                <tr
                  key={user.id || index}
                  className="border-b border-gray-700 hover:bg-[#2a2a2a]"
                >
                  <td className="p-3">{user.firstName}</td>
                  <td className="p-3">{user.lastName}</td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">{user.phone}</td>
                  <td className="p-3">••••••••</td>
                  <td className="p-3">{formatDate(user.createdAt)}</td>
                  <td className="p-3">{formatDate(user.updatedAt)}</td>

                  <td className="p-3 flex gap-3 items-center">
                    <button
                      title="View"
                      className="text-blue-400 hover:text-blue-300"
                      onClick={() => router.push(`/users/${user.id}`)}
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      title="Edit"
                      className="text-yellow-400 hover:text-yellow-300"
                      onClick={() => router.push(`/users/edit/${user.id}`)}
                    >
                      <Pencil size={18} />
                    </button>

                    <button
                      title="Delete"
                      className="text-red-400 hover:text-red-300"
                      onClick={() => handleDelete(user.id)}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {filteredUsers.length > 0 && (
        <div className="mt-4 flex justify-end items-center gap-3 text-gray-300 flex-wrap">

          {/* Records Per Page */}
          <div className="flex items-center gap-2 mr-3">
            <span className="text-sm">Show</span>
            <select
              value={usersPerPage}
              onChange={(e) => {
                setUsersPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="bg-[#2a2a2a] px-2 py-1 rounded border border-gray-700 text-sm"
            >
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={20}>20</option>
              <option value={50}>50</option>
            </select>
          </div>

          {/* First */}
          <button
            className="px-2 py-1 bg-[#2a2a2a] rounded disabled:opacity-50"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(1)}
          >
            &laquo;
          </button>

          {/* Prev */}
          <button
            className="px-2 py-1 bg-[#2a2a2a] rounded disabled:opacity-50"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((prev) => prev - 1)}
          >
            &lsaquo;
          </button>

          <span className="text-sm">
            Page {currentPage} of {totalPages}
          </span>

          {/* Next */}
          <button
            className="px-2 py-1 bg-[#2a2a2a] rounded disabled:opacity-50"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((prev) => prev + 1)}
          >
            &rsaquo;
          </button>

          {/* Last */}
          <button
            className="px-2 py-1 bg-[#2a2a2a] rounded disabled:opacity-50"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(totalPages)}
          >
            &raquo;
          </button>
        </div>
      )}
    </div>
  );
};

export default UsersDataTable;
