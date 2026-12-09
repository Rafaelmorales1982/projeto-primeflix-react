
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

export default function Filme() {
const { id } = useParams();
const [filmes, setFilmes] = useState({});
const [loading, setLoading] = useState(true);

useEffect(() => {
    async function loadFilme() {
        await api.get(`/movie/${id}`, {
            params: {
                api_key: "fbd0a3ec93c6a7ba1bb13581372fab15",
                language: "pt-BR",
            }
        })
        .then((Response)=>{
            console.log(Response.data);
            setFilmes(Response.data);
            setLoading(false);
        })
        .catch(()=>{
            console.log("Filme não encontrado")
        })
    }

    loadFilme();

    return () =>{
        console.log("Componente foi desmontado");
    }
}, []);

if(loading){
    return(
        <>
            <div className="filme-info">
                <h1>Carregando detalhes....</h1>
            </div>
        </>
    )
}


    return (
        <>
            <div>
                <h1>Acessando o filme: {id}</h1>
            </div>
        </>
    )
}
