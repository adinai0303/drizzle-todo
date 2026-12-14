"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "@/db/drizzle";
import { todo } from "@/db/schema";

const validateTodoId = (id: number) => {
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    throw new Error("Invalid todo ID");
  }
};

export async function addTodo(
  _previousState: { error: string; success: boolean },
  formData: FormData,
) {
  const text = formData.get("text");
  if (typeof text !== "string" || !text.trim()) {
    return { error: "Введите текст задачи", success: false };
  }
  if (text.trim().length > 500) {
    return { error: "Задача не может быть длиннее 500 символов", success: false };
  }

  await db.insert(todo).values({ text: text.trim() });
  revalidatePath("/");
  return { error: "", success: true };
}

export async function deleteTodo(id: number) {
  validateTodoId(id);
  await db.delete(todo).where(eq(todo.id, id));
  revalidatePath("/");
}

export async function toggleTodo(id: number, done: boolean) {
  validateTodoId(id);
  if (typeof done !== "boolean") {
    throw new Error("Invalid todo status");
  }

  await db
    .update(todo)
    .set({ done })
    .where(eq(todo.id, id));
  revalidatePath("/");
}

export async function editTodo(id: number, text: string) {
  validateTodoId(id);
  if (typeof text !== "string" || !text.trim()) {
    throw new Error("Todo text cannot be empty");
  }
  if (text.trim().length > 500) {
    throw new Error("Todo text cannot be longer than 500 characters");
  }

  await db
    .update(todo)
    .set({ text: text.trim() })
    .where(eq(todo.id, id));
  revalidatePath("/");
}