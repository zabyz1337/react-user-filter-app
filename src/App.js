import React from "react";
import Filter from "./components/Filter";
import UserList from "./components/UserList";

function App() {
  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", padding: "20px" }}>
      <h1>User Filter App</h1>
      <Filter />
      <UserList />
    </div>
  );
}

export default App;
