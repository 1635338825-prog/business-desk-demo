'use strict';
const $ = q => document.querySelector(q);
const icons = {
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 bag:'M3 7h18v13H3z M8 7V4h8v3 M3 12q9 4 18 0 M12 13v3',
 doc:'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h6',
 down:'m6 9 6 6 6-6', arrow:'M4 12h16m-6-6 6 6-6 6', next:'m9 6 6 6-6 6',
 home:'M2 9 12 3l10 6H2z M5 12v6m5-6v6m4-6v6m5-6v6M3 21h18',
 date:'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16',
 filter:'M3 5h18l-7 8v6l-4 2v-8z', bag2:'M3 8h18v12H3z M9 8V4h6v4 M3 12h18 M12 12v3',
 person:'M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a8 7 0 0 1 14-3 M20 13v6m-3-3h6',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v6l3 2',
 pulse:'M2 12h5l3-8 4 16 3-8h5',
 ok:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M8 12l3 3 5-6',
 close:'M6 6l12 12M6 18 18 6', rewind:'M3 5v6h6M4 11a8.5 8.5 0 1 1 2 7',
 play:'M6 4v16l14-8z', phone:'M6 2h12v20H6z M11 18h2',
 tag:'M3 3h9l10 10-9 9L3 12z M8 8h.1', add:'M5 12h14M12 5v14',
 upload:'M12 16V3m-5 5 5-5 5 5M4 14v7h16v-7', search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6',
 bolt:'M14 2 4 14h7l-1 8L21 9h-8z', tick:'m4 12 5 5L20 6',
 swap:'M3 7h18l-4-4M21 17H3l4 4', bars:'M4 20V9m7 11V4m7 16v-7',
 file:'M4 4h16v16H4z M8 8h8M8 12h5M8 16h5'
};
const I=(k,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const statuses=['待定支行','待定经理','待接收','跟进中','已反馈'];
const cs=['#ec8b27','#8662d8','#3f89ed','#3664de','#08a78a'];
const sources=['温州本地','浙江省级','全国行业'], colors=['#3269ed','#10b5a1','#f3aa45'];
const tasks=[
 ['制造业','设备融资','拟新增两条智能生产线','项目公示','了解设备采购时间及分期付款安排。','制造业扩建计划列出两条新产线，设备采购批次和工期尚未明确。'],
 ['建筑工程','履约保函','中标园区配套工程','中标公告','核实合同签订及履约保函开立节点。','企业获园区配套工程施工标段，履约期限以合同为准。'],
 ['外贸','跨境结算','签订海外供货合同','企业公告','确认出口结算币种和首批回款安排。','企业披露新一批海外订单，拟分批交付。'],
 ['新能源','绿色金融','入选节能改造项目名单','技改名单','核实改造投资计划及设备款支付进度。','企业入选节能改造项目名单，后续将推进低能耗设备更新。'],
 ['商贸','供应链融资','成为连锁商超新供应商','采购公告','了解订单备货及应收账款周期。','本批次采购公示披露了新增供货商和计划供货周期。'],
 ['物流','流动资金','启动仓储中心扩建计划','园区公告','了解仓储扩建计划与运营周转安排。','园区公示新一轮仓储扩容项目，建设批次待定。']
];
const branches=[
 ['乐清支行',0,3,'陈宇','林佳'],['鹿城支行',1,4,'周敏','张航'],['瑞安支行',2,0,'叶晨','许宁'],['龙湾支行',3,5,'王蕾','孙博'],['瓯海支行',4,2,'李欣','高远'],['平阳支行',5,1,'吴岚','郑杰']
];
const bn=b=>branches[b]?.[0]||'待定支行', mn=m=>m<0?'待定经理':branches[Math.floor(m/2)][3+m%2];
const firms=['瓯帆智造','海岚建设','星港进出口','澄海能源','悦禾商贸','云桥物流'];
const names=['智造','建工','贸易','能源','商贸','物流'];
const day0=new Date();
function date(n,short=false){const d=new Date(day0);d.setDate(d.getDate()-n);return (short?'':d.getFullYear()+'-')+[d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join(short?'/':'-')}
const count=(rows,key,n)=>rows.filter(r=>r[key]===n).length;
let leads=[],reports=[],tags=[],role,b,m,page,filters,loaded,noticeTimer;
const dlg=$('dialog');
function init(){
 leads=[];loaded=false;role=0;b=0;m=0;page=0;
 tags=branches.flatMap((v,j)=>[tasks[v[1]].slice(0,2),tasks[v[2]].slice(0,2).concat(j===0?['外贸','跨境结算']:[])]);
 // Deterministic examples with a complete history for each stage.
 const days=[[12,7,4],[8,6,2],[15,9,3],[10,5,2],[13,8,5],[7,4,2],[9,5,3]];
 for(let d=0;d<30;d++){
   const quotas=days[d]||[6+d%6,4+d%4,2+d%3];
   for(let n=0;n<quotas.reduce((a,v)=>a+v);n++){
     const id=leads.length, i=id%6, t=tasks[i],source=quotas.flatMap((v,k)=>Array.from({length:v},(_,j)=>({k,u:j/v}))).sort((a,b)=>a.u-b.u)[n].k;
     const st=id<6?[0,1,3,2,4,1][id]:[0,1,2,2,3,3,4,4,4,3,4,1,3,4,4,2,3][(id*7)%17];
     const loc=id<6?i:[0,1,2,0,3,4,0,5,1,2,3,1,4,0,5,2,1,0,3,0,2,4,1,0,3,1,2,0,5,4,1][(id*7)%31];
     const prefix=['海','沐','瓯','泽','锦','东','云','源','博','景','卓','汇'][Math.floor(id/6)%12]+['川','峰','远','科','达','启','帆','源'][Math.floor(id/72)];
     const firm=id<6?firms[i]:prefix+names[i];
     leads.push({id,firm,d,i,loc,source,st,b:st?loc:-1,m:st>=2?2*loc+Number(branches[loc][2]===i||id%5===1):-1,
     title:id<6?t[2]:[t[2],['公布智能产线技改方案','获得厂房施工项目订单','新增出口订单','拟更新低能耗设备','入选采购供应商名单','拟新建配送仓库'][i]][Math.floor(id/6)%2],
     log:st===4?['已反馈 · 已联系，约定下周核对项目进度。']:[]})
   }
 }
 reports=Array.from({length:12},(_,i)=>({id:i,owner:i,firm:firms[Math.floor(i/2)]+(i%2?'二厂':''),done:i%3!==0,d:i%6}));
 resetFilters();render()
}
function resetFilters(){filters={days:7,branch:-1,source:-1,industry:-1,st:-1,day:-1,manager:-1,q:'',limit:10,report:-1}}
const allowed=r=>role===0||(role===1?r.b===b:r.m===m);
const allowedReport=r=>role===0||(role===1?Math.floor(r.owner/2)===b:r.owner===m);
function scoped(){
 const f=filters;
 return leads.filter(r=>allowed(r)&&r.d<f.days&&(f.branch<0||r.b===f.branch)&&(f.source<0||r.source===f.source)&&(f.industry<0||r.i===f.industry)&&(f.manager<0||r.m===f.manager));
}
function filtered(){const f=filters;return scoped().filter(r=>(f.st<0||r.st===f.st)&&(f.day<0||r.d>=f.day&&r.d<f.day+(f.days===30?5:1))&&(r.firm+r.title+tasks[r.i][1]).includes(f.q.trim()))}
function reportRows(){return reports.filter(r=>allowedReport(r)&&r.d<filters.days&&(filters.branch<0||Math.floor(r.owner/2)===filters.branch))}
const btn=(label,cmd,cls='',extra='')=>`<button class="${cls}" data-go="${cmd}" ${extra}>${label}</button>`;
const select=(key,arr,first,val=filters[key],icon='')=>`<label class="select">${icon?I(icon,16):''}<select aria-label="${first||key}" data-filter="${key}">${(first?`<option value="-1">${first}</option>`:'')+arr.map((item,j)=>{const [v,name]=Array.isArray(item)?item:[j,item];return `<option value="${v}" ${v==val?'selected':''}>${name}</option>`}).join('')}</select>${I('down',14)}</label>`;
const dates=()=>select('days',[[1,'今日'],[7,'近 7 天'],[30,'近 30 天']],'',filters.days,'date');
const brselect=()=>role===0?select('branch',branches.map(x=>x[0]),'全部支行',filters.branch,'home'):'';
const statBadge=st=>`<span class="badge" style="--t:${cs[st]}">${statuses[st]}</span>`;
function notify(t){$('#toast').textContent=t;$('#toast').classList.add('on');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#toast').classList.remove('on'),2400)}
function modal(title,content,cls=''){
 dlg.className=cls;dlg.innerHTML=`<div class="mt"><h2 id="modalTitle">${title}</h2>${btn(I('close',21),'close','icon','aria-label="关闭"')}</div><div class="inside">${content}</div>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('.inside').scrollTop=0
}
function nav(){
 const tabs=[['grid','数据总览'],['bag',role==2?'我的商机':'商机中心'],['doc','报表识别'],['tag','我的标签']];
 $('header').innerHTML=`<div class="top"><div class="brand"><img src="logo.svg" alt="">对公业务工作台</div><nav>${tabs.map(([k,v],j)=>role===2&&j===0||role!==2&&j===3?'':btn(I(k)+v,'page:'+j,page===j?'active':'')).join('')}</nav>
 <div class="tools">${btn('<i></i>演示模式'+I('down',14),'demo','demo')}<span class="divider"></span>
 ${btn(`<span class="avatar">${role===2?mn(m)[0]:I('home',17)}</span>${['分行行长','支行经理',mn(m)+' · 客户经理'][role]}${I('down',15)}`,'role','role')}</div></div>`
}
function heading(title,actions='',subtitle=''){
 return `<div class="heading"><div><h1>${title}</h1><span class="sub">${subtitle||(role?bn(b):'温州分行')}</span></div><div class="actions">${actions}</div></div>`
}
function render(){
 nav();$('main').innerHTML=[dashboard,center,reportPage,tagPage][page]();document.title=['数据总览',role===2?'我的商机':'商机中心','报表识别','我的标签'][page]+' · 对公业务工作台';
}
function go(p){page=p;resetFilters();render();window.scrollTo(0,0)}

function curve(arr){
 return arr.map(([x,y],i)=>{if(!i)return 'M'+x+' '+y;const [a,b]=arr[i-1],cx=(a+x)/2;return `C${cx} ${b},${cx} ${y},${x} ${y}`}).join(' ')
}
function spark(rows,k){
 const data=Array.from({length:7},(_,i)=>count(rows,'d',6-i)),max=Math.max(...data,1);
 if(filters.days!==7)return '';
 const path=curve(data.map((n,i)=>[i*13,32-n*27/max]));
 return `<svg viewBox="0 0 78 36" class="spark" aria-hidden="true"><defs><linearGradient id="spark${k}" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".24"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="${path}V36H0Z" fill="url(#spark${k})"/><path d="${path}" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
}
function metrics(rows){
 return `<div class="metrics ${role===1||filters.branch>=0?'localMetrics':''}">${['商机总数',...statuses].map((s,k)=>{
 if(k===1&&(role===1||filters.branch>=0))return '';
 const data=k===0?rows:rows.filter(r=>r.st===k-1);
 return btn(`<span class="mLabel"><em>${I(['bag2','home','person','clock','pulse','ok'][k],17)}</em>${s}</span><span class="value"><strong>${data.length}</strong>${spark(data,k)}</span>`,'list:'+(k-1),'metric','style="--t:'+(k===0?'white':cs[k-1])+'"')
 }).join('')}</div>`
}
const legend=(arr,cls)=>`<div class="legend ${cls?'small':''}">${arr.map((x,i)=>`<span><i style="background:${(cls?cs:colors)[i+(cls?1:0)]}"></i>${x}</span>`).join('')}</div>`;
const more=(cmd,label='查看全部')=>btn(label+I('next',14),cmd,'link');
function trend(rows){
 const n=filters.days===1?1:filters.days===7?7:6;
 const step=filters.days===30?5:1;
 const data=Array.from({length:n},(_,i)=>rows.filter(r=>Math.floor(r.d/step)===n-1-i));
 const series=sources.map((s,k)=>data.map(d=>count(d,'source',k)));
 const inc=Math.max(1,Math.ceil(Math.max(...series.flat())/4));
 const graph=series.map((values,k)=>{
   if(filters.source>=0&&filters.source!==k)return '';
   const pts=values.map((v,i)=>[n===1?300:i*600/(n-1),180-v*45/inc]);
   const path=curve(pts);
   return `<defs><linearGradient id="fill${k}" x2="0" y2="1"><stop stop-color="${colors[k]}" stop-opacity="${k===0?.22:.12}"/><stop offset="1" stop-color="${colors[k]}" stop-opacity=".01"/></linearGradient></defs>
   ${n>1?`<path fill="url(#fill${k})" d="${path}V180H0Z"/><path d="${path}" stroke="${colors[k]}" stroke-width="2.6" fill="none" vector-effect="non-scaling-stroke"/>`:''}
   ${pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="white" stroke="${colors[k]}" stroke-width="2"/>`).join('')}`
 }).join('');
 return `<section class="trend"><div class="sectionTitle"><h2>新增商机趋势</h2>${legend(sources)}</div>
 <div class="plot">${[0,1,2,3,4].map(j=>`<div class="gridline" style="top:${j*25}%"><span>${(4-j)*inc}</span></div>`).join('')}
 <svg viewBox="0 0 600 180" preserveAspectRatio="none">${graph}</svg>
 ${data.map((d,i)=>{const day=(n-1-i)*step,label=step===1?date(day,true):date(day+4,true)+'起';return btn(`<span>${label}</span><b>${label}${step===5?' 5天':''} · ${d.length} 条</b>`,'day:'+day,'point','style="left:'+(n===1?50:i*100/(n-1))+'%"')}).join('')}
 </div></section>`
}
function progress(rows){
 const ids=role===1?[b*2,b*2+1]:branches.map((_,i)=>i).filter(j=>filters.branch<0||j===filters.branch);
 const data=ids.map(j=>[j,rows.filter(r=>role===1?r.m===j:r.b===j)]).sort((a,b)=>b[1].length-a[1].length),max=Math.max(1,...data.map(d=>d[1].length));
 return `<section><div class="sectionTitle"><h2>${role?'客户经理':'支行'}办理进度</h2>${more('progress','查看明细')}</div>
 ${legend(statuses.slice(1),true)}
 <div class="stack">${data.map(([j,d])=>btn(`<span>${role?mn(j):bn(j)}</span><div class="rail">${cs.map((color,k)=>`<i style="width:${count(d,'st',k)*100/max}%;background:${color}"></i>`).join('')}</div><b>${d.length}</b>`,'unit:'+j,'bar')).join('')}
 ${role?btn('待定经理 · '+count(rows,'st',1)+' 条'+I('arrow'),'list:1','secondary'):''}</div></section>`
}
function dashboard(){
 const rows=scoped(),rr=reportRows(),done=count(rr,'done',true);
 const active=filters.source>=0||filters.industry>=0;
 return heading(role?'支行数据总览':'数据总览',brselect()+dates()+btn(I('filter',16)+(active?'已筛选':'筛选'),'filter',active?'secondary':'outline'))+metrics(rows)+
 `<div class="columns">${trend(rows)}${progress(rows)}</div><div class="bottom">
 <section class="latest"><div class="sectionTitle"><h2>最新商机</h2>${more('list:-1')}</div>${table(rows.slice(0,5),true)}</section>
 <section><div class="sectionTitle"><h2>报表处理</h2>${more('reports:-1','查看报表')}</div>
 <div class="donut" style="--pct:${rr.length?done/rr.length*100:0}%"><div><strong>${rr.length}</strong>报表总数</div></div>
 <div class="repStats">${btn('待复核 <b>'+ (rr.length-done)+'</b>','reports:0')+btn('已确认 <b>'+done+'</b>','reports:1')}</div></section></div>`
}
function table(rows,small=false){
 return rows.length?`<div class="table ${small?'compact':''}"><div class="row th"><span>企业与商机</span><span>信息来源</span><span>承接机构</span><span>客户经理</span><span>办理状态</span><span>操作</span></div>
 ${rows.map(r=>btn(`<span class="event"><b>${r.firm}${r.title}</b><small>${date(r.d,true)}　${tasks[r.i][0]} · ${tasks[r.i][1]}</small></span><span>${sources[r.source]}</span><span>${r.b<0?'—':bn(r.b)}</span><span>${r.m<0?'—':mn(r.m)}</span><span>${statBadge(r.st)}</span><span class="blue">${r.st===role?(role===2?'接收':'分配'):role===2&&r.st===3?'跟进':'详情'}${I('next',14)}</span>`,'detail:'+r.id,'row')).join('')}</div>`:empty('暂无符合条件的商机')
}
const empty=t=>`<div class="empty">${I('bag',32)}${t}${btn('重置筛选','clear','link')}</div>`;
function center(){
 const f=filters;
 return heading(role===2?'我的商机':'商机中心',role===0?btn(I('bolt',16)+'模拟获取商机','fetch','primary'):btn(role===2?'我的标签':'团队标签',role===2?'page:3':'team','outline'))+
 `<section><div class="filters"><label class="search">${I('search')}<input type="search" placeholder="搜索企业、事件或需求" value="${esc(f.q)}" aria-label="搜索商机"></label>
 ${brselect()}${role===1?select('manager',[b*2,b*2+1].map(j=>[j,mn(j)]),'全部经理'):''}
 ${select('source',sources,'全部来源')}${select('industry',tasks.map(t=>t[0]),'全部行业')}${dates()}${btn('重置','clear','link')}</div>
 <div class="tabs">${['全部',...statuses].map((s,i)=>role>0&&i<=role&&i!==0?'':btn(s,'status:'+(i-1),f.st===i-1?'chosen':'')).join('')}</div>
 <div id="matches">${matches()}</div></section>`
}
function matches(){
 const v=filtered();
 return `<div class="result">共 ${v.length} 条商机 ${filters.day<0?'':btn(date(filters.day,true)+(filters.days===30?'起 5 天':'')+I('close',14),'undate','secondary')}</div>`+table(v.slice(0,filters.limit))+(v.length>filters.limit?btn('加载更多'+I('down',14),'more','load'):'')
}

function setUser(type,id){
 role=type;if(role===1)b=id;if(role===2){m=id;b=Math.floor(id/2)}
 dlg.close();go(role===2?1:0)
}
const info=(key,val)=>`<div class="info"><span>${key}</span><b>${val}</b></div>`;
function roles(){
 modal('切换演示角色',`<p>切换身份后保留本次操作进度。所有机构、人员与业务均为虚构示例。</p>
 ${btn(I('home')+' 温州分行 · 分行行长'+I('next'),'user:0:0','choice')}
 <h3>选择支行</h3>${select('switch',branches.map(x=>x[0]),'',b,'home')}<div id="switches">${switches(b)}</div>`)
}
const switches=j=>`<h3>支行经理 / 总经理</h3>${btn(bn(j)+' · 支行经理'+I('next'),'user:1:'+j,'choice')}<h3>客户经理</h3>${[j*2,j*2+1].map(k=>btn(mn(k)+' · '+tags[k].slice(0,2).join(' / ')+I('next'),'user:2:'+k,'choice')).join('')}`;
function demo(){
 modal('演示模式',`<div class="guide"><b>推荐演示路线</b><p>① 打开“瓯帆智造”的扩产商机，确认推荐支行。<br>② 切到支行经理，按专长分给陈宇。<br>③ 以陈宇身份接收、反馈，查看报表识别。<br>④ 切回分行行长，查看最新进度。</p>${btn((role?'切换行长查看示例':'打开示例商机')+I('arrow'),'startDemo','primary')}</div>
 ${btn(I('swap')+' 切换演示角色','role','choice')+btn(I('phone')+' 手机扫码打开','qr','choice')+btn(I('rewind')+' 重置演示数据','reset','choice')}
 <p>纯前端演示，未接入真实抓取、OCR 或银行系统。刷新重置数据，不同设备间进度独立。</p>`)
}
function detail(r){
 if(!allowed(r))return;
 const t=tasks[r.i];
 const action=role===0&&r.st===0?btn('分配至支行','alloc:'+r.id,'primary'):
 role===1&&r.st===1?btn('分配客户经理','alloc:'+r.id,'primary'):
 role===2&&r.st===2?btn('接收商机','accept:'+r.id,'primary'):
 role===2&&r.st===3?btn('填写跟进反馈','feedback:'+r.id,'primary'):'';
 const jump=role===0&&r.b>=0?btn('切换至'+bn(r.b)+'经理'+I('arrow'),'jump:'+r.id+':1','primary'):
 role===1&&r.m>=0?btn('切换至'+mn(r.m)+'视角'+I('arrow'),'jump:'+r.id+':2','primary'):'';
 modal('商机详情',`<div class="flex">${statBadge(r.st)} <small>${date(r.d)} · 模拟公告</small></div>
 <h2 class="subject">${r.firm}${r.title}</h2><div class="pills"><span>${bn(r.loc).slice(0,2)}</span><span>${t[0]}</span><span>${t[1]}</span></div>
 <h3>信息依据</h3><p>${sources[r.source]} · ${t[3]}<br>${t[5]}</p>
 <div class="guide"><b>建议核实 · ${t[1]}</b><p>${t[4]}</p></div>
 <h3>分配与跟进</h3>${info('承接机构',bn(r.b))}${info('客户经理',mn(r.m))}
 ${r.st===0?`<p>建议分配至 ${bn(r.loc)}，项目所在地为${bn(r.loc).slice(0,2)}。</p>`:''}
 ${r.log.map(s=>`<p class="record">${esc(s)}</p>`).join('')}
 <div class="foot">${role<2&&r.st>role&&r.st<4?btn('改派','alloc:'+r.id,'outline'):''}${jump||action||(role===2?btn('前往报表识别','page:2','primary'):btn('关闭','close','outline'))}</div>`,'drawer')
}
function allocation(r){
 const re=r.st>role;
 const ids=role===0?branches.map((_,j)=>j):[b*2,b*2+1];
 const choices=ids.map(id=>{
   const skills=role===0?branches[id].slice(1,3).flatMap(j=>tasks[j].slice(0,2)):tags[id];
   const hits=skills.filter(t=>tasks[r.i].slice(0,2).includes(t));
   const local=role===0&&r.loc===id;
   const reason=[...(local?['项目属地']:[]),...hits];
   const n=leads.filter(v=>v.st<4&&(role?v.m:v.b)===id).length;
   return {id,score:hits.length+(local?3:0),n,match:reason.join('、'),skills}
 }).filter(v=>!re||v.id!==(role?r.m:r.b)).sort((x,y)=>y.score-x.score||x.n-y.n);
 modal((re?'改派':'分配')+(role?'客户经理':'支行'),`<h3>${r.firm}${r.title}</h3><p>${bn(r.loc).slice(0,2)} · ${tasks[r.i].slice(0,2).join(' · ')}　按${role?'经理自选专长':'属地与机构特质'}推荐</p>
 <form id="allocation">${choices.map((v,i)=>`<label class="pick"><input type="radio" name="target" value="${v.id}" ${!i&&v.score?'checked':''} required><span><b>${role?mn(v.id):bn(v.id)}${v.score&&!i?'　<small class="blue">优先推荐</small>':''}</b>
 <small>${v.skills.join(' · ')}　待办 ${v.n}</small>${v.match?`<small class="blue">匹配依据　${v.match}</small>`:''}</span></label>`).join('')}
 ${re?'<h3>改派原因</h3><input required pattern=".*[^ ].*" maxlength="80" name="why" placeholder="填写改派原因">':''}
 <div class="foot">${btn('返回','detail:'+r.id,'outline','type="button"')}<button type="submit" class="primary">确认${re?'改派':'分配'}</button></div></form>`,'drawer');
 $('#allocation').onsubmit=e=>{
   e.preventDefault();const form=new FormData(e.target),j=+form.get('target');
   if(!role){b=j;r.b=j;r.m=-1}else r.m=j;
   r.st=role+1;r.log.push((re?'改派至':'已分配至')+(role?mn(j):bn(j))+(re?' · '+form.get('why'):''));
   render();detail(r)
 }
}
function feedback(r){
 modal('填写跟进反馈',`<h3>${r.firm}${r.title}</h3><p>本页仅使用虚构数据，请勿填写真实客户信息。</p>
 <form id="feedback"><h3>联系结果</h3><select name="kind"><option>有意向</option><option>待回访</option><option>暂无需求</option></select>
 <h3>跟进记录与下一步</h3><textarea maxlength="250" rows="4" name="note" required placeholder="填写联系结果和后续安排"></textarea>
 ${btn('填入示例记录','example','link','type="button"')}
 <div class="foot"><button type="submit" class="primary">提交反馈</button></div></form>`)
 $('#feedback').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);if(!f.get('note').trim())return;r.st=4;r.log.push(mn(m)+' · '+f.get('kind')+' · '+f.get('note'));render();detail(r)}
}
function tagPage(){
 return heading('我的标签','',mn(m)+' · '+bn(b))+`<section class="tagForm"><h2>擅长行业与业务</h2><p>选择你的业务专长。标签用于推荐后续商机，不改变已经分配的任务。</p>${['行业经验','业务专长'].map((s,k)=>`<h3>${s}</h3><div class="pills">${tasks.map(t=>`<label class="check"><input type="checkbox" value="${t[k]}" ${tags[m].includes(t[k])?'checked':''}>${t[k]}</label>`).join('')}</div>`).join('')}
 <div class="foot">${btn('保存标签','saveTags','primary')}</div></section>`
}
function reportPage(){
 const rows=reportRows().filter(v=>filters.report<0||+v.done===filters.report);
 return heading('报表识别',brselect()+dates()+select('report',['待复核','已确认'],'全部状态'))+
 `<section class="upload"><em>${I('upload',29)}</em><h2>选择报表 PDF 进行演示</h2><p>仅显示文件名，不上传或解析文件。模拟结果来自内置样表，请勿选择真实客户材料。</p>
 <input id="pdf" type="file" hidden accept="application/pdf,.pdf">
 <div class="actions">${btn(I('upload',16)+'上传报表 PDF','upload','primary')+btn('使用示例 PDF','sample','outline')}</div></section>
 <section><div class="sectionTitle"><h2>报表任务</h2><small>共 ${rows.length} 份</small></div>
 ${rows.map(r=>btn(`<em>${I('doc',22)}</em><span><b>${r.firm} · 年度报表</b><small>${bn(Math.floor(r.owner/2))}　${mn(r.owner)}　${date(r.d,true)}</small></span>${statBadgeRep(r.done)}${I('next',16)}`,'review:'+r.id,'repRow')).join('')||empty('暂无对应报表')}</section>`
}
const statBadgeRep=done=>`<span class="badge" style="--t:${done?cs[4]:cs[0]}">${done?'已确认':'待复核'}</span>`;
function choosePDF(name){
 modal('模拟识别',`<div class="guide fileName">${I('doc')} ${esc(name)}</div><p>文件仅用于演示选择流程。接下来将展示预设的示例结果，与所选文件内容无关。</p><div class="foot">${btn('移除文件','close','outline')+btn('开始模拟识别','parse','primary')}</div>`)
}
function parse(){
 const owner=role===2?m:2*(role===1?b:Math.max(filters.branch,0));
 const r={id:reports.length,firm:'示例企业',owner,d:0,done:false};
 modal('模拟识别','<div class="loading"></div><p>正在加载样例 · 定位复核字段</p>');
 const progress=$('.loading');
 setTimeout(()=>{if(dlg.open&&progress.isConnected){reports.unshift(r);filters.report=-1;render();review(r)}},720)
}
function review(r){
 if(!allowedReport(r))return;
 const result=r.values||['8450','628','-156'];
 modal('报表复核',`<div class="flex"><h3>${r.firm} · 年度报表</h3>${statBadgeRep(r.done)}</div>
 <p>以下为内置模拟数据，单位为万元。正式识别指标待定。</p>
 <div class="compare"><div class="paper"><h3>示例原表摘录</h3>${info('示例字段 A','8,450')+info('示例字段 B','628')+info('示例字段 C','-156')}<small>示例 PDF · 第 1 页</small></div>
 <form id="values"><h3>${r.done?'已确认结果':'识别结果'}</h3>${['A','B','C'].map((s,i)=>`<label class="field">示例字段 ${s} <small>${(r.done?['已核对','已修正 · 原识别值 682','已手工补录']:['已识别','待核对 · 识别值 682','未识别 · 请补录'])[i]}</small><input type="number" step="any" name="v" required value="${r.done?result[i]:['8450','682',''][i]}" ${r.done?'readonly':''} placeholder="对照左侧或上方原表补录"></label>`).join('')}</form></div>
 <div id="warning"></div><div class="foot">${r.done?btn('关闭','close','primary'):btn('暂存草稿','draft:'+r.id,'outline')+btn('确认复核','confirm:'+r.id,'primary')}</div>`,'wide')
 if(r.values)document.querySelectorAll('#values input').forEach((el,i)=>el.value=r.values[i])
}
function saveReport(id,done){
 const r=reports.find(x=>x.id===id),vals=new FormData($('#values')).getAll('v');
 if(done&&vals.some((s,i)=>!s||Number(s)!==[8450,628,-156][i])){$('#warning').textContent='请对照示例原表，修正不一致的数值并补齐空白字段。';return}
 r.values=vals;r.done=done;dlg.close();filters.report=-1;render();notify(done?'复核已确认，报表进度已更新':'草稿已暂存于本次演示')
}

function list(st=-1){
 filters.st=st;filters.limit=10;page=1;render();window.scrollTo(0,0)
}
function run(cmd){
 const [action,x,y]=cmd.split(':'),i=Number(x),r=leads.find(v=>v.id===i);
 switch(action){
 case 'close':dlg.close();break;
 case 'page':dlg.close();go(i);break;
 case 'role':roles();break;
 case 'demo':demo();break;
 case 'startDemo':setUser(0,0);detail(leads.find(v=>v.id===0));break;
 case 'qr':modal('手机扫码体验','<div class="qr"><img alt="手机访问二维码" src="mobile.png"><p>手机和电脑可独立演示，进度不互通。</p></div>');break;
 case 'reset':modal('重置演示数据','<p>恢复全部虚构样例，清除本次分配、反馈、标签改动和报表草稿。</p><div class="foot">'+btn('取消','close','outline')+btn('确认重置','restart','primary')+'</div>');break;
 case 'restart':dlg.close();init();window.scrollTo(0,0);notify('已重置演示');break;
 case 'user':setUser(i,+y);break;
 case 'jump':setUser(+y,+y===1?r.b:r.m);detail(r);break;
 case 'filter':modal('筛选总览',`<h3>信息来源</h3>${select('fsource',sources,'全部来源',filters.source)}<h3>所属行业</h3>${select('findustry',tasks.map(t=>t[0]),'全部行业',filters.industry)}<div class="foot">${btn('清空筛选','clear','outline')+btn('应用筛选','apply','primary')}</div>`);break;
 case 'apply':for(const k of ['source','industry'])filters[k]=+$(`[data-filter="f${k}"]`).value;dlg.close();render();break;
 case 'list':list(i);break;
 case 'day':filters.day=i;list();break;
 case 'unit':dlg.close();filters[role?'manager':'branch']=i;list();break;
 case 'progress':modal('办理进度明细',`<p>按当前总览条件统计，点击查看对应商机。</p>${(role?[b*2,b*2+1]:branches.map((_,i)=>i).filter(j=>filters.branch<0||filters.branch===j)).map(j=>{
 const rows=scoped().filter(z=>(role?z.m:z.b)===j);return btn(`<span><b>${role?mn(j):bn(j)}　${rows.length} 条</b><small>${statuses.slice(1).map((s,k)=>s+' '+count(rows,'st',k+1)).join('　')}</small></span>${I('next')}`,'unit:'+j,'choice')}).join('')}`);break;
 case 'undate':filters.day=-1;render();break;
 case 'status':filters.st=i;filters.limit=10;render();break;
 case 'more':filters.limit+=15;$('#matches').innerHTML=matches();break;
 case 'clear':dlg.close();resetFilters();render();break;
 case 'reports':filters.report=i;page=2;render();window.scrollTo(0,0);break;
 case 'fetch':
   if(loaded){notify('已检查 3 个来源，本轮没有重复添加');break}
   loaded=true;
   leads.unshift(...['晨屿精工','汇辰建设','南麓贸易'].map((firm,k)=>({...leads[k],firm,id:leads.length+k,source:k,b:-1,m:-1,st:0,log:[]})));
   resetFilters();render();notify('已从 3 个模拟来源新增 3 条商机');break;
 case 'detail':detail(r);break;
 case 'alloc':allocation(r);break;
 case 'accept':r.st=3;r.log.push(mn(m)+' · 已接收，跟进中');render();detail(r);break;
 case 'feedback':feedback(r);break;
 case 'example':$('textarea').value='已联系客户，约定下周核实项目进度与付款安排。';break;
 case 'upload':$('#pdf').click();break;
 case 'sample':choosePDF('企业年度报表（示例）.pdf');break;
 case 'parse':parse();break;
 case 'review':review(reports.find(v=>v.id===i));break;
 case 'draft':case 'confirm':saveReport(i,action==='confirm');break;
 case 'saveTags':tags[m]=Array.from(document.querySelectorAll('.tagForm input:checked'),el=>el.value);notify('已保存个人标签');break;
 case 'team':modal('团队业务标签',[b*2,b*2+1].map(j=>`<h3>${mn(j)}</h3><div class="pills">${tags[j].map(s=>'<span>'+s+'</span>').join('')||'暂未设置'}</div>`).join(''));break;
 }
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-go]');
 if(button){e.preventDefault();run(button.dataset.go)}
 if(e.target===dlg){const rect=dlg.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dlg.close()}
});
document.addEventListener('change',e=>{
 const el=e.target,k=el.dataset.filter;
 if(el.id==='pdf'){
   const f=el.files[0];el.value='';if(f){if(!/\.pdf$/i.test(f.name))notify('请选择 PDF 文件');else choosePDF(f.name+' · '+Math.ceil(f.size/1024)+' KB')}
 }else if(k==='switch')$('#switches').innerHTML=switches(+el.value);
 else if(k in filters){filters[k]=Number(el.value);filters.limit=10;filters.day=-1;render()}
});
document.addEventListener('input',e=>{if(e.target.type==='search'){filters.q=e.target.value;filters.limit=10;$('#matches').innerHTML=matches()}});
init();

