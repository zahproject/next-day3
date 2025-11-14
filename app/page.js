import { Todo } from "@/lib/models/Todo";

export default async function HomePage() {
  const todos = await Todo.find();

  return (
    <div className="max-w-md mx-auto mt-5">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>
      {todos.map((todo) => (
        <div key={todo._id} className="flex justify-between items-center border p-2 mb-2 rounded">
          <span>{todo.title} {todo.completed ? "(Done)" : ""}</span>
          <span>{todo._id}</span>
        </div>
      ))}
    </div>
  );
}