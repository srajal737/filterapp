import React from 'react'
import { navbardata , apiurl } from './components/data'
import { useState,useEffect } from 'react'
import Navbar from './components/Navbar'
import Cardbody from './components/Cardbody'
import Loader from './components/Loader'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
const App = () => {
  const [data , setdata] = useState([]);//don't use null vvvv important and when data is fetched it is replaced by an object
  const [loading , setloading] = useState(true);
  async function getdata(){
    setloading(true);
    try{
      let response = await fetch(apiurl);
      let output = await response.json();
      setdata(output.data);
    }
    catch(err){
      toast.error("something went wrong")
    }
    setloading(false);
  }

  useEffect(()=>{
    getdata();
  },[])

  const [category , setcategory] = useState("All");
  
  return (
    <div className='bg-[#6082B6] min-h-screen h-auto '>
      <ToastContainer/>
      <h1 className='text-center bg-blue-950 text-3xl font-extrabold p-5 text-white'>TOP COURSES</h1>
      <Navbar navbardata={navbardata} setcategory={setcategory} category={category}/>
      {(loading)?<Loader/> : <Cardbody data={data} category={category}/>}
    </div>
  )
}

export default App