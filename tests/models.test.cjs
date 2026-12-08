const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname,'../docs/index.html'),'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
new vm.Script(script); // syntax-check the entire browser program
const {models, topics} = vm.runInNewContext(script.split('const $=id')[0]+';({models,topics})');
const metric = (key, input, index) => models[key].compute(input).metrics[index][1];
test('uniform pricing and cost sensitivity',()=>{
  assert.equal(metric('price',{p:.5,c:0},1),'0.25');
  assert.equal(metric('price',{p:.75,c:.5},2),'0.75');
  assert.equal(metric('price',{p:.75,c:.5},3),'0');
});
test('mixed equilibrium and profitable deviations',()=>{
  assert.equal(metric('game',{p:.5,q:.5},2),'0');
  assert.equal(metric('game',{p:.5,q:.5},3),'0');
  assert.equal(metric('game',{p:1,q:1},3),'2');
});
test('bounded exclusion and weak first stage',()=>{
  assert.equal(metric('iv',{d:2,s:1,w:-2},3),'Yes');
  assert.equal(metric('iv',{d:1,s:.5,w:-2},2),'4');
  assert.equal(metric('iv',{d:0,s:1,w:-2},0),'-2');
});
test('truthful posted-price reporting weakly dominates',()=>{
  for(const v of [0,.2,.5,1]) for(const p of [0,.5,1]) for(const r of [0,.25,1]){
    assert.ok(Number(metric('mechanism',{v,p,r},2))>=0);
  }
});
test('linear budget optima and demand ties',()=>{
  assert.equal(metric('exchange',{a:.5,p:1,m:3},3),'Many bundles');
  assert.equal(metric('exchange',{a:.75,p:1,m:3},3),'All X');
  assert.equal(metric('exchange',{a:.25,p:1,m:3},3),'All Y');
});
test('revealed preference strict and tied affordability',()=>{
  assert.equal(metric('revealed',{a:1.5,b:.75},2),'Yes');
  assert.equal(metric('revealed',{a:1,b:1},2),'No');
  assert.equal(metric('revealed',{a:.5,b:1.5},2),'No');
});
test('all model domains and metrics at parameter boundaries',()=>{
  assert.equal(Object.keys(models).length,8);
  assert.equal(topics.length,10);
  for(const m of Object.values(models)){
    for(const t of [0,.5,1]){
      const v=Object.fromEntries(m.controls.map(([key,label,min,max])=>[key,min+(max-min)*t]));
      const r=m.compute(v);
      assert.ok(r.metrics.every(x=>!String(x[1]).includes('NaN')));
      assert.ok(r.domain[0]<r.domain[1]&&r.domain[2]<r.domain[3]);
    }
  }
});

test('Cournot equilibrium and exact payoff gap',()=>{assert.equal(metric('cournot',{n:3,a:12,k:0,x:3},3),'0');assert.equal(metric('cournot',{n:3,a:12,k:0,x:5},3),'4');});
test('first-and-second-pay allocation and tie conventions',()=>{assert.equal(metric('auction',{v:8,x:4,y:6},0),'-4');assert.equal(metric('auction',{v:8,x:4,y:6},1),'10');assert.equal(metric('auction',{v:8,x:4,y:4},1),'0');assert.equal(metric('auction',{v:8,x:4,y:4},2),'None');});
