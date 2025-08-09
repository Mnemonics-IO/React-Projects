import MovieCard from "../movie-card"
import { useState } from "react"
function Home(){
    const [searchQuery, setSearchQuery] = useState<string>("");
    const HandleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        alert(searchQuery)
    }
    const Movies = [
        {   
            id:1,
            title: "The Walking Dead",
            release_date: "2012",
            url: "http://localhost:5176/"
        },
        {   
            id:2,
            title: "The Walking Dead Season 2",
            release_date: "2012",
            url: "http://localhost:5176/"
        },
        {
            id:3,
            title:"The Walking Dead Season 3",
            release_date: "2012",
            url: "http://localhost:5176/"
        },
        {
            id:4,
            title:"The Walking Dead Season 4",
            release_date: "2012",
            url: "http://localhost:5176/"

        }
    ]

    return(
        <div className="home">
            <form onSubmit={HandleSearch} className="search">

                <input 
                    type="text" 
                    placeholder="Search for a movie"
                    className="Search-Input" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)} />


                <button  type="submit" className="search-btn">Search</button>   

            </form>
            <div className="movies-grid">
                {Movies.map((movie) => (
                    (
                        <MovieCard movie={movie} key={movie.id} />
                    )
                ))}
            </div>
        </div>
    )
}
export default Home;
