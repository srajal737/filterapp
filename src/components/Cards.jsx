import React, { useState } from 'react'
import { FcLike } from "react-icons/fc";
import { FcLikePlaceholder } from "react-icons/fc";
import {toast} from 'react-toastify'
// https://react-icons.github.io/react-icons/search/#q=fclike   --->>to search icons
const Cards = (props) => {
  let title = props.title;
  let desc = props.desc;
  desc = `${(desc.length>170)?desc.substr(0,200):desc}...`;
  let url = props.url;
  let alt=props.alt;
  // const [like,setlike] = useState(false);  see this logic works but when going from one tab to another it disappears so storing like in array .
  // function switchfunc(){
  //  setlike(prev=>!prev);
  //   if(!like){
  //     toast.success("course is liked!!");
  //   }
  //   else{
  //     toast.warning("course is unliked");
  //   }
      
  // }


let likedcourses = props.likedcourses;
let setlikedcourse = props.setlikedcourse;
function handlelike(){
  if(likedcourses.includes(props.id)){
    setlikedcourse(likedcourses.filter((e)=>e!==props.id));
    toast.warning("removed from liked !!!");
  }
  else{
    if(likedcourses.length===0){
      setlikedcourse([props.id]);
    }
    else{
      setlikedcourse((prev)=>[...prev , props.id]);
    }
    toast.success("liked is added !!!")
  }
}


  return (
    <div className='lg:w-[32%] sm:w-[45%]  rounded-lg overflow-hidden text-white bg-[#000047]'>
      <div className='relative' >
        <img src={url} alt={alt} ></img>
        <div onClick={handlelike} className='absolute right-2 -bottom-1 bg-white rounded-full w-10 h-10 p-2 cursor-pointer'>
         {(likedcourses.includes(props.id))?<FcLike size='1.6rem' />:<FcLikePlaceholder size='1.6rem' />}
        </div>
      </div>
      <div className='p-2'>
        <p className='text-2xl leading-7 font-bold'>{title}</p>
        <p className="pt-2 leading-5 font-medium">{desc}</p>
      </div>
    </div>
  )
}

export default Cards
