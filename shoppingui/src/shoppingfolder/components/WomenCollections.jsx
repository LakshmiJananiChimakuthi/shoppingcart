import React from 'react'

const WomenCollections = (props) => {
        const{title,image1,image2,image3,image4,image5,image6,price1,price2,price3,price4,price5,price6}=props.ladiesFashion
  return (
    <div className='collectionSection'>
        <div className='bannerBox'>
        <img src="assets/LadiesBanner.gif" alt="error loading image"></img>
    </div>
      <h2>{title}</h2>
      <div className='ladiesImages'>
        <div className='item'>
          <img src={image1} alt='img1' />
          <p>{price1}</p>
        </div>
        <div className='item'>
          <img src={image2} alt='img2' />
          <p>{price2}</p>
        </div>
        <div className='item'>
          <img src={image3} alt='img3' />
          <p>{price3}</p>
        </div>
        <div className='item'>
          <img src={image4} alt='img4' />
          <p>{price4}</p>
        </div>
        <div className='item'>
          <img src={image5} alt='img5' />
          <p>{price5}</p>
        </div>
        <div className='item'>
          <img src={image6} alt='img6' />
          <p>{price6}</p>
        </div>
      </div>
    </div>
  )
}
export default WomenCollections