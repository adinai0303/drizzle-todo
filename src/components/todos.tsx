import Todo from "@/components/todo";
import type { todoType } from "@/types/todoType";

export default function Todos({ todos }: { todos: todoType[] }) {
  if (todos.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-zinc-300 px-4 py-10 text-center text-zinc-500">
        Пока задач нет. Добавьте первую!
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {todos.map((item) => (
        <li key={item.id}>
          <Todo todo={item} />
        </li>
      ))}
    </ul>
  );
}
