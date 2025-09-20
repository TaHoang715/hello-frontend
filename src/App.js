import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");

  // Gọi API lấy danh sách users
  useEffect(() => {
    fetch("https://localhost:7043/api/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  // Gọi API thêm user
  const addUser = () => {
    fetch("https://localhost:7043/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name })
    })
      .then(res => res.json())
      .then(newUser => {
        setUsers([...users, newUser]); // cập nhật state
        setName(""); // clear input
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Hello World</h1>

      <ul>
        {users.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      <h2>Thêm User</h2>
      <input
        type="text"
        placeholder="Nhập tên..."
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={addUser}>Thêm</button>
    </div>
  );
}

export default App;
