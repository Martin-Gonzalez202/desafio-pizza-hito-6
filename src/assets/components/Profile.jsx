import { Button } from "react-bootstrap";

const Profile = () =>{
    return(
        <>
            <div className="profile">
                <h3>Correo ingresado: </h3>
                <p>example@gmail.com </p>
                <Button variant="outline-light">Cerrar sesión </Button>
            </div>
        </>
    );
};
export default Profile

