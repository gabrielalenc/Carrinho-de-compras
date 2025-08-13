import React from 'react'
import { useState } from 'react'
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaCartPlus } from "react-icons/fa";
import { MdRemoveShoppingCart } from "react-icons/md";

function App() {

  const [itens, setItens] = useState(0)

  const AddCart = () => {
    setItens(itens + 1)
    alert('Produto adicionado ao carrinho !!')
  }

  const RemoveCart = () => {
    if (itens > 0) {
      setItens(itens - 1)
      alert('Produto removido do carrinho !!')
    } else {
      alert('Carrinho vazio !!')
    }
  }

  return (



    <div className="container mt-3">

      <ul className="nav justify-content-center">
        <li className="nav-link">
          <a className="nav-link active" href="#"> <AiOutlineShoppingCart className='text-dark' />
          <span className="badge bg-primary text-white">  {itens}</span> 
          </a>
        </li>
      </ul>
      <br />
      <h1 className="text-center">Ofertas de Vendas</h1>
      <br />
      <div className="card" style={{ width: '18rem' }}>
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTv54Caq63ItQ3LGRT0AzjnpnMcmJC-aMccg&s" className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">Audi R8</h5>
          <p className="card-text">AudiR8 de verdade, manda o dinheiro primeiro, para depois eu te enviar o carro.</p>
          <button className="btn btn-outline-success" onClick={AddCart}><FaCartPlus /> Adicionar ao Carrinho</button> <br />
          <br />
          <button className="btn btn-outline-danger" onClick={RemoveCart}><MdRemoveShoppingCart />Remover do Carrinho</button>
        </div>


      </div>

    </div>


  )
}

export default App
