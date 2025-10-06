import React from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import Filters from './components/Filters';

export default function App() {
  return (
    <div className="container">
      <h1>Todo - React Avançado</h1>
      <TodoForm />
      <Filters />
      <TodoList />
    </div>
  );
}
