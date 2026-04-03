import { useContext } from "react";
import { Button } from "react-bootstrap"
import { PizzaContext } from "../context/PizzaContext";
//import { pizzaCart} from "../js/pizzas"
//import { useState } from "react"


const Cart = () => {
    
    const {cart, disminuirContador, aumentarContador, calcularTotal} = useContext(PizzaContext);
    return (
        <>  
            <div className="alineando-cart">
                <h2>Detalles del pedido: </h2>
                <ul className="carrito">
                    {cart.map(pizzaList=> <li className="list-card" key={pizzaList.id}>
                        <div className="cart-group">
                            <img className="img-cart" src={pizzaList.img} alt={pizzaList.name}/>
                            <p>{pizzaList.name} </p>
                        </div>
                        <div className="cart-group">
                            <p>${pizzaList.price.toLocaleString('es-CL')} </p>
                            <Button variant="outline-danger" onClick={() => disminuirContador(pizzaList)}> - </Button>
                            <p>{pizzaList.count} </p>
                            <Button variant="outline-primary" onClick={() => aumentarContador(pizzaList)}> + </Button>
                        </div>
                    </li>)} 
                </ul>
                <div>
                        <h3>Total a pagar: ${calcularTotal().toLocaleString('es-CL')}</h3>
                </div>
                <Button className="button-cart-pagar" variant="dark" >Pagar </Button>
            </div>
        </>
    );
};
export default Cart