import { useReducer, useRef } from 'react'
import './App.css'


function reducer(state, action) {

  switch (action.type) {
    case 'increment':
      return state + 1;
    case 'decrement':
      return state - 1;
    case 'addition':
      return state + action.payload;
    case 'subtraction':
      return state - action.payload;
    case 'multiplication':
      return state * action.payload;
    case 'division':
      return action.payload != 0 ? state / action.payload : state;



    default:
      return 0;

  }
}



function App() {
  const [state, dispatch] = useReducer(reducer, 0);
  const inputRef = useRef(null);


  return (
    <>
      <h1>Count : {state}</h1>
      <input type="number" ref={inputRef} required />
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'addition', payload: Number(inputRef.current.value) })}>Add</button>
      <button onClick={() => dispatch({ type: 'subtraction', payload: Number(inputRef.current.value) })}>Sub</button>
      <button onClick={() => dispatch({ type: 'multiplication', payload: Number(inputRef.current.value) })}>Mul</button>
      <button onClick={() => dispatch({ type: 'division', payload: Number(inputRef.current.value) })}>Div</button>

      <button onClick={() => {
        dispatch({ type: 'reset' })
        inputRef.current.value = "";
      }}>Reset</button>



    </>
  )
}

export default App
