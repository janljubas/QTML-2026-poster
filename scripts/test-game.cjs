// Dependency-free behavior checks. Canvas/browser boundaries are stubbed;
// the production game itself handles movement, routes, dialogs and persistence.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
class Element {
  constructor(id=''){this.id=id;this.handlers={};this.style={};this.children=[];this.dataset={};this.attributes={};this.open=false;this.classList={toggle(){}};}
  addEventListener(type,fn){(this.handlers[type]??=[]).push(fn);}
  trigger(type,event={}){for(const fn of this.handlers[type]||[])fn({target:this,preventDefault(){},...event});}
  setAttribute(key,value){this.attributes[key]=value;}
  append(child){this.children.push(child);}
  replaceChildren(){this.children=[];}
  getBoundingClientRect(){return {width:1440,height:900,left:0,top:0,right:1440,bottom:900};}
  focus(){document.activeElement=this;}
  closest(){return null;}
  showModal(){this.open=true;}
  close(){this.open=false;}
}
const elements=new Map();
const context2d={save(){},restore(){},translate(){},scale(){},fillStyle:'',player:null,fillRect(x,y){if(this.fillStyle==='#ff795b')this.player={x:x+7,y:y+10};},clearRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},closePath(){},fill(){},fillText(){}};
const document=new Element('document');
document.activeElement=new Element('body');document.hidden=false;
document.getElementById=id=>{if(!elements.has(id))elements.set(id,new Element(id));return elements.get(id);};
document.createElement=()=>new Element();document.querySelectorAll=()=>[];
document.getElementById('world').getContext=()=>context2d;
const motion=new Element();motion.matches=false;
const window=new Element('window');window.innerWidth=1400;window.matchMedia=()=>motion;
let pendingFrame,time=0;
const saved=new Map();
const scope={document,window,localStorage:{getItem:key=>saved.get(key)||null,setItem:(key,value)=>saved.set(key,value)},requestAnimationFrame:fn=>(pendingFrame=fn,1),cancelAnimationFrame(){},console};
vm.createContext(scope);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../docs/content.js'),'utf8'),scope);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../docs/game.js'),'utf8'),scope);
function frames(count){for(let i=0;i<count;i++){time+=16;pendingFrame(time);}}
const labels=document.getElementById('island-labels').children;
assert.equal(labels.length,7,'all destinations get accessible buttons');
document.getElementById('start-button').trigger('click');
assert.equal(document.getElementById('island-dialog').open,true,'portal opens');
assert.match(document.getElementById('dialog-body').innerHTML,/arxiv.org\/abs\/2605.00312/,'review includes verified paper link');
assert.match(document.getElementById('journey-progress').textContent,/1 of 7/,'opening records progress');
document.getElementById('close-dialog').trigger('click');
assert.equal(document.getElementById('island-dialog').open,false,'close restores game');
const body=new Element('body');
document.trigger('keydown',{target:body,key:'ArrowRight'});frames(200);document.trigger('keyup',{target:body,key:'ArrowRight'});
assert.ok(context2d.player.x<860,'shore collision prevents walking into open water');
assert.ok(context2d.player.x>745,'keyboard input moves the explorer');
labels.find(b=>b.dataset.island==='llm').trigger('click');frames(350);
assert.equal(document.getElementById('island-dialog').open,true,'auto route reaches and opens island');
assert.match(document.getElementById('dialog-category').textContent,/LLMs/,'arrival opens correct island');
assert.match(document.getElementById('dialog-body').innerHTML,/arxiv.org\/abs\/2610.23832/,'LLM island includes requested Google paper');
assert.doesNotMatch(document.getElementById('dialog-body').innerHTML,/andigu\/uncompute|2604.24633/,'removed LLM-island links stay absent');
assert.deepEqual(JSON.parse(saved.get('qtml-decoding-islands-v1')).sort(),['llm','review'],'visited destinations persist');
document.getElementById('close-dialog').trigger('click');
document.getElementById('motion-button').trigger('click');
labels.find(b=>b.dataset.island==='hdqi').trigger('click');
assert.equal(document.getElementById('island-dialog').open,true,'paused motion permits immediate navigation');
assert.match(document.getElementById('dialog-category').textContent,/DQI EXTENSIONS/,'paused navigation selects requested destination');
document.getElementById('close-dialog').trigger('click');
window.innerWidth=390;window.trigger('resize');
document.getElementById('start-button').trigger('click');
document.getElementById('close-dialog').trigger('click');
document.trigger('keydown',{target:body,key:'ArrowRight'});frames(200);document.trigger('keyup',{target:body,key:'ArrowRight'});
assert.ok(context2d.player.x>365 && context2d.player.x<432,'phone shore matches smaller island, without blocking movement');
document.getElementById('motion-button').trigger('click');
document.getElementById('island-labels').children.find(b=>b.dataset.island==='dqi').trigger('click');frames(350);
assert.equal(document.getElementById('island-dialog').open,true,'phone route reaches the smaller island');
assert.match(document.getElementById('dialog-body').innerHTML,/decoding-example5.svg/,'Preliminaries includes Example 5');
console.log('Passed: phone shore and route, Example 5,  accessible destinations, modal lifecycle, paper link, keyboard movement, shore collision, route arrival, progress persistence, paused-motion navigation.');
