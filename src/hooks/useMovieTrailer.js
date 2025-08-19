import { useEffect} from "react";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch} from "react-redux";
import { addTrailerVideo } from "../utils/moviesSlice";

//fetching the trailer video and updating the store with trialer video data
const useMovieTrailer = (movieId) => {
    const dispatch = useDispatch();
    //we can also use our movieSlice to store trailer instead of below line
    //const [trailerId, setTrailerId] = useState(null);
    const getMovieVideos = async () => {
      const data = await fetch(
        "https://api.themoviedb.org/3/movie/"+movieId+"/videos?language=en-US",
        API_OPTIONS
      );
      const json = await data.json();
      console.log(json);
  
      const filterData = json.results.filter((video) => video.type == "Trailer");
      const trailer = filterData.length ? filterData[0] : json.results[0];
  //const trailer = filterData[0]
      console.log(trailer);
      //    setTrailerId(trailer.id);
      dispatch(addTrailerVideo(trailer));
    };
    useEffect(() => {
      getMovieVideos();
    }, []);
}

export default useMovieTrailer

