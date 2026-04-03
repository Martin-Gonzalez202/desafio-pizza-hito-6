import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import Navbar from './assets/components/Navbar';
import Home from './assets/pages/Home';
import Footer from'./assets/components/Footer';
import Register from './assets/pages/Register'
import Login from './assets/pages/Login';
import Cart from './assets/pages/Cart';
import Pizza from './assets/pages/Pizza';
import { Route, Routes } from 'react-router-dom';
import Profile from './assets/components/Profile';
import NotFound from './assets/components/NotFound';
import PizzaProvider from './assets/context/PizzaContext'

function App() {

  //const {cart, disminuirContador, aumentarContador, calcularTotal} = useContext(PizzaContext);

  return (
    <>
      <PizzaProvider>
        <Navbar/>
        <Routes>
          <Route
          path='/'
          element={<Home />}
          />  
          <Route
          path='/register'
          element={<Register />}
          />  
          <Route
          path='/login'
          element={<Login />}
          />  
          <Route
          path='/cart'
          element={<Cart />}
          />  
          <Route
          path='/pizza/p001'
          element={<Pizza />}
          />  
          <Route
          path='/profile'
          element={<Profile />}
          />  
          <Route
          path='/404'
          element={<NotFound />}
          />  
        </Routes>
        <Footer derechos="© 2021 - Pizzería Mamma Mia! - Todos los derechos reservados" />
      </PizzaProvider>
    </>
  );
};

export default App;
