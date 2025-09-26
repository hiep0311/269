// src/components/TodoItem.jsx
import { useDispatch } from "react-redux";
import { toggleStatus, deleteTodo } from "../features/todos/todoSlice";
import { Card, Button, Modal } from "antd";

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();

  const handleDelete = () => {
    Modal.confirm({
      title: "Are you sure to delete?",
      onOk: () => dispatch(deleteTodo(todo.id)),
    });
  };

  return (
    <Card
      style={{
        marginBottom: 10,
        textDecoration: todo.status === "done" ? "line-through" : "none",
      }}
    >
      <h3>{todo.title}</h3>
      <p>{todo.content}</p>
      <p>Status: {todo.status}</p>
      <Button onClick={() => dispatch(toggleStatus(todo.id))}>
        Toggle
      </Button>
      <Button danger onClick={handleDelete} style={{ marginLeft: 10 }}>
        Delete
      </Button>
    </Card>
  );
}
