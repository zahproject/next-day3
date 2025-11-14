import { updateTodo } from "@/lib/actions";

export default function UpdatePage() {
  return (
    <form className="max-w-sm mx-auto" action={updateTodo}>
      <input name="id" placeholder="Todo ID" className="border p-2 rounded w-full mb-2" required />
      <input name="title" placeholder="New Title" className="border p-2 rounded w-full mb-2" required />
      <label>
        Completed:
        <input type="checkbox" name="completed" className="ml-2" />
      </label>
      <button type="submit" className="bg-green-500 text-white p-2 rounded mt-2">
        Update Todo
      </button>
    </form>
  );
}