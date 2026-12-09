
import { Link } from "react-router-dom";
import "./erro.css";
export default function Erro(){
    return (
        <>
        <div className="not-found">
            <h2>404</h2>
            <h1>Página não encontrada!</h1>
            <Link to={"/"}>Veja todos os filmes!</Link>
        </div>
        </>
    )
}