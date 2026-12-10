// import React from 'react'
// import { Im, Im2, Im3, Im4, Im5, Im6,} from '../assets'
// import TestProp from './TestProp'
// // import Button from '../component/Button'
// const Hero = () => {
//     const ImageGallery = [
//         {
//             id: 0, 
//             name: 'shoe all style',
//             price: "535.65",
//             photo: Im,
//             description: "Comfortable stylish shoe designed for everyday wear and durability."
//         },
//                 {
//             id: 1, 
//             name: 'shoe-Monochrome',
//             price: "65",
//             photo: Im2,
//             description: "Comfortable stylish shoe designed for everyday wear and durability."
//         },
//                 {
//             id: 2, 
//             name: 'shoe-All-Style-High',
//             price: "75",
//             photo: Im3,
//             description: "Comfortable stylish shoe designed for everyday wear and durability."
//         },
//                 {
//             id: 3, 
//             name: 'shoe-All-Style-Custom',
//             price: "535.65",
//             photo: Im4,
//             description: "Comfortable stylish shoe designed for everyday wear and durability."
//         },
//                 {
//             id: 4, 
//             name: 'shoe-Monochrome-2',
//             price: "535.65",
//             photo: Im5,
//             description: "Comfortable stylish shoe designed for everyday wear and durability."
//         },
//                 {
//             id: 5, 
//             name: 'shoe-Low-Top',
//             price: "535.65",
//             photo: Im6,
//             description: "Comfortable stylish shoe designed for everyday wear and durability."
//         },

//     ]

//     const showImage = ImageGallery.map((item)  =>  
//         <div className="col-md-4 mt-5" key={item.id}>
//             <div className='border rounded-3'>
//                             <div className="card-item-image">
//                 <img src={item.photo} alt="" className='w-100' />
//             </div>
//             <div className="card-item-body d-flex justify-content-between p-3">
//                 <p>{item.name} </p>
//                 <p>{item.price} </p>
//             </div>
//             <small className="d-block p-3">{item.description} </small>
//             </div>
//         </div>
//     ) 
//   return (
    
//     <>
//       <header>
        

//             <div className="p-5 text-center bg-image" style={{
//             backgroundImage: `url(${"https://mdbcdn.b-cdn.net/img/new/slides/041.webp"})`,
//             height: "400px"
//             }}>
//             <div className="mask" style={{backgroundColor: "rgba(0, 0, 0, 0.6)"}}>
//             <div className="d-flex justify-content-center align-items-center h-100">
//             <div className="text-white">
//             <h1 className="mb-3">Heading</h1>
//             <h4 className="mb-3">Subheading</h4>
//             {/* <Button 
//               text= "Call to Action"
//               styleType='success'
//               onClick={() => alert('saved')}
//             /> */}
//             <a data-mdb-ripple-init className="btn btn-outline-light btn-lg" href="#!" role="button">Call to action</a>
//             </div>
//             </div>
//             </div>
//             </div>
//             </header>
//       <div className="container">
//         <TestProp name="Enitan" email="enitan@gmail.com"/>
//               <div className="row my-5">
//         {showImage}
//       </div>
//       </div>

//     </>
//   )
// }

// export default Hero

import React from 'react';
import { Im, Im2, Im3, Im4, Im5, Im6 } from '../assets';
import TestProp from './TestProp';

const Hero = () => {
  const ImageGallery = [
    { id: 0,
      name: 'shoe all style', 
      price: "535.65", 
      photo: Im, 
      description: "Comfortable stylish shoe designed for everyday wear and durability." 
    },
    { id: 1, 
      name: 'shoe-Monochrome', 
      price: "65", 
      photo: Im2, 
      description: "Comfortable stylish shoe designed for everyday wear and durability." 
    },
    { id: 2, 
      name: 'shoe-All-Style-High', 
      price: "75", 
      photo: Im3, 
      description: "Comfortable stylish shoe designed for everyday wear and durability." 
    },
    { id: 3,
      name: 'shoe-All-Style-Custom', 
      price: "535.65", 
      photo: Im4, 
      description: "Comfortable stylish shoe designed for everyday wear and durability." 
    },
    { id: 4, 
      name: 'shoe-Monochrome-2', 
      price: "535.65", 
      photo: Im5, 
      description: "Comfortable stylish shoe designed for everyday wear and durability." 
    },
    { id: 5,
      name: 'shoe-Low-Top', 
      price: "535.65", 
      photo: Im6, 
      description: "Comfortable stylish shoe designed for everyday wear and durability." 
    },
  ];

  const showImage = ImageGallery.map((item) => (
    <div className="col-md-4 mt-5" key={item.id}>
      <div className='border rounded-3'>
        <div className="card-item-image">
          <img src={item.photo} alt={item.name} className='w-100' />
        </div>
        <div className="card-item-body d-flex justify-content-between p-3">
          <p>{item.name}</p>
          <p>{item.price}</p>
        </div>
        <small className="d-block p-3">{item.description}</small>
      </div>
    </div>
  ));

  return (
    <>
      <header>
        <div className="p-5 text-center bg-image" style={{ backgroundImage: `url("https://mdbcdn.b-cdn.net/img/new/slides/041.webp")`, height: "400px" }}>
          <div className="mask" style={{ backgroundColor: "rgba(0, 0, 0, 0.6)" }}>
            <div className="d-flex justify-content-center align-items-center h-100">
              <div className="text-white">
                <h1 className="mb-3">Heading</h1>
                <h4 className="mb-3">Subheading</h4>
                <a className="btn btn-outline-light btn-lg" href="#!" role="button">Call to action</a>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container">
        <TestProp name="Enitan" email="enitan@gmail.com" />
        <div className="row my-5">{showImage}</div>
      </div>
    </>
  );
};

export default Hero;