import { useEffect,useState } from "react";
function useFetchPhotos(){
   const[photos,setphotos]=useState([]);
   const[loading,setloading]=useState(true);
   const[error,seterror]=useState(null);
   useEffect(()=>{
    fetch("https://picsum.photos/v2/list?limit=30")
    .then((res)=>res.json())
    .then((data)=>{
      setphotos(data);
      setloading(false);
    })
    .catch((err)=>{
      seterror("failed to fetch photos");
      setloading(false);
    })
  },[]);
  return {photos,loading,error};
}
export default useFetchPhotos;