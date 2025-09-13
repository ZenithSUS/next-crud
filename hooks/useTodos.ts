"use client";

import { Todo } from "@/types/todos";
import { useState } from "react";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export const useTodos = () => {
  const {
    data: todos,
    mutate,
    isLoading: isLoadingTodos,
  } = useSWR("/api/todos", fetcher);
  const [newTodo, setNewTodo] = useState<Todo>({
    id: 0,
    title: "",
    completed: false,
  });
  const [editTodo, setEditTodo] = useState<Partial<Todo>>({});
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Create todo
  const createTodo = async (): Promise<void> => {
    try {
      if (newTodo.title.trim() === "") return;
      setIsLoading(true);
      await fetch("api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTodo),
      });

      setNewTodo({ id: 0, title: "", completed: false });
      mutate();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Update Todo
  const updateTodo = async (
    todo: Todo | Partial<Todo>,
    action: string,
  ): Promise<void> => {
    try {
      if (action === "edit") {
        setEditTodo(todo);
        setIsEditing(true);
        return;
      } else if (action === "cancel") {
        setEditTodo({ id: 0, title: "", completed: false });
        setIsEditing(false);
        return;
      } else if (action === "mark") {
        setIsLoading(true);
        await fetch(`/api/todos`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ...todo, completed: !todo.completed }),
        });
      } else {
        setIsLoading(true);
        await fetch(`/api/todos?action=edit`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(todo),
        });
      }

      mutate();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  // Delete Todo
  const deleteTodo = async (id: number): Promise<void> => {
    try {
      if (!confirm("Are you sure you want to delete this todo?")) return;
      setIsLoading(true);
      const res = await fetch(`/api/todos`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      if (res.status === 200) {
        mutate();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    newTodo,
    setNewTodo,
    editTodo,
    setEditTodo,
    isEditing,
    setIsEditing,
    updateTodo,
    deleteTodo,
    createTodo,
    todos,
    isLoading,
    isLoadingTodos,
  };
};
