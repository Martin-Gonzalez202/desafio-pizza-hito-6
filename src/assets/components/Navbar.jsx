import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { PizzaContext } from '../context/PizzaContext';

const Navbar = () =>{
    const token = false;
    const {calcularTotal} = useContext(PizzaContext);
    const total = calcularTotal();
    return(
        <>
            <div className="navbar">           
                <div className='botones-izquierda'>
                    <h2>"Pizzería Mamma Mia"</h2>
                    <Button variant="outline-light">
                        <Link className='link-navbar'
                        to="/"
                        >
                        Home    
                        </Link>
                    </Button>
                    {token == false ?(
                        <>
                            <Button variant="outline-light">
                                <Link className='link-navbar'
                                to="/login"
                                >
                                Login   
                                </Link>     
                            </Button>
                            <Button variant="outline-light">
                                <Link className='link-navbar'
                                to="/register"
                                >
                                Register  
                                </Link> 
                            </Button>
                        </>
                    ):(
                        <>
                            <Button variant="outline-light">
                                <Link className='link-navbar'
                                to="/profile"
                                >
                                Profile
                                </Link>   
                            </Button>
                            <Button variant="outline-light">Logout</Button>
                        </>
                    )
                    }
                </div>
                <Button className='boton-total' variant='outline-info'>
                <Link className='link-navbar'
                    to="/cart"
                    >
                    Total: ${total.toLocaleString()}
                    </Link> 
                </Button>
            </div>
        </>
    );
};

export default Navbar;