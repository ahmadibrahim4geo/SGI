// Conversation and studio share IDs and an explicit contract for the drawing surface.
export const HYBRID_STYLE = 'sgi-hybrid-illustration';
export const ASSET_ROLES = ['protected-map','edit-image','study-area','vector-guide','elevation-guide','style-reference','edit-mask','rendition'];
export const OPERATIONS = ['new-scene','protected-map','style-only','camera-only'];
export const MAP_LOCKS = ['dimensions','scale','projection','extent','frame','title','legend','labels','outside-mask'];
export const IMAGE_LOCKS = ['dimensions','framing','viewpoint','landmarks','spatial-relationships'];
export const assetId = value => typeof value === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,79}$/.test(value);
export const makeRequest = (operation='new-scene') => ({
  operation, assets: [], target_asset_id: null, labels: null, spatial_scope: 'open', art: null
});
export const targetAsset = scene => scene.request?.assets.find(asset => asset.id === scene.request.target_asset_id);
export const sameView = scene => ['protected-map','style-only'].includes(scene.request?.operation);
export const currentArt = scene => scene.request?.art?.revision === scene.dialogue.revision
  ? scene.request.assets.find(asset => asset.id === scene.request.art.asset_id) : null;

export function validateRequest(scene) {
  const request = scene.request;
  if (!request) return scene;
  if (!assetId(scene.project_id) || !OPERATIONS.includes(request.operation) ||
      !['open','bounded'].includes(request.spatial_scope) ||
      !(request.labels === null || typeof request.labels === 'boolean') ||
      !Array.isArray(request.assets) || request.assets.length > 100) throw Error('Invalid drawing request');
  const ids = new Set();
  for (const asset of request.assets) {
    if (!assetId(asset?.id) || ids.has(asset.id) || !ASSET_ROLES.includes(asset.role) ||
        typeof asset.name !== 'string' || !asset.name.trim() || asset.name.length > 260) throw Error('Invalid scene asset');
    for (const key of ['width_px','height_px']) {
      if (asset[key] !== undefined && (!Number.isInteger(asset[key]) || asset[key]<1 || asset[key]>32768)) throw Error('Invalid asset dimensions');
    }
    if ((asset.width_px === undefined) !== (asset.height_px === undefined)) throw Error('Asset dimensions must come as a pair');
    if (asset.sha256 !== undefined && (typeof asset.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(asset.sha256))) throw Error('Invalid asset digest');
    if (asset.crs !== undefined && (typeof asset.crs !== 'string' || asset.crs.length>1024)) throw Error('Invalid asset CRS');
    if (asset.extent !== undefined && (!Array.isArray(asset.extent) || asset.extent.length!==4 || !asset.extent.every(Number.isFinite) ||
        asset.extent[0]>asset.extent[2] || asset.extent[1]>asset.extent[3])) throw Error('Invalid asset extent');
    if(asset.gis_format!==undefined&&(!['GeoTIFF','Shapefile ZIP','GeoPackage','GeoJSON','File Geodatabase','Shapefile'].includes(asset.gis_format)||
        !['study-area','vector-guide','elevation-guide'].includes(asset.role)||
        !['attached','inspected','previewed'].includes(asset.gis_status)))throw Error('Invalid GIS asset');
    if (asset.scale !== undefined && (!(typeof asset.scale === 'string' && asset.scale.length<=80) && !(Number.isFinite(asset.scale)&&asset.scale>0))) throw Error('Invalid asset scale');
    ids.add(asset.id);
  }
  const target = targetAsset(scene);
  if (request.target_asset_id !== null && !target) throw Error('Unknown drawing target');
  if ((request.operation==='new-scene' && target) ||
      (request.operation==='protected-map' && target?.role!=='protected-map') ||
      (['style-only','camera-only'].includes(request.operation) && !['edit-image','rendition'].includes(target?.role))) {
    throw Error('Drawing operation and target role disagree');
  }
  if (request.operation==='protected-map' && (request.spatial_scope!=='bounded' || scene.brief.format!=='png')) throw Error('A protected raster map is bounded and uses a lossless PNG master');
  if (target?.width_px && (scene.brief.width_px!==target.width_px || scene.brief.height_px!==target.height_px)) throw Error('Source dimensions are locked');
  if (request.art !== null && (!request.assets.some(asset=>asset.id===request.art?.asset_id && asset.role==='rendition') ||
      !Number.isSafeInteger(request.art?.revision) || request.art.revision<1 || request.art.revision>scene.dialogue.revision)) {
    throw Error('Invalid artistic rendition');
  }
  return scene;
}

export function screenPixels(tier, orientation) {
  if (!['landscape','portrait'].includes(orientation)) throw Error('Choose landscape or portrait for a screen preset');
  const presets = {'2K':[2560,1440], '4K':[3840,2160], 'DCI 2K':[2048,1080], 'DCI 4K':[4096,2160]};
  const size = presets[tier];
  if (!Array.isArray(size)) throw Error('Unknown screen preset');
  const [width_px,height_px] = orientation==='portrait' ? [...size].reverse() : size;
  return {width_px,height_px};
}

export function drawingRequest(scene) {
  const request = scene.request;
  if (!request) return null;
  const target = targetAsset(scene);
  return {
    project_id: scene.project_id, revision: scene.dialogue.revision, operation: request.operation,
    target: target??null, assets: request.assets, labels: request.labels, spatial_scope: request.spatial_scope,
    locks: request.operation==='protected-map' ? MAP_LOCKS : request.operation==='style-only' ? IMAGE_LOCKS :
      request.operation==='camera-only' ? ['dimensions','landmarks','spatial-relationships','style','representation','scene-content'] : [],
    approximate_hidden_geometry: request.operation==='camera-only' && !scene.terrain,
    requires_reviewed_mask: request.operation==='protected-map',
  };
}
