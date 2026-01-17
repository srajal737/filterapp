import React from 'react'
import Cards from './Cards'
import { useState } from 'react';
const Cardbody = (props) => {
  let data = props.data;
  let category = props.category;
  let mainarr = [];
  if(category==='All'){
    Object.values(data).forEach((e) => {
    e.forEach((obj)=>{
      mainarr.push(obj);
    })
    });
  }
  else{
    mainarr = data[category];
  }
  const [likedcourses , setlikedcourse] = useState([]);
  const[expand , setexpand] = useState(false);

 
  return (
    <div className='relative flex mx-auto my-0 flex-wrap max-w-[90vw] w-225 gap-3 mt-6'>
      {
        mainarr.map((obj)=><Cards key={obj.id} id={obj.id} title={obj.title} desc = {obj.description} url={obj.image.url} alt={obj.image.alt} likedcourses={likedcourses} setlikedcourse={setlikedcourse}/>)
      }
    </div>
  )
}

export default Cardbody