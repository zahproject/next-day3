import { connectDB } from "@/lib/db";
import { Todo } from "@/lib/models/Todo";
import { NextResponse } from "next/server";

connectDB();

////get////////
export async function GET() {
  try {
    const todos = await Todo.find();
    return NextResponse.json(todos, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
// ////add/////
export async function POST(req) {
  try {
    const { title } = await req.json();
    const todo = await Todo.create({ title });
    return NextResponse.json(todo, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

// ////update//////
export async function PUT(req) {
  try {
    const { id, title, completed } = await req.json();
    const todo = await Todo.findByIdAndUpdate(id, { title, completed }, { new: true });
    return NextResponse.json(todo, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

// /////////delete////////////////////
export async function DELETE(req) {
  try {
    const { id } = await req.json();
    await Todo.findByIdAndDelete(id);
    return NextResponse.json({ message: "Todo deleted" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}