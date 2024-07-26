import React from 'react';
import styled from 'styled-components';
import TodoItem from './TodoItem';
import { useTodoState } from '../TodoContext';

const TodoList = () => {
    const todos = useTodoState();
    return (
        <TodoListBlock>
            {todos.map(todo=>(
                <TodoItem 
                    key={todo.id}
                    id={todo.id}
                    text={todo.text}
                    done={todo.done}
                />
            ))}
            {/* <TodoItem text='프로젝트 생성하기' done={true} />          
            <TodoItem text='컴포넌트 스타일링 하기' done={true} />          
            <TodoItem text='Context 만들기' done={false} />          
            <TodoItem text='기능 구현하기' done={false} />           */}
        </TodoListBlock>
    );
};


const TodoListBlock = styled.div`
    flex: 1; // flex: 1 스타일을 설정함으로써 자신이 차지 할 수 있는 영역을 꽉 채우도록 설정.+ 이게 잘 작동했는지 확인하기 위하여 임시적으로 회색 배경을 설정
    padding: 20px 32px;
    padding-bottom: 48px;
    overflow-y:auto;
    // background: gray;
`;

export default TodoList;