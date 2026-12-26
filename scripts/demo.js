import {DemoProvider} from '../core/providers.js';
import {Agent} from '../core/agent.js';
const agent=new Agent({provider:new DemoProvider()});
for(const q of ['hello','run the tests','refactor my app']){
  const r=await agent.send(q);console.log(`\n> ${q}\n${r.reply}`);
}
