"use client";
import Button from "./button";
import { Todo } from "@/types/todos";
import { useTodos } from "@/hooks/useTodos";
import { TodoForm } from "./todoform";
import { FaCheck, FaEdit, FaUndoAlt, FaTrash } from "react-icons/fa";

export const TodoList = () => {
  const {
    todos,
    isLoadingTodos,
    deleteTodo,
    updateTodo,
    isEditing,
    setIsEditing,
    editTodo,
    setEditTodo,
    createTodo,
    newTodo,
    setNewTodo,
    isLoading,
  } = useTodos();

  if (!todos) return null;

  return (
    <>
      <h1 className="mt-2 text-2xl font-semibold">Tasks</h1>

      {/* Table */}
      <div className="mt-2 w-full overflow-x-auto">
        <table className="min-w-full border-collapse border border-slate-400">
          <thead>
            <tr>
              <th className="px-4 py-2 whitespace-nowrap">ID</th>
              <th className="px-4 py-2 whitespace-nowrap">Title</th>
              <th className="px-4 py-2 whitespace-nowrap">Completed</th>
              <th className="px-4 py-2 whitespace-nowrap">Actions</th>
            </tr>
          </thead>
          <tbody>
            {todos.length === 0 ? (
              <tr className="border px-4 py-2 text-center">
                <td colSpan={4}>No todos found</td>
              </tr>
            ) : (
              todos.map((todo: Todo) => (
                <tr key={todo.id} className="text-center">
                  <td className="border px-4 py-2">{todo.id}</td>
                  <td className="border px-4 py-2">{todo.title}</td>
                  <td className="border px-4 py-2">
                    {todo.completed ? "Completed" : "Not completed"}
                  </td>
                  <td className="border px-4 py-2">
                    <div className="flex flex-row items-center justify-center gap-2">
                      <Button onClick={() => deleteTodo(todo.id)} color="red">
                        <FaTrash />
                      </Button>
                      <Button
                        onClick={() => updateTodo(todo, "mark")}
                        color={!todo.completed ? "green" : "blue"}
                      >
                        {!todo.completed ? <FaCheck /> : <FaUndoAlt />}
                      </Button>
                      <Button
                        onClick={() => updateTodo(todo, "edit")}
                        color="blue"
                      >
                        <FaEdit />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <TodoForm
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        editTodo={editTodo}
        setEditTodo={setEditTodo}
        createTodo={createTodo}
        updateTodo={updateTodo}
        newTodo={newTodo}
        setNewTodo={setNewTodo}
      />
      {isLoading ? (
        <p className="glow-blue mt-4 text-center text-2xl font-semibold">
          Please wait...
        </p>
      ) : isLoadingTodos ? (
        <p className="glow-blue mt-4 text-center text-2xl font-semibold">
          Fetching todos...
        </p>
      ) : null}
    </>
  );
};

export default TodoList;
