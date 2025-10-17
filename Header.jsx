import{ Link } from "react-router-dom"

export default function Header(){
    return(
        <div className="header">
            <Link to="home">Home</Link>
            <Link to="contact">Contact</Link>
        </div>

    );
}