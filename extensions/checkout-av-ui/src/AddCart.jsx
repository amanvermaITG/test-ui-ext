import React, { useState, useEffect } from "react";
import {
  reactExtension,
  Button,
  Text,
  useApi,
  useApplyCartLinesChange,
  useApplyAttributeChange,
  useInstructions,
  useCartLineTarget,
  InlineLayout,
  View,
  Stepper,
  Spinner,
  BlockLayout
} from "@shopify/ui-extensions-react/checkout";
import { ProductThumbnail } from "@shopify/ui-extensions/checkout";

// Choose an extension target
export default reactExtension("purchase.checkout.reductions.render-before", () => (
  <AddCart />
));

function AddCart() {
  const changeCartLine = useApplyCartLinesChange();
  console.log(changeCartLine)
  const { extension, query } = useApi();
  const instructions = useInstructions();
  // const applyAttributeChange = useApplyAttributeChange();
  const [productData, setProductData] = useState(null);
  const [loader, setLoader] = useState(false);
  // const { merchandise: {title},quantity,id } = useCartLineTarget();
  const [productQty, setProductQty] = useState(1);
  useEffect(() => {
    async function getData() {
      setLoader(true);
      const product = await query(`query {
            product(id: "gid://shopify/Product/9582966440233") {
              title
              id    
               featuredImage {
                    url
               }
               
            }
          }`)

      console.log("product---->", product)
      setProductData(product.data)
      console.log("productData-->", productData);
      setLoader(false);
    }
    getData()
  }, [])

  function addCartlines(newQty) {
    changeCartLine({ merchandiseId: "gid://shopify/ProductVariant/49624685838633", quantity: newQty, type: 'addCartLine' });
  }

  return (

    <>
      {loader ? <BlockLayout rows={['fill']}  blockAlignment="center">
          <View border="base" padding="base" >
              <Spinner />
          </View>
      </BlockLayout> :
        <InlineLayout border="base" columns={['15%', '30%', '30%', '25%']} blockAlignment="center">
          <View padding="base">
            <ProductThumbnail source={productData?.product.featuredImage.url}></ProductThumbnail>
          </View>
          <View padding="base">
            <Text>{productData?.product.title}</Text>
          </View>
          <View padding="base">
            <Stepper label="Quantity" value={productQty} onChange={(newValue) => {
              setProductQty(newValue)
            }} />
          </View>
          <View padding="base">
            <Button onPress={() => addCartlines(productQty)} appearance="monochrome">
              Add To Cart
            </Button>
          </View>
        </InlineLayout>
      }
    </>
  );
}
