import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
const [todos, setTodos] = useState([]);
const [text, setText] = useState("");

// Fetch todos
useEffect(() => {
axios.get("http://localhost:5000/todos")
.then(res => setTodos(res.data));
}, []);

// Add todo
const addTodo = () => {
axios.post("http://localhost:5000/todos", { text })
.then(res => setTodos([...todos, res.data]));
};

// Delete todo
const deleteTodo = (id) => {
axios.delete(`http://localhost:5000/todos/${id}`)
.then(() => setTodos(todos.filter(t => t._id !== id)));
};

return (
<div style={{ padding: "20px" }}> <h1>MERN App</h1>

```
  <input
    placeholder="Add todo"
    onChange={(e) => setText(e.target.value)}
  />
  <button onClick={addTodo}>Add</button>

  {todos.map((t) => (
    <div key={t._id}>
      {t.text}
      <button onClick={() => deleteTodo(t._id)}>Delete</button>
    </div>
  ))}
</div>
```

);
}

export default App;
