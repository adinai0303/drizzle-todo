"use client";

import { useActionState } from "react";
import { addTodo } from "@/actions/todoAction";

export default function AddTodo() {
  const [state, formAction, pending] = useActionState(addTodo, {
    error: "",
    success: false,
  });

  return (
    <form action={formAction} className="flex flex-wrap gap-2">
      <input
        aria-label="Новая задача"
        className="min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        maxLength={500}
        name="text"
        placeholder="Например, купить продукты"
        required
      />
      <button
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={pending}
        type="submit"
      >
        {pending ? "Добавляем..." : "Добавить"}
      </button>
      {state.error && (
        <p aria-live="polite" className="basis-full text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
