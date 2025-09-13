"use client";

import { Todo } from "@/types/todos";
import Button from "./button";

interface TodoFormProps {
  isEditing: boolean;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  editTodo: Partial<Todo>;
  setEditTodo: React.Dispatch<React.SetStateAction<Partial<Todo>>>;
  createTodo: () => Promise<void>;
  updateTodo: (todo: Todo | Partial<Todo>, action: string) => Promise<void>;
  newTodo: Todo;
  setNewTodo: React.Dispatch<React.SetStateAction<Todo>>;
}

export const TodoForm = ({
  isEditing,
  setIsEditing,
  editTodo,
  setEditTodo,
  createTodo,
  updateTodo,
  newTodo,
  setNewTodo,
}: TodoFormProps) => {
  const handleTodoAction = () => {
    if (isEditing) {
      const { id, title } = editTodo;
      updateTodo({ id, title }, "save");
      setIsEditing(false);
    } else {
      createTodo();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (isEditing) {
        updateTodo(editTodo, "save");
        setEditTodo({ id: 0, title: "", completed: false });
        setIsEditing(false);
      } else {
        createTodo();
        setNewTodo({ id: 0, title: "", completed: false });
      }
    }
    return;
  };

  const handleCurrentTodoInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isEditing) {
      setEditTodo({ ...editTodo, title: e.target.value });
    } else {
      setNewTodo({ ...newTodo, title: e.target.value });
    }
  };

  return (
    <div>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="glow-border mx-2 mt-6 flex flex-1 flex-row gap-2 px-2 py-4 md:px-4"
      >
        <input
          type="text"
          placeholder={isEditing ? "Edit todo" : "Add todo"}
          value={isEditing ? editTodo.title : newTodo.title}
          onChange={handleCurrentTodoInput}
          onKeyDown={onKeyDown}
          className="w-full rounded-md border border-slate-300 bg-white px-4 py-2 text-black"
        />
        <div>
          <Button onClick={handleTodoAction} color="green">
            {isEditing ? "Update" : "Add"}
          </Button>
          {isEditing && (
            <Button onClick={() => updateTodo(editTodo, "cancel")} color="red">
              Cancel
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};
