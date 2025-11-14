import { redirect } from "next/navigation";
import { Todo } from "./models/Todo";

export async function createTodo(formData) {
  "use server";
  const title = formData.get("title");
  await Todo.create({ title });
  redirect("/"); 
}

export async function updateTodo(formData) {
  "use server";
  const id = formData.get("id");
  const title = formData.get("title");
  const completed = formData.get("completed") === "on";
  await Todo.findByIdAndUpdate(id, { title, completed });
  redirect("/");
}

export async function deleteTodo(formData) {
  "use server";
  const id = formData.get("id");
  await Todo.findByIdAndDelete(id);
  redirect("/");
}