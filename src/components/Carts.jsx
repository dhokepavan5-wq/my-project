import React from 'react'

const Carts = (props) => {
  const { info } = props

  return (
    <div className='structure'>
      {info.map((obj, index) => (
        <div className="container" key={index}>
          <img src={obj.img} className='img' alt="" />

          <div className="cart-info">
            <h1>{obj.head}</h1>
            <p>{obj.para}</p>
            <button>follow</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Carts