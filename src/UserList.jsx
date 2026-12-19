import { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Step 2 and 3: a function load() that fetches the users
  // Step 4: useEffect that calls load() one time

  return (
    <div>
      {/* Step 1: Loading... */}
      {/* Step 3: the error */}
      {/* Step 2: the list of names */}
      {/* Step 5: the Reload button */}
    </div>
  );
}

export { UserList };
