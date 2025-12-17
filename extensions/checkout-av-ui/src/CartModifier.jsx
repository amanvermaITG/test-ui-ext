// import React, { useState } from "react";
// import {
//   reactExtension,
//   Button,
//   TextField,
//   InlineLayout,
//   useCartLineTarget,
//   useApplyCartLinesChange,
//   useApplyAttributeChange,
//   Banner,
// } from "@shopify/ui-extensions-react/checkout";

// export default reactExtension("purchase.checkout.cart-line-item.render-after", () => (
//   <CustomQuantityUpdater />
// ));

// function CustomQuantityUpdater() {
//   const { merchandise: { title }, quantity, id } = useCartLineTarget(); // Cart line data
//   const [productQty, setProductQty] = useState(quantity); 
//   const [error, setError] = useState(null); 
//   const applyCartChange = useApplyCartLinesChange(); 
//   const applyAttributeChange = useApplyAttributeChange();

//   // Update the badge attribute
//   const updateBadge = async (newQty) => {
//     try {
//       const badgeValue = `Quantity: ${newQty}`; 
//       const result = await applyAttributeChange([
//         { type: "updateAttribute", key: "badge", value: badgeValue }, 
//       ]);

//       if (!result) {
//         throw new Error("Failed to apply attribute change");
//       }
//       console.log("Badge updated:", badgeValue);
//     } catch (err) {
//       setError(err.message);
//       console.error("Error updating badge:", err);
//     }
//   };

//   const updateProductQty = async (newQty) => {
//     if (newQty < 1) return; 
//     setProductQty(newQty);

//     try {
//       const result = await applyCartChange([{ id, quantity: newQty, type: "updateCartLine" }]);
//       if (!result) {
//         throw new Error("Failed to update cart line");
//       }
//       console.log("Quantity updated:", newQty);
//       await updateBadge(newQty); 
//     } catch (err) {
//       setError(err.message);
//       console.error("Error updating quantity:", err);
//     }
//   };

//   return (
//     <InlineLayout spacing="extraLoose" blockAlignment="center">
//       {error && <Banner status="critical">{error}</Banner>}
//       <Button kind="secondary" disabled>
//         {title}
//       </Button>
//       <Button
//         kind="secondary"
//         onPress={() => updateProductQty(productQty - 1)} 
//       >
//         -
//       </Button>
//       <TextField
//         type="number"
//         value={String(productQty)}
//         onChange={(value) => {
//           const newQty = parseInt(value, 10) || 1;
//           updateProductQty(newQty);
//         }}
//       />

//       <Button
//         kind="secondary"
//         onPress={() => updateProductQty(productQty + 1)} 
//       >
//         +
//       </Button>
//     </InlineLayout>
//   );
// }
