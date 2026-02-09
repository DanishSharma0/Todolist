import { useState } from "react";

function App() {
  const [list, setList] = useState([]);
  const [input, setInput] = useState("");

  function addTodo() {
    if (input === "") return;

    const newTodo = {
      id: Date.now(),
      name: input,
      done: false
    };

    setList([...list, newTodo]);
    setInput("");
  }

  function changeStatus(id) {
    const updatedList = list.map((item) => {
      if (item.id === id) {
        item.done = !item.done;
      }
      return item;
    });

    setList(updatedList);
  }

  const pending = list.filter((item) => item.done === false);
  const completed = list.filter((item) => item.done === true);

  return (
    <div style={{ width: "300px", margin: "auto", marginTop: "30px" }}>
      <h3>Todo App</h3>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add task"
      />
      <button onClick={addTodo}>Add</button>

      <hr />

      <p>Pending Tasks: {pending.length}</p>
      <ul>
        {pending.map((item) => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => changeStatus(item.id)}>Done</button>
          </li>
        ))}
      </ul>

      <p>Completed Tasks: {completed.length}</p>
      <ul>
        {completed.map((item) => (
          <li key={item.id}>
            {item.name}
            <button onClick={() => changeStatus(item.id)}>Undo</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
