import React,{useReducer, createContext, useContext, useRef} from 'react';

const initialTodos = [
    {
      id: 1,
      text: '프로젝트 생성하기',
      done: true
    },
    {
      id: 2,
      text: '컴포넌트 스타일링하기',
      done: true
    },
    {
      id: 3,
      text: 'Context 만들기',
      done: false
    },
    {
      id: 4,
      text: '기능 구현하기',
      done: false
    }
  ];
  
// 리듀서 만들기
const todoReducer= (state,action) => {
    // TODO: 
    switch (action.type) {
        case 'CREATE':
            return state.concat(action.todo);
        case 'TOGGLE':
            return state.map(todo=> todo.id==action.id? {...todo, done: !todo.done} : todo);
        case 'REMOVE':
            return state.filter(todo=>todo.id !== action.id);
        default:
    }
};

// Context 만들기
const TodoStateContext = createContext(); // state를 위한 Context
const TodoDispatchContext = createContext(); // dispatch를 위한 Context
const TodoNextIdContext = createContext();  //nextId를 위한 Context -> nextId:새로운 항목을 추가 할 때 사용 할 고유 ID

export function TodoProvider({children}) {
    const [state,dispatch] = useReducer(todoReducer, initialTodos);
    const nextId = useRef(5);

    return (
        <TodoStateContext.Provider value={state}>
            <TodoDispatchContext.Provider value={dispatch}>
                <TodoNextIdContext.Provider value={nextId}>
                    {children}
                </TodoNextIdContext.Provider>
            </TodoDispatchContext.Provider>
        </TodoStateContext.Provider>
    );
}

// 커스텀 Hook 만들기 (useContext를 직접 사용하는 대신에 useContext를 사용하는 커스텀 훅을 만들어서 내보내주기)
export function useTodoState(){
    return useContext(TodoStateContext);
}

export function useTodoDispatch(){
    return useContext(TodoDispatchContext);
}

export function useTOdoNextId(){
    return useContext(TodoNextIdContext);
}