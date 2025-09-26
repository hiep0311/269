// src/components/TodoForm.jsx
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todos/todoSlice";
import { Input, Button } from "antd";

export default function TodoForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = () => {
    if (!title.trim()) return;
    dispatch(addTodo(title, content));
    setTitle("");
    setContent("");
  };

  return (
    <div className="todo-form">
      <Input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input.TextArea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <Button type="primary" onClick={handleSubmit}>
        Add Task
      </Button>
    </div>
  );
}
