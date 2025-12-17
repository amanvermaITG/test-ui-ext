import React, { useState } from 'react';

import {
    reactExtension,
    useInstructions,
    useApplyNoteChange,
    TextField,
    useApplyMetafieldsChange,
    useApplyAttributeChange,
    useMetafield,
    Button,
    View,
    BlockStack,
} from "@shopify/ui-extensions-react/checkout";


export default reactExtension("purchase.checkout.block.render", () => (
    <OrderTask />
));

function OrderTask() {
    const applyNoteChange = useApplyNoteChange();
    const applyMetafieldChange = useApplyMetafieldsChange();
    const applyAttributeChange = useApplyAttributeChange();
    const instructions = useInstructions();
    
    const metafieldNamespace = "custom";
    const metafieldKey = "aman_order_details";
    const deliveryInstructions = useMetafield({
        namespace: metafieldNamespace,
        key: metafieldKey,
    });

    const [note, setNote] = useState("");
    const [metadata, setMetadata] = useState("");
    const [attr, setAttr] = useState("");


    const sendNote = (value) => {
        
        const date = new Date();
        let day = date.getDate();
        let month = date.getMonth() + 1;
        let year = date.getFullYear();
        let currentDate = `${day}-${month}-${year}`;
        let renederData = value + `\n Order Date: ${currentDate}`;
        setNote(value);
        if (instructions.notes.canUpdateNote) {
            try {
                applyNoteChange({
                    type: "updateNote",
                    note: renederData,
                });
                console.log("Cart updated with note:", renederData);
            } catch (error) {
                console.error("Error updating cart note:", error);
            }
        } else {
            console.warn("Cart notes cannot be updated.");
        }
    };

   
    const sendMetaData = (value) => {
        setMetadata(value);
        if (instructions?.metafields?.canSetCartMetafields) {
            try {        
                applyMetafieldChange({
                    type: "updateMetafield",   
                    namespace: metafieldNamespace,
                    key:metafieldKey,
                    value: value,
                    valueType: "string", 
                });
                console.log("Cart metafield updated with value:", value);
            } catch (err) {
                console.log("error updating metafield-->", err)
            }
        }
    }

    const sendAttr = (value) => {
        setAttr(value);
        if (instructions.attributes.canUpdateAttributes) {
            try {
                applyAttributeChange({
                    type: 'updateAttribute',
                    key: 'loyaltyPoints',
                    value: value,
                })
                console.log("Cart Attribute updated with value:", value);
            } catch (err) {
                console.log("error updating Attribute-->", err)
            }
        }
    }



    return (
        <>
            <BlockStack>
                <View >
                    <TextField
                        label="Cart Notes"
                        value={note}
                        onChange={(value) => sendNote(value)}
                        placeholder="Enter cart notes "
                        required
                    />
                </View>
                <View >
                    <TextField
                        label="Meta Data"
                        value={metadata}
                        onChange={(value) => sendMetaData(value)}
                        placeholder="Enter metadata"
                        required
                    />
                </View>
                <View >
                    <TextField
                        label="Attribute Data"
                        value={attr}
                        onChange={(value) => sendAttr(value)}
                        placeholder="Enter Attribute"
                        required
                    />
                </View>
            </BlockStack>
        </>
    );
}

