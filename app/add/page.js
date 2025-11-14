import { createTodo } from "@/lib/actions";

export default function AddPage() {
  return (
    <form className="max-w-sm mx-auto" action={createTodo}>
      <input
        name="title"
        placeholder="Todo Title"
        className="border p-2 rounded w-full mb-2"
        required
      />
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Add Todo
      </button>
    </form>
  );
}