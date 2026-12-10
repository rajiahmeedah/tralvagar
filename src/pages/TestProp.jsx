// import React from 'react'

// const TestProp = (props) => {
//     const name = props.name;
//     const email = props.email
//   return (
//     <>
//       <h1>Hello {name}  </h1>
//       <p>Please confirm that <span className='text-danger'>{email}</span> is your actual email account </p>
//     </>

//   )
// }

// export default TestProp

import React from 'react';

const TestProp = (props) => {
  const { name, email, phone } = props;
  return (
    <>
      <h1>Hello {name}</h1>
      <p>Please confirm that <span className='text-danger'>{email}</span> is your actual email account</p>
      <p>you can call this number <span className='text-danger'>{phone}</span> to make enquiries </p>
    </>
  );
};

export default TestProp;
