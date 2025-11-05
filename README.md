# servicenow-customfieldext-frontend

Welcome to the servicenow-customfieldext-frontend plugin!

_This plugin was created through the Backstage CLI_

## Getting started

Your plugin has been added to the example app in this repository, meaning you'll be able to access it by running `yarn start` in the root directory, and then navigating to [/servicenow-customfieldext-frontend](http://localhost:3000/servicenow-customfieldext-frontend).

You can also serve the plugin in isolation by running `yarn start` in the plugin directory.
This method of serving the plugin provides quicker iteration speed and a faster startup and hot reloads.
It is only meant for local development, and the setup for it can be found inside the [/dev](./dev) directory.


To Build this use

    ```
       yarn clean && yarn tsc && yarn build && yarn export-dynamic && npm pack --json > ./npminfo.json
    ```

Dynamic Plugins Config :
           backstage-plugin-servicenow-customfieldext-frontend/rhdh-config/dynamic-plugins-config.yaml

Sample Template : 
           backstage-plugin-servicenow-customfieldext-frontend/rhdh-config/sampleTemplate.yml           