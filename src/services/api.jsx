import axios from "axios";

// bASE DA url: https://api.themoviedb.org/3/
// URL DA API: https://api.themoviedb.org/3/movie/now_playing?api_key=fbd0a3ec93c6a7ba1bb13581372fab15&language=pt-BR
const api = axios.create({
    baseURL: "https://api.themoviedb.org/3/"
});

export default api;