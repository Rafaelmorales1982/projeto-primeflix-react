
import { useState, useEffect } from "react";
import api from "../../services/api";
// Link para consumir API de filmes: https://api.themoviedb.org/3/movie/popular?api_key=YOUR_API_KEY&language=pt-BR&page=1
// https://api.themoviedb.org/3/movie/now_playing?api_key=fbd0a3ec93c6a7ba1bb13581372fab15&language=pt-BR

export default function Home() {
    const [filmes, setFilmes] = useState([]);

    useEffect(()=>{
        async function loadFilmes(){
            const response = await api.get("movie/now_playing", {
                params: {
                    api_key: "fbd0a3ec93c6a7ba1bb13581372fab15",
                    language: "pt-BR",
                    page: 1,
                }
            });

            //console.log(response.data.results.slice(0, 10));
            setFilmes(response.data.results.slice(0, 10));
        }

        loadFilmes();
    },[]);

    return (
        <>
            <div className="container">
                <div className="lista-filme">
                    {
                        filmes.map((filme)=>{
                        return(
                        <article key={filme.id}>
                            <strong>{filme.title}</strong>
                        </article>
                        )
                        })
                    }

                </div>
                
            </div>
        </>
    )
}
