import { useEffect, useState } from 'react'

function ItemList({ items }) {
  const [itemList, setItemList] = useState([])

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/items')
      const data = await res.json()
      setItemList(data)
    } catch (err) {
      console.error('Error fetching items:', err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/items/${id}`, {
        method: 'DELETE'
      })
      setItemList(itemList.filter(item => item._id !== id))
    } catch (err) {
      console.error('Error deleting item:', err)
    }
  }

  return (
    <div>
      <h2>Items List</h2>
      {itemList.length === 0 ? (
        <p>No items yet. Add one to get started!</p>
      ) : (
        <ul>
          {itemList.map(item => (
            <li key={item._id}>
              <strong>{item.name}</strong> - ${item.price}
              <p>{item.description}</p>
              <button onClick={() => handleDelete(item._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ItemList
