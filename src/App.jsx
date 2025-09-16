import Counter from './counter';
import batsMan from './batsman';
import './App.css'

function App() {

  function handleClick() {
    alert('i am clicked')
  }

  // arrow function 
  const handleClick3 = () => {
    alert('i am handleClick3')
  }
  const handleAdds = (num) => {
    const newnum = num + 5;
    alert(newnum);
  }

  return (
    <>
      <h1>Vite + React</h1>
      <batsMan></batsMan>
      <Counter></Counter>

      <button onClick={handleClick}>click me</button>
      <button onClick={handleClick3}>i am 3</button>
      <button onClick={() => { alert("i am 4") }}>i am 4</button>
      <button onClick={() => handleAdds(7)}>new num</button>
    </>
  )
}

export default App
