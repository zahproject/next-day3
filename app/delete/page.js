import { deleteTodo } from "@/lib/actions";

export default function DeletePage() {
  return (
    <form className="max-w-sm mx-auto" action={deleteTodo}>
      <input name="id" placeholder="Todo ID" className="border p-2 rounded w-full mb-2" required />
      <button type="submit" className="bg-red-500 text-white p-2 rounded">
        Delete Todo
      </button>
    </form>
  );
}