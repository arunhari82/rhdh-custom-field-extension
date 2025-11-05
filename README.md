# customfieldext-frontend

customfieldext-frontend plugin!

This plugin shows an example how to write your own customFieldExtension to fetchData from an external endpoint as part of the execution of the template.

_This plugin was created through the Backstage CLI_

![Alt text for the image](./resources/dynamic%20pull%20data.png "Dynamic Data pulled from an external endpoint")

## Build This Plugin

    ```
       yarn clean && yarn tsc && yarn build && yarn export-dynamic && npm pack --json > ./npminfo.json
    ```

## RHDH configs:
### Dynamic Plugins Config :
           backstage-plugin-servicenow-customfieldext-frontend/rhdh-config/dynamic-plugins-config.yaml

### Sample Template : 
           backstage-plugin-servicenow-customfieldext-frontend/rhdh-config/sampleTemplate.yml           