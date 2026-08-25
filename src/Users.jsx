import { use } from "react";
import User from "./user";
export default function Users({ fetchUsers }) {
  const users = use(fetchUsers);
  return (
    <div className="card">
      <h3>Users:{users.length}</h3>
      {users.map((User) => (
        <User User={User}></User>
      ))}
    </div>
  );
}
