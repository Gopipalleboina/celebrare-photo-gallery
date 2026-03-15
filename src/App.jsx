import { useEffect,useState,useReducer,useCallback,useMemo} from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
function favouritesreducer(state,action){
  switch(action.type){
    case "TOGGLE_FAV":
      const exists=state.find((item)=>item.id===action.payload.id);

      if(exists) {
        return state.filter((item)=>item.id!==action.payload.id);
      }
      else{
        return[...state,action.payload];
      }
      default:
        return state;
  }
}
function App() {
  const{photos,loading,error}=useFetchPhotos();
  const[search,setsearch]=useState("");
  const [favourites,dispatch]=useReducer(
    favouritesreducer,
    [],
    ()=>{
      const saved=localStorage.getItem("favourites");
      return saved?JSON.parse(saved):[];
    }
  );
  useEffect(()=>{
    localStorage.setItem("favourites",JSON.stringify(favourites));
  },[favourites]);
  const handlesearch=useCallback((e)=>{
    setsearch(e.target.value);
  },[]);
  const filteredphotos=useMemo(()=>{
    return photos.filter((photo)=>
    photo.author.toLowerCase().includes(search.toLowerCase()));
  },[photos,search]);
  if(loading) return <h2 className="text-center mt-10">Loading...</h2>;
  if(error) return <h2 className="text-center text-red-500 mt-10">{error}</h2>
  
  
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
        Photo Gallery
      </h1>
      <input type="text" placeholder="search by author..." value={search} onChange={handlesearch} className="w-full max-w-md mx-auto black border border-gray-300 rounded-lg p-3 mb-8 focus:outline-none focus:ring-2 focus:ring-gray-400"/>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredphotos.map((photo)=>(
          <div key={photo.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transistion">
            <img
            src={photo.download_url}
            alt={photo.author}
            className="w-full h-48 object-cover"/>
            <div className="p-4 flex justify-between items-center">
            <p className="text-gray-700 font-medium">{photo.author}</p>
            </div>
            <button
             onClick={()=>
              dispatch({type:"TOGGLE_FAV",payload:photo})
             }
             className="text-2xl">
               {favourites.find((item)=> item.id === photo.id)?"❤️":"🤍"}
             </button>
          </div>
        ))}
      
      </div>
    </div>
  );
}

export default App;