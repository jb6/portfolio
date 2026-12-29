"use strict";
// A small simulated accelerator. A fault changes ONE physical property. The log and the measures are consequences.
const SIM=(()=>{
const FAULT={ // property that is broken
power:c=>c.railIdle=0,fw:c=>c.imageOk=0,link:c=>c.linkTrains=0,sag:c=>c.sag=.16,linkdrop:c=>c.linkHolds=0,queue:c=>c.doorbell=0,map:c=>c.mapped=0,barrier:c=>c.ordered=0,dmaeng:c=>c.dmaRuns=0,hang:c=>c.coreRuns=0,hot:c=>c.temp=101,peer:c=>c.peerRuns=0,sram:c=>c.sramBad=1,hbm:c=>c.hbmBad=1,irqoff:c=>c.irqOpen=0,waiter:c=>c.wakeId=41,cache:c=>c.cacheSync=0,silent:c=>c.mathOk=0,
slowclk:c=>c.clock=.3,irqnever:c=>c.irqSent=0}; // the last two are unknown to the detective
const rng=s=>()=>((s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0)>>>0)/4294967296;
function run(faults,seed=1){const r=rng(seed*7919+13),c={railIdle:.8,sag:.02+r()*.02,imageOk:1,linkTrains:1,linkHolds:1,doorbell:1,mapped:1,ordered:1,dmaRuns:1,coreRuns:1,temp:58+r()*16,peerRuns:1,sramBad:0,hbmBad:0,irqOpen:1,irqSent:1,wakeId:42,cacheSync:1,mathOk:1,clock:1};
faults.forEach(f=>FAULT[f](c));
const L=[];let t=r()*3;const log=(m,d=.004)=>{t+=d*(1+r()*.3);L.push(`[${t.toFixed(3).padStart(8)}] ${m}`)};
const s={vmin:c.railIdle,boot:0,link:'never',alive:0,took:0,desc:null,dma:'idle',stage:'none',p1:0,p2:0,peer:0,sram:0,hbm:0,sent:0,got:0,woke:null,dev:null,cpu:null,ok:false};
const noise=()=>{const k=r();if(k<.18)log('pcieport: AER: Corrected error received');else if(k<.34)log('accel0: command 41 done');else if(k<.45)log('bmc: fan 3 speed changed')};
const end=()=>({log:L,ok:s.ok,probe:k=>PROBE[k](s,c)});
log('boot: accelerator board, revision B2',.1);
if(c.railIdle<.7){log('accel0: device not found',2);return end()}
if(!c.imageOk){log('accel0: device not found',2);return end()}
s.boot=1;if(!c.linkTrains){log('accel0: device not found',2);return end()}
s.link='up';s.alive=1;log('accel0: found, firmware 1.4 ready',.4);noise();
log('accel0: command 42 submitted, 4096 bytes');noise();
const timeout=()=>{log('accel0: command 42 timeout after 30000 ms',30);return end()};
if(!c.doorbell)return timeout();s.took=1;
s.desc={addr:c.ordered?0x7f20:0,valid:1};
if(!s.desc.addr||!c.mapped){s.dma='refused';s.stage='fetched';log('accel0: dma transfer aborted, command 42 failed');return end()}
if(!c.dmaRuns){s.dma='stuck';s.stage='fetched';return timeout()}
s.dma='done';s.stage='moved';noise();
const speed=c.clock*(c.temp>95?.25:1);s.vmin=c.railIdle-c.sag;
if(s.vmin<.7){s.alive=0;s.boot=0;s.link='dropped';log('accel0: register reads return 0xffffffff, device lost',1.2);return end()}
if(!c.linkHolds){s.alive=0;s.link='dropped';log('accel0: register reads return 0xffffffff, device lost',1.2);return end()}
if(c.sramBad){s.sram=1;log('accel0: hardware error, uncorrectable memory error',.8);return end()}
if(c.hbmBad){s.hbm=1;log('accel0: hardware error, uncorrectable memory error',.8);return end()}
if(!c.coreRuns){s.p1=s.p2=37;return timeout()}
if(!c.peerRuns){s.p1=s.p2=64;s.peer=1;return timeout()}
if(speed<.5){s.p1=41;s.p2=44;return timeout()}
s.p1=s.p2=100;s.stage='done';s.dev=c.mathOk?'right':'wrong';
if(!c.irqSent)return timeout();s.sent=1;if(!c.irqOpen)return timeout();
s.got=1;s.woke=c.wakeId;if(s.woke!==42)return timeout();
log('accel0: command 42 done',.03);s.cpu=c.cacheSync?s.dev:'old';
if(s.cpu!=='right'){log('app: result of command 42 is not the expected one');return end()}
s.ok=true;log('app: result of command 42 is correct');return end()}
const PROBE={rail:(s,c)=>c.railIdle<.7?'missing':s.vmin<.7?'fell':'ok',boot:(s,c)=>s.boot?'ready':c.railIdle<.7||s.link==='dropped'?'dead':'stuck',link:s=>s.link,temp:(s,c)=>c.temp>95?'hot':'ok',ring:s=>!s.alive?'dead':s.took?'taken':'notseen',stage:s=>s.alive?s.stage:'dead',prog:s=>!s.alive?'dead':s.p1!==s.p2?'moves':s.p1===100?'end':'stopped',ecc:s=>!s.alive?'dead':s.sram?'sram':s.hbm?'hbm':'zero',dma:s=>!s.alive?'dead':s.dma==='refused'?'badaddr':s.dma==='stuck'?'stuck':'ok',desc:s=>!s.alive?'dead':s.desc&&!s.desc.addr?'empty':s.desc?'full':'dead',peers:s=>s.peer?'other':'same',irq:s=>!s.alive?'dead':s.got?'received':s.sent?'masked':'none',waiter:s=>s.woke==null?'nobody':s.woke===42?'right':'old',buf:s=>s.dev||'dead',cpu:s=>s.cpu==null?'dead':s.cpu===s.dev?'same':'diff'};
return{run,known:Object.keys(FAULT).slice(0,18),unknown:['slowclk','irqnever'],unknownName:{slowclk:'the clock of the chip is too slow',irqnever:'the chip never sent its “finished” signal'}}})();
