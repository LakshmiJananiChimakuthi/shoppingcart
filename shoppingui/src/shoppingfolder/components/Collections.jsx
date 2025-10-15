import React from 'react'

const Collections = (props) => {
  const{title,image1,image2,image3,image4,image5,image6,price1,price2,price3,price4,price5,price6}=props.gentsFashion
  return (
    <div className='collectionSection'><h2>{title}</h2>
    <div className='menImages'>
      <img src={image1} alt='img1'/>
      <p>{price1}</p>
      <img src={image2} alt='img2'/>  
      <p>{price2}</p>
      <img src={image3} alt='img3'/>
      <p>{price3}</p>
      <img src={image4} alt='img4'/>  
      <p>{price4}</p>
      <img src={image5} alt='img5'/>
      <p>{price5}</p>
      <img src={image6} alt='img6'/>  
      <p>{price6}</p>
    </div>
    </div>

  )
}

export default Collections