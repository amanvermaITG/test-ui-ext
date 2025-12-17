import React, { useState, useEffect } from 'react';

import {
  reactExtension,
  Banner,
  BlockStack,
  Checkbox,
  Button,
  Text,
  useApi,
  useApplyAttributeChange,
  useInstructions,
  useTranslate,
  InlineLayout,
  View, 
  useCartLineTarget,
  useApplyCartLinesChange,
  Stepper,
} from "@shopify/ui-extensions-react/checkout";

// 1. Choose an extension target
export default reactExtension("purchase.checkout.cart-line-item.render-after", () => (
  <Extension />
));

function Extension() {
  const translate = useTranslate();
  const { extension } = useApi();
  const instructions = useInstructions();
  const applyAttributeChange = useApplyAttributeChange();


  // 2. Check instructions for feature availability, see https://shopify.dev/docs/api/checkout-ui-extensions/apis/cart-instructions for details
  if (!instructions.attributes.canUpdateAttributes) {
    // For checkouts such as draft order invoices, cart attributes may not be allowed
    // Consider rendering a fallback UI or nothing at all, if the feature is unavailable
    return (
      <Banner title="checkout-av-ui" status="warning">
        
        {translate("attributeChangesAreNotSupported")}
      </Banner>
    );
  }

  const { merchandise: {title},quantity,id } = useCartLineTarget();
  const [productQty, setProductQty] = useState(quantity);
  const applyChange = useApplyCartLinesChange();
  // console.log(merchandise);
  function updateProductQty(newQty,cartLineId){
    console.log('under function updateQty') 
    applyChange({id:cartLineId,quantity:newQty,type:'updateCartLine'})
  }

  // 3. Render a UI 
  return ( 
  <Stepper label="Quantity" value={productQty} onChange={(newValue)=>{
    setProductQty(newValue)
    updateProductQty(newValue,id)
  }} />
  
  );

}