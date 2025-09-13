import TodoList from "@/components/todolist";
import React from "react";

export const Home = async () => {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center">
      <TodoList />
    </section>
  );
};

export default Home;
