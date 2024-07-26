import React from 'react';
import {createGlobalStyle} from 'styled-components';
import TodoTemplate from './components/TodoTemplate';
import TodoHead from './components/TodoHead';
import TodoList from './components/TodoList';
import TodoCreate from './components/TodoCreate';
import { TodoProvider } from './TodoContext';

function App() {
  return (
    <TodoProvider>
      <GlobalStyle />
      <TodoTemplate> 
        {/* 안녕  */}
        <TodoHead />
        <TodoList />
        <TodoCreate />
      </TodoTemplate>
    </TodoProvider>
  );
}

const GlobalStyle = createGlobalStyle`
  body {
    background: #e9ecef;
  }
` 

export default App;