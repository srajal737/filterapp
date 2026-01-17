import React from 'react'

const Navbar = (props) => {
  let navbardata = props.navbardata;
  let setcategory = props.setcategory;
  let category = props.category;
  function handleclick(title){
    setcategory(title);
    console.log(category);
  }
  return (
    <div className='flex flex-col gap-3 md:flex-row md:justify-evenly mx-auto my-0 flex-wrap max-w-[90vw] w-225  mt-7'>
    {
      navbardata.map((obj)=>
      <button key={obj.id} onClick={()=>handleclick(obj.title)}
        className={`bg-[#181818] p-3 rounded-md text-white font-bold cursor-pointer ${(obj.title===category)?"opacity-100 border-2 border-green":"opacity-90 "}`}
      >{obj.title}</button>
      )
    }
    </div>
  )
}

export default Navbar