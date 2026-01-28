import './App.css'
import Admin from './ui/Admin/Admin'
import Card from './ui/Card'
import User from './ui/User/User'
import ProductCard from './ui/ProductCard'
import { Button, Input } from 'antd'
import { useState } from 'react'

function App() {

  const users = ['Lidia', 'Kuma h', 'Rory']

  const cards = [
    { id: 1, title: 'Title 1', text: 'Lorem ipsum dolor sit amet...' },
    { id: 2, title: 'Title 2', text: 'Lorem ipsum dolor sit amet...' },
  ]

  const products = [
    { id: 1, name_product: 'Laptop', price: 1200 },
    { id: 2, name_product: 'Phone', price: 800 },
    { id: 3, name_product: 'Monitor', price: 400 },
  ]

  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  return (
    <>
      {/* Cards */}
      <div className="grid grid-cols-3 gap-4">
        {cards.map(card => (
          <Card key={card.id} card={card} />
        ))}
      </div>

      {/* Users */}
      <div>
        {users.map((user, idx) => (
          <h2 key={idx} className="text-center text-xl">
            #Name: {user}
          </h2>
        ))}
      </div>

      {/* Products ✅ */}
      <div className="grid grid-cols-3 gap-6 my-10">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <User />
      <Admin />

      {/* Ant Design + Tailwind */}
      <div className="max-w-md mx-auto my-10 p-6 border rounded-xl">
        <Input
          placeholder="Введите текст (больше 10 символов)"
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            setError('')
          }}
        />

        <Button
          type="primary"
          className="mt-4 w-full"
          onClick={() => {
            if (value.length <= 10) {
              setError('Ошибка! Текст должен быть больше 10 символов')
            } else {
              alert(value)
            }
          }}
        >
          Отправить
        </Button>

        {error && (
          <p className="text-red-500 mt-2 text-center">
            {error}
          </p>
        )}
      </div>
    </>
  )
}

export default App