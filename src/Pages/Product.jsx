import React, { useContext } from 'react'
import { ShopContext } from '../Contex/ShopContext'
import { useParams } from 'react-router-dom';
import Breadcrum from '../Components/Breadcrum/Breadcrum';
import Productdisplay from '../Components/ProductDisplay/Productdisplay';
import Descriptionbox from '../Components/Descriptionbox/Descriptionbox';
import Relatedproduct from '../Components/RelatedProduct/Relatedproduct';

const Product = () => {
  const {all_product} = useContext(ShopContext);
  const {productID} = useParams();
  const product = all_product.find((e)=>e.id === Number(productID))
  return (
    <div>
      <Breadcrum product={product}/>
      <Productdisplay product={product}/>
      <Descriptionbox/>
      <Relatedproduct/>
    </div>
  )
}

export default Product