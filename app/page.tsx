import { Suspense } from "react";
import AddTodo from "@/components/addTodo";
import Todos from "@/components/todos";
import { db } from "@/db/drizzle";
import { todo } from "@/db/schema";

export default function Home() {
  return (
    <main className="flex min-h-screen justify-center bg-zinc-100 px-4 py-12 font-sans text-zinc-900">
      <section className="w-full max-w-2xl space-y-8">
        <header className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Drizzle + Next.js
          </p>
          <h1 className="text-4xl font-bold tracking-tight">Мои задачи</h1>
          <p className="text-zinc-600">
            Добавляйте задачи и отмечайте выполненные.
          </p>
        </header>
        <AddTodo />
        <Suspense
          fallback={
            <p className="rounded-lg border border-dashed border-zinc-300 px-4 py-10 text-center text-zinc-500">
              Загружаем задачи...
            </p>
          }
        >
          <TodoList />
        </Suspense>
      </section>
    </main>
  );
}

async function TodoList() {
  const todos = await db.select().from(todo).orderBy(todo.id);

  return (
    <Todos todos={todos} />
  );
}
