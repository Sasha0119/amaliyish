import './App.css';
import { Head } from "./header"
import { Foot } from "./footer"
import { Sal } from "./Salom"
import { useState } from 'react';
import { Card } from './Card'
import { Style } from './MyButton';

function App() {

  const [gap, setgap] = useState("Salom")

  function gaplar() {
    setgap(gap === "Salom" ? "Hayr" : "Salom")
  }

  const [to, setTo] = useState([
    { id: 1, name: "olma" },
    { id: 2, name: "uzum" },
    { id: 3, name: "olcha" },
    { id: 4, name: "banan" },
  ])

  function del(id) {
    setTo(to.filter(item => item.id !== id))
  }

  const student = [
    { ism: "Ali", yosh: 16 },
    { ism: "Laylo", yosh: 17 },
    { ism: "Sardor", yosh: 16 }
  ]

  return (
    <div className="App">
      <h1>React ga xush kelibsiz!</h1>

      <Head />
      <Foot />

      <Sal name="Ali" />
      <Sal name="Vali" />
      <Sal name="Sami" />

      <p>{gap}</p>
      <button onClick={gaplar}>bos</button>

      {to.map(item => (
        <div key={item.id}>
          {item.name}
          <button onClick={() => del(item.id)}>Delete</button>
        </div>
      ))}

      <Card title="Amaliy ish" />
      <Card img="Rasm" />
      <Card text="Matn" />

      <Style color="red" />
      <Style text="qizil" />

      {student.map(s => (
        <p key={s.ism}>{s.ism}, {s.yosh}</p>
      ))}
    </div>
  );
}

export default App;
