import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {REPRESENTATIONS} from '../interactive-workflow/camera-model.mjs';

const local=path=>new URL('../'+path,import.meta.url);

test('the offline HTML and conversation fragment contain an illustrative guide',()=>{
  for(const name of ['index.html','chat-preview.html']){
    const html=readFileSync(local('interactive-workflow/'+name),'utf8');
    assert.match(html,/<canvas id="map"/);
    assert.match(html,/<canvas id="view"/);
    assert.match(html,/id="camera-example"/);
    assert.doesNotMatch(html,/type="file"|id="handoff"|sendFollowUpMessage|\/api\/scene-gis/);
  }
  const registry=JSON.parse(readFileSync(local('references/styles/registry.json'),'utf8'));
  for(const example of registry.examples)assert(existsSync(local(example.thumbnail)));
  for(const mode of REPRESENTATIONS)assert(existsSync(local('references/representations/'+mode+'.webp')));
});
