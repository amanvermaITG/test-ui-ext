import React, { useState } from 'react';

import {
    reactExtension,
    useInstructions,
    TextField,
    useApplyMetafieldsChange,
    useApplyAttributeChange,
    useMetafield,
    View,
    BlockStack,
    Select,
} from "@shopify/ui-extensions-react/checkout";


export default reactExtension("purchase.checkout.contact.render-after", () => (
    <OrderTask />
));

function OrderTask() {
    const applyMetafieldChange = useApplyMetafieldsChange();
    const applyAttributeChange = useApplyAttributeChange();
    const instructions = useInstructions();

    const metafieldNamespace = "custom";
    const metafieldKey = "aman_order_details";
    useMetafield({
        namespace: metafieldNamespace,
        key: metafieldKey,
    });
    const [selectData, setSelectData] = useState();


    const sendData = (value) => {
        setSelectData(value);
        if (instructions?.metafields?.canSetCartMetafields) {
            try {
                applyMetafieldChange({
                    type: "updateMetafield",
                    namespace: metafieldNamespace,
                    key: metafieldKey,
                    value: value,
                    valueType: "string",
                });
                console.log("Cart metafield updated with value:", value);
            } catch (err) {
                console.log("error updating metafield-->", err)
            }
        }

        if (instructions.attributes.canUpdateAttributes) {
            try {
                applyAttributeChange({
                    type: 'updateAttribute',
                    key: 'delivery Options',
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
                <View>
                    <Select
                        label="Delivery options"
                        value={selectData}
                        onChange={(value) => sendData(value)}
                        options={[
                            {
                                value: 'Online',
                                label: 'Online',
                            },
                            {
                                value: 'Warehouse',
                                label: 'Warehouse',
                            },
                            {
                                value: 'Shipping',
                                label: 'Shipping',
                            }
                        ]}
                    />
                </View>
            </BlockStack>
        </>
    );
}

