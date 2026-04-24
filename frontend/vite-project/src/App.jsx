import ItemForm from './components/ItemForm'
import ItemList from './components/ItemList'
import { useState } from 'react'

function App() {
  const [items, setItems] = useState([])

  return (
    <div className="App">
      <h1>Item Management</h1>
      <ItemForm setItems={setItems} />
      <ItemList items={items} />
    </div>
  )
}

export default App