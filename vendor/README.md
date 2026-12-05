# vendor/

`web-llm.js` is [WebLLM](https://github.com/mlc-ai/web-llm) **0.2.89** (Apache-2.0) by the MLC team. It's the engine that runs models inside the browser with WebGPU.

It's bundled here as a single classic script, so the app also works when `index.html` is opened directly from disk (browsers block ES modules on `file://`) and needs no internet after a model has been downloaded.

Licenses for WebLLM and its bundled dependencies are in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt).

## Rebuild / update

```sh
npm install @mlc-ai/web-llm@<version> esbuild
echo "export * from '@mlc-ai/web-llm';" > entry.js
npx esbuild entry.js --bundle --format=iife --global-name=webllm \
  --platform=browser --target=es2020 --minify --legal-comments=eof --outfile=web-llm.js
```

After updating, check that the model IDs in `BUILTIN_CATALOG` (in `index.html`) still exist in `webllm.prebuiltAppConfig.model_list`.
