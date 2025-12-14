import { useEffect, useState } from "react";
import { getUsers } from "../api/api.tsx";
import type { User } from "../api/api.tsx";
import "../css/tailswind.css";

function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    getUsers().then((data) => setUsers(data));
  }, []);

  useEffect(() => {
    const results = users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredUsers(results);
  }, [search, users]);

  const items = filteredUsers.map((users, i) => (
    <ul className="max-w-md bg-white rounded-2xl    " key={i}>
      <li className="">
        <div className="">
          <h3 className=" text-gray-600 ">{users.name}</h3>
          <p className="text-gray-600 text-base mb-3 pr-2 pl-2 pb-0.5 pt-0.5">
            {users.email}
          </p>
        </div>
      </li>
    </ul>
  ));

  return (
    <>
      <div className="">
        <div className="relative mb-4">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="m21 21-4.35-4.35m0 0A7.5 7.5 0 1 0 5.25 5.25a7.5 7.5 0 0 0 11.4 11.4Z"
            />
          </svg>

          <input
            className="w-full pl-10 pr-3 py-2 outline-none bg-white border-gray-400 focus:border-black mt-2 rounded-lg p-6 "
            type="text"
            placeholder="Buscar nombre"
            value={search}
            onChange={handleChange}
          />
        </div>
        <h1 className="text-white text-base">Usuarios:</h1>
        <div className="">{items}</div>
      </div>
    </>
  );
}

export default UserList;
