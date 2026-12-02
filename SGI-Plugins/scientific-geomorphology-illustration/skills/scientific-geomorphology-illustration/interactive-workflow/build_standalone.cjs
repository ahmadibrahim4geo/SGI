/* Generate the browser script from the source modules and the canonical style registry. */
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const dir=__dirname;
const sources=['scene-constraints.mjs','scene-request.mjs','camera-model.mjs','island-world.mjs','terrain.mjs','palette.mjs','island-detail.mjs','reference-valley.mjs','representation.mjs','scene.mjs'];
const chunks=sources.map(name=>fs.readFileSync(path.join(dir,name),'utf8')
  .replace(/\r\n/g,'\n')
  .replace(/^import\s+.+;\s*$/gm,'')
  .replace(/^export\s+/gm,''));
const catalog=JSON.parse(fs.readFileSync(path.join(dir,'../references/styles/registry.json'),'utf8'));
const anchorPath='../references/valley-viewpoint-anchors.json';
const anchors=JSON.parse(fs.readFileSync(path.join(dir,anchorPath),'utf8'));
const sourcesHash=crypto.createHash('sha256');
for(const name of [...sources,anchorPath,'../references/styles/registry.json']) sourcesHash.update(fs.readFileSync(path.join(dir,name),'utf8').replace(/\r\n/g,'\n')).update('\0');
const result=`/* SGI browser sources: ${sourcesHash.digest('hex')} */\n(function(){\n'use strict';\nglobalThis.SGI_STYLE_CATALOG=${JSON.stringify(catalog)};\nconst VALLEY_ANCHORS=${JSON.stringify(anchors)};\n${chunks.join('\n')}\n})();\n`;
new Function(result);
const output=path.join(dir,'scene.bundle.js');
if(process.argv.includes('--check')){
  if(!fs.existsSync(output)||fs.readFileSync(output,'utf8')!==result){console.error('Standalone browser bundle is stale. Run node interactive-workflow/build_standalone.cjs');process.exitCode=1;}
  else console.log('Standalone browser bundle is current');
}else{fs.writeFileSync(output,result);console.log('Built interactive-workflow/scene.bundle.js');}
