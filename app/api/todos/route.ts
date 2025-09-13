import { Todo } from "@/types/todos";
import { NextResponse } from "next/server";

let todos: Todo[] = [];
let idCounter = todos.length + 1;

export const POST = async (req: Request) => {
  const { title } = await req.json();
  const todo = { id: idCounter++, title, completed: false };
  todos.push(todo);
  return NextResponse.json(todos);
};

export const GET = async (req: Request) => {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  if (id)
    return NextResponse.json(todos.find((todo) => todo.id === Number(id)));

  return NextResponse.json(todos);
};

export const PUT = async (req: Request) => {
  const { searchParams } = new URL(req.url);
  const action = searchParams.get("action");

  if (action === "edit") {
    const { id, title } = await req.json();
    todos = todos.map((todo) => {
      return todo.id === id ? { ...todo, title } : todo;
    });
  } else {
    const { id, completed } = await req.json();
    todos = todos.map((todo) => {
      return todo.id === id ? { ...todo, completed } : todo;
    });
  }
  return NextResponse.json(todos);
};

export const DELETE = async (req: Request) => {
  const { id } = await req.json();
  todos = todos.filter((todo) => todo.id !== id);
  return NextResponse.json(todos);
};
