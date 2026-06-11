import react from 'react'
import './style.css'

function App() {
  const [count, setCount] = react.useState(0);

  const plus = () => {
    if (count < 10) {
      setCount(count + 1);
    }
  };

  const mines = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  // const Buton 

  return (
    <div className="grid grid-cols-3 border justify-center items-center w-full h-screen gap-4 p-10 m-auto">
      <button 
        onClick={mines}
        className="self-center h-[20%] bg-red-500 text-white rounded-[999px] text-[100px] disabled:opacity-50"
        disabled={count === 0}
      >-</button>

      <span className="text-center text-[150px] font-bold">{count}</span>

      <button  
        onClick={plus}
        className="self-center h-[20%] bg-blue-500 text-white rounded-[999px] text-[100px] disabled:opacity-50"
        disabled={count === 10}
      >+</button>
    </div>
  )
}

export default App