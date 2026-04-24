import { useState } from 'react'

function ItemForm({ setItems }) {
  const [formData, setFormData] = useState({ name: '', description: '', price: '' })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch('http://localhost:5000/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      const newItem = await res.json()
      setItems(prev => [...prev, newItem])
      setFormData({ name: '', description: '', price: '' })
    } catch (err) {
      console.error('Error adding item:', err)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input 
          name="name" 
          placeholder="Item Name" 
          value={formData.name} 
          onChange={handleChange} 
          required 
        />
      </div>
      <div>
        <input 
          name="description" 
          placeholder="Description" 
          value={formData.description} 
          onChange={handleChange} 
          required 
        />
      </div>
      <div>
        <input 
          name="price" 
          placeholder="Price" 
          type="number" 
          step="0.01"
          value={formData.price} 
          onChange={handleChange} 
          required 
        />
      </div>
      <button type="submit">Add Item</button>
    </form>
  )
}

export default ItemForm
