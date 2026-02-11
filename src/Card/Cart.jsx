import React from 'react'

const Cart = () => {
  return (
    <div>
        <section id="cart" className="section-p1 " >
            <table width="100%">
                <thead>
                    <tr>
                        <td>Remove</td>
                        <td>Imag</td>
                        <td>Product</td>
                        <td>Price</td>
                        <td>Quantity</td>
                        <td>SubTotal</td>
                    </tr>
                </thead>

                <tbody>
                    <tr>
                        <td><a href="#"><i className="far fa-times-circle"></i></a></td>
                        <td><img src="/src/assets/img/products/f1.jpg" alt="" /></td>
                        <td>Cartoon Astrount T-Shirt</td>
                        <td>$118.19</td>
                        <td><input type="number" value='1' /></td>
                        <td>$118.19</td>

                    </tr>

                    
                    <tr>
                        <td><a href="#"><i className="far fa-times-circle"></i></a></td>
                        <td><img src="/src/assets/img/products/f2.jpg" alt="" /></td>
                        <td>Cartoon Astrount T-Shirt</td>
                        <td>$118.19</td>
                        <td><input type="number" value='1' /></td>
                        <td>$118.19</td>

                    </tr>


                    
                    <tr>
                        <td><a href="#"><i className="far fa-times-circle"></i></a></td>
                        <td><img src="/src/assets/img/products/f3.jpg" alt="" /></td>
                        <td>Cartoon Astrount T-Shirt</td>
                        <td>$118.19</td>
                        <td><input type="number" value='1' /></td>
                        <td>$118.19</td>

                    </tr>


                </tbody>
            </table>

        </section>
    </div>
  )
}

export default Cart