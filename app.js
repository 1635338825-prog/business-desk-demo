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
const statuses=['待核实','可认领','待接收','跟进中','已反馈'];
const cs=['#dc7727','#8260db','#298bf0','#3664de','#08a78a'];
const sources=['新客线索','存客动态','业务走访'], colors=['#3269ed','#10b5a1','#f3aa45'];
const channels=['温州本地','浙江省级','全国行业'];
const tasks=[
 ['制造业','设备融资','拟新增两条智能生产线','项目公示','了解设备采购时间及分期付款安排。','制造业扩建计划列出两条新产线，设备采购批次和工期尚未明确。'],
 ['建筑工程','履约保函','中标园区配套工程','中标公告','核实合同签订及履约保函开立节点。','企业获园区配套工程施工标段，履约期限以合同为准。'],
 ['外贸','跨境结算','签订海外供货合同','企业公告','确认出口结算币种和首批回款安排。','企业披露新一批海外订单，拟分批交付。'],
 ['新能源','绿色金融','入选节能改造项目名单','技改名单','核实改造投资计划及设备款支付进度。','企业入选节能改造项目名单，后续将推进低能耗设备更新。'],
 ['商贸','供应链融资','成为连锁商超新供应商','采购公告','了解订单备货及应收账款周期。','本批次采购公示披露了新增供货商和计划供货周期。'],
 ['物流','流动资金','启动仓储中心扩建计划','园区公告','了解仓储扩建计划与运营周转安排。','园区公示新一轮仓储扩容项目，建设批次待定。']
];
const day0=new Date();
function date(n,short=false){const d=new Date(day0);d.setDate(d.getDate()-n);return (short?'':d.getFullYear()+'-')+[d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join(short?'/':'-')}
const count=(rows,key,n)=>rows.filter(r=>r[key]===n).length;

const branches=['鹿城支行','瑞安支行','瓯海支行','龙港支行','乐清支行','龙湾支行','永嘉支行','平阳支行','经开支行','柳市支行','文成支行','苍南支行','营业部'];
const shortOrg=b=>branches[b].replace(/支行$/,'');
// Fictional roster: institution, manager, department, sector, sample account, project owner.
const staff=[
 ['乐清支行','陈宇',0,0,'瓯帆智造',0],['乐清支行','林佳',0,2,'星港进出口',1],['乐清支行','周敏',1,3,'澄海能源',1],
 ['鹿城支行','张航',0,1,'海岚建设',0],['鹿城支行','叶晨',1,4,'悦禾商贸',2],
 ['瑞安支行','方旭',0,0,'瑞航机电',2],['瑞安支行','黄悦',1,2,'云杉进出口',0],
 ['瓯海支行','杨睿',0,4,'锦瓯商贸',1],['瓯海支行','赵禾',1,0,'峰越精工',2],
 ['龙港支行','沈璐',0,0,'彩屿包装',0],['龙港支行','潘程',1,5,'星途物流',1],
 ['龙湾支行','吴帆',0,1,'临港建设',2],['龙湾支行','曹杰',1,2,'远泽贸易',0],
 ['永嘉支行','李凡',0,0,'楠溪阀业',1],['永嘉支行','江青',1,3,'永朗能源',0],
 ['平阳支行','董源',0,4,'平澜商贸',2],['平阳支行','程可',1,5,'安达仓储',1],
 ['经开支行','许佳',0,3,'昱辉能源',0],['经开支行','蒋宁',1,0,'云兴科技',2],
 ['柳市支行','马洋',0,0,'柳源电气',0],['柳市支行','秦川',1,2,'森扬进出口',1],
 ['文成支行','宋悦',0,1,'山景建设',2],['文成支行','胡婷',1,4,'澄岭商贸',1],
 ['苍南支行','陈欣',0,2,'海望贸易',2],['苍南支行','施然',1,5,'启润物流',0],
 ['营业部','徐遥',0,4,'望江商贸',1],['营业部','陆远',1,3,'蓝洲能源',2],['营业部','顾晗',0,0,'景航精工',0]
].map(([office,name,dep,i,firm,p],id)=>({name,b:branches.indexOf(office),dep,i,id,firm,p}));
const businessOffice=branches.indexOf('营业部');
const projects=['许宁','高远','郑杰'];
const titles=['分行分管行长','分行总经理','分行项目经理','支行分管行长','支行部门经理','业务经理'];
const teams=['王珂','李欣'];
// Fictional names for the two department managers at each office.
const departmentManagers={
 鹿城支行:['林晓','周凯'],瑞安支行:['许晴','沈浩'],瓯海支行:['徐宁','王哲'],
 龙港支行:['叶青','陈航'],乐清支行:['黄晨','郑峰'],龙湾支行:['吴晓','张宁'],
 永嘉支行:['赵明','林婧'],平阳支行:['蔡阳','李卓'],经开支行:['杨毅','郭欣'],
 柳市支行:['朱悦','胡杰'],文成支行:['孙扬','董琳'],苍南支行:['方宁','蒋晨'],
 营业部:['夏雨','何峰']
};
const supervisor=[0,0,1];
const mn=j=>staff[j]?.name||'未指定';
const org=j=>branches[staff[j].b]+' · 业务'+(staff[j].dep?'二':'一')+'部';
const team=j=>'业务'+(j?'二':'一')+'部';
const deptIndex=r=>r.b*2+r.dep;
const orgLabel=j=>team(j%2);
const dlg=$('dialog');
let u,page,filters,leads,clients,visits,reports,tags,noticeTimer,loaded,seq;
const isAgent=()=>u.role===5;
const canImport=()=>u.role<=2;
const ownsProject=p=>u.role===0||(u.role===1&&supervisor[p]===u.idx)||(u.role===2&&p===u.idx);
// Use the same scope for statistics, lists, and direct detail views.
function allowed(r){
 if(!r)return false;
 if(u.role===2)return r.b===businessOffice&&r.p===u.idx;
 if(canImport())return ownsProject(r.p);
 if(r.st===0||r.b!==u.b)return false;
 if(u.role===3)return true;
 if(u.role===4)return r.dep===u.dep;
 return r.m===u.idx;
}
const publicOffer=r=>!!r&&isAgent()&&r.b===u.b&&r.st===1&&r.m===-1&&!r.client;
const client=id=>clients.find(c=>c.id===Number(id));
const myClients=()=>clients.filter(allowed);
const assigned=m=>({m,b:staff[m].b,dep:staff[m].dep});
const scopeName=()=>['温州分行 · 全辖',teams[u.idx]+' · 所辖项目组',projects[u.idx]+' · 本人项目',branches[u.b],branches[u.b]+' · '+team(u.dep),isAgent()?org(u.idx)+' · '+mn(u.idx):''][u.role];
function login(role,idx=0){
 const b=role===5?staff[idx].b:role===4?Math.floor(idx/2):role===3?idx:role===2?businessOffice:-1;
 u={role,idx,b,dep:role===5?staff[idx].dep:idx%2};
 clearTimeout(noticeTimer);$('#toast').classList.remove('on');
 go(0)
}
function addLead(data,front=false){
 const id=seq++,t=tasks[data.i];
 const row={id,d:0,source:data.client?1:0,title:t[2],channel:id%3,log:[],...data};
 if(row.st===4&&!row.log.length)row.log=['已联系客户，约定下次回访。'];
 if(front)leads.unshift(row);else leads.push(row);
 return row
}
function init(){
 loaded={};seq=1;leads=[];visits=[];reports=[];
 tags=staff.map(s=>tasks[s.i].slice(0,2));
 clients=staff.map(({firm,p,i},j)=>({
   ...assigned(j),firm,p,i,id:j+1,tier:j%2?'腰部':'头部',code:'DEMO-'+String(j+1).padStart(3,'0')
 }));
 const vol=[12,9,14,8,12,7,10];
 for(let d=0;d<30;d++){
   const n=vol[d]||6+(d*3)%7;
   for(let j=0;j<n;j++){
     if(j===1||j===4&&d%2===0){
       const c=clients[(d*2+(j===1?0:1))%clients.length];
       addLead({...c,client:c.id,id:seq,d,st:2+(d+j-1)%3,log:['已推送至'+branches[c.b]+' · '+mn(c.m)]});
       continue
     }
     const a=(j+d*11)%staff.length,i=(d+j)%6;
     const st=d===0&&j===0?1:[1,3,2,4,3,4,1,2,4][(j+2*d)%9];
     const firm=!d&&!j?'晨屿精工':'云瀚星启润恒泽东宏青朗博宁瑞华合景安辰远海嘉正新晨耀科金明天'[d]+'嘉山跃达冠隆盛泰正和瑞洲清汇'[j]+['智造','建工','贸易','能源','商贸','物流'][i];
     addLead({...assigned(a),m:st===1?-1:a,firm,i,p:(j+d)%3,d,st})
   }
 }
 // Give every office an unclaimed public lead in the weekly demo.
 branches.forEach((office,b)=>{
   if(leads.some(r=>r.b===b&&r.st===1&&r.d<7))return;
   const s=staff.find(person=>person.b===b);
   addLead({b,dep:s.dep,m:-1,i:s.i,p:s.p,firm:shortOrg(b)+'新程实业',st:1,d:b%5})
 });
 for(const c of clients){
   const d=(c.id-1)%4;
   if(c.b===businessOffice){
     addLead({...c,id:seq,client:c.id,d:c.p,st:2,log:['已推送至营业部 · '+mn(c.m)]});
   }
   reports.push({id:seq++,cid:c.id,d,done:c.id%2===0,period:'2026-09',values:c.id%2===0?['1280','860','56.2']:['1280','680','']});
   const v={id:seq++,cid:c.id,d,when:date(d),author:mn(c.m),kinds:['存款类'],fields:{buy:'是',products:['短持型']},next:'下周核实资金安排',draft:false};
   visits.push(v);syncVisit(v)
 }
 login(0)
}
function resetFilters(){filters={days:7,branch:-1,source:-1,industry:-1,st:-1,day:-1,manager:-1,q:'',limit:12,report:-1,unit:-1,kind:-1,tab:0,cid:-1}}
function orgMatch(r){return (filters.branch<0||r.b===filters.branch)&&(filters.unit<0||unitId(r)===filters.unit)}
function scoped(){
 const f=filters;return leads.filter(r=>allowed(r)&&orgMatch(r)&&r.d<f.days&&(f.source<0||r.source===f.source)&&(f.industry<0||r.i===f.industry)).sort((a,b)=>a.d-b.d)
}
function filtered(){
 const f=filters;
 let rows=f.kind===3?leads.filter(r=>publicOffer(r)&&r.d<f.days).sort((a,b)=>match(b,u.idx)-match(a,u.idx)):scoped();
 return rows.filter(r=>(f.st<0||r.st===f.st)&&(f.day<0||r.d>=f.day&&r.d<f.day+(f.days===30?5:1))&&
    (f.kind===-1||f.kind===3||f.kind===0&&r.source===0||f.kind===1&&!!r.client||f.kind===2&&r.st>=2&&r.st<4)&&
    (f.industry<0||r.i===f.industry)&&(f.cid<0||r.client===f.cid)&&(r.firm+r.title+tasks[r.i][1]).includes(f.q.trim()))
}
const reportRows=()=>reports.filter(r=>allowed(client(r.cid))&&orgMatch(client(r.cid))&&r.d<filters.days);
const btn=(label,cmd,cls='',extra='')=>`<button class="${cls}" data-go="${cmd}" ${extra}>${label}</button>`;
const select=(key,arr,first,val=filters[key],icon='')=>`<label class="select">${icon?I(icon,16):''}<select aria-label="${first||key}" data-filter="${key}">${(first?`<option value="-1">${first}</option>`:'')+arr.map((item,j)=>{const [v,name]=Array.isArray(item)?item:[j,item];return `<option value="${v}" ${v==val?'selected':''}>${name}</option>`}).join('')}</select>${I('down',14)}</label>`;
const dates=()=>select('days',[[1,'今日'],[7,'近 7 天'],[30,'近 30 天']],'',filters.days,'date');

const brselect=()=>u.role<2?select('branch',branches,'全部机构',filters.branch,'home'):'';
const statBadge=st=>`<span class="badge" style="--t:${cs[st]}">${statuses[st]}</span>`;
function notify(t){$('#toast').textContent=t;$('#toast').classList.add('on');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('#toast').classList.remove('on'),2400)}
function modal(title,content,cls=''){
 dlg.className=cls;dlg.innerHTML=`<div class="mt"><h2 id="modalTitle">${title}</h2>${btn(I('close',21),'close','icon','aria-label="关闭"')}</div><div class="inside">${content}</div>`;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('.inside').scrollTop=0
}

const info=(key,val)=>`<div class="info"><span>${key}</span><b>${val}</b></div>`;
const more=(cmd,label='查看全部')=>btn(label+I('next',14),cmd,'link');
const empty=t=>`<div class="empty">${I('bag',32)}${t}${btn('重置筛选','clear','link')}</div>`;
const tabs=['数据总览','商机中心','走访记录','报表识别','存量客户'];
function nav(){
 $('header').innerHTML=`<div class="top"><div class="brand"><img src="logo.svg" alt="">对公业务工作台</div><nav>${tabs.map((v,j)=>btn(I(['grid','bag','file','doc','person'][j])+v,'page:'+j,page===j?'active':'')).join('')}</nav>
 <div class="tools">${btn('<i></i>演示模式'+I('down',14),'demo','demo')}<span class="divider"></span>
 ${btn(`<span class="avatar">${I('swap',17)}</span>${titles[u.role]}${I('down',15)}`,'role','role')}</div></div>`
}
function heading(title,actions=''){
 return `<div class="heading"><div><h1>${title}</h1><span class="sub">${scopeName()}</span></div><div class="actions">${actions}</div></div>`
}
function render(){
 nav();$('main').innerHTML=[dashboard,center,visitPage,reportPage,clientPage][page]();document.title=tabs[page]+' · 对公业务工作台';
}
function go(p,params={}){dlg.close();page=p;resetFilters();Object.assign(filters,params);render();window.scrollTo(0,0)}
function officeRoles(b){
 const group=(k,entries)=>`<div class="roleGroup"><b>${titles[k]}</b><div>${entries.map(([j,label])=>btn(label,'user:'+k+':'+j,u.role===k&&u.idx===j?'secondary':'outline')).join('')}</div></div>`;
 return group(3,[[b,branches[b]]])+group(4,departmentManagers[branches[b]].map((name,dep)=>[2*b+dep,name]))+
 group(5,staff.filter(person=>person.b===b).map(s=>[s.id,s.name+' · '+team(s.dep)]))
}
function roles(){
 const group=(k,list)=>`<div class="roleGroup"><b>${titles[k]}</b><div>${list.map((v,j)=>btn(v,'user:'+k+':'+j,u.role===k&&u.idx===j?'secondary':'outline')).join('')}</div></div>`;
 const office=u.role>=3?u.b:filters.branch>=0?filters.branch:0;
 modal('切换演示角色',`<p>可直接切换分行岗位，或选择机构后切换下方岗位。</p>
 ${group(0,['温州分行 · 全辖'])}
 ${group(1,teams)}
 ${group(2,projects)}
 <div class="roleGroup officeSelect"><b>选择机构</b>${select('office',branches,'',office,'home').replace('aria-label="office"','aria-label="选择机构"')}</div>
 <div id="officeRoles">${officeRoles(office)}</div>`,'wide rolePanel')
}
function demo(){
 modal('演示模式',`<div class="guide"><b>推荐演示路线</b><p>先看分行总览，再切换至乐清支行核对 3 家存客。选择陈宇，认领一条新客线索，为本人客户录入走访和报表。</p>
 ${btn('切为陈宇 · 体验认领'+I('arrow'),'start','primary')}</div>
 ${btn(I('swap')+' 切换演示角色','role','choice')+btn(I('phone')+' 手机扫码打开','qr','choice')+btn(I('rewind')+' 重置演示数据','reset','choice')}
 <p>V0.5.2 · 仅为前端角色演示。虚构数据保留至本次刷新，未接入银行系统、外部抓取及真实识别。请勿输入真实信息。</p>`)
}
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
 const records=myClients().filter(orgMatch);
 const groups=[rows,records,rows.filter(r=>r.st===1),...([2,3,4].map(k=>rows.filter(r=>r.st===k)))];
 if(isAgent())groups[2]=leads.filter(r=>publicOffer(r)&&r.d<filters.days);
 return `<div class="metrics">${['商机总数','存量客户','可认领','待接收','跟进中','已反馈'].map((s,k)=>
 btn(`<span class="mLabel"><em>${I(['bag2','person','bolt','clock','pulse','ok'][k],17)}</em>${s}</span><span class="value"><strong>${groups[k].length}</strong>${k===1?'<small>户</small>':spark(groups[k],k)}</span>`,k===1?'clients':k===2&&isAgent()?'pool':'list:'+(k?k-1:-1),'metric','style="--t:'+(k===0?'white':cs[k-1])+'"')).join('')}</div>`
}
const legend=(arr,cls)=>`<div class="legend ${cls?'small':''}">${arr.map((x,i)=>`<span><i style="background:${(cls?cs:colors)[i+(cls?1:0)]}"></i>${x}</span>`).join('')}</div>`;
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

const byOffice=()=>filters.branch<0&&u.role===0;
const unitId=r=>byOffice()?r.b:u.role===1?r.p:u.role===4?(r.m<0?100:r.m):u.role===5?r.i:deptIndex(r);
const unitName=j=>byOffice()?branches[j]:u.role===1?projects[j]:u.role===4?(j===100?'未指定':mn(j)):u.role===5?tasks[j][0]:orgLabel(j);
function progress(rows){
 const ids=[...new Set(rows.filter(r=>r.st>0).map(unitId))];
 const data=ids.map(j=>[j,rows.filter(r=>r.st>0&&unitId(r)===j)]).sort((a,b)=>b[1].length-a[1].length);
 const max=Math.max(1,...data.map(d=>d[1].length));
 return `<section><div class="sectionTitle"><h2>${byOffice()?'机构':['部门','项目经理','部门','部门','业务经理','行业'][u.role]}办理进度</h2>${byOffice()&&data.length>5?more('allOffices','全部 '+data.length+' 家'):more('list:-1','查看明细')}</div>
 ${legend(statuses.slice(1),true)}
 <div class="stack">${data.slice(0,byOffice()?5:data.length).map(([j,d])=>btn(`<span>${unitName(j)}</span><div class="rail">${cs.map((color,k)=>`<i style="width:${count(d,'st',k)*100/max}%;background:${color}"></i>`).join('')}</div><b>${d.length}</b>`,'unit:'+j,'bar')).join('')||'<p>暂无办理记录</p>'}</div>
 <div class="quick">${isAgent()?btn('认领新客'+I('arrow'),'pool','secondary')+btn('录入走访','newVisit','outline'):btn('查看存量客户'+I('arrow'),'clients','secondary')+btn('走访记录','page:2','outline')}</div></section>`
}
function dashboard(){
 const rows=scoped().filter(r=>r.st!==0),rr=reportRows(),done=count(rr,'done',true);
 const extra=canImport()?btn(I('upload',16)+'导入存客','import','primary'):isAgent()?btn(I('tag',16)+'我的标签','tags','outline'):'';
 return heading(['数据总览','团队总览','项目总览','机构总览','部门总览','我的工作台'][u.role],brselect()+dates()+extra)+metrics(rows)+(canImport()&&scoped().some(r=>r.st===0)?btn('待核实线索 · '+count(scoped(),'st',0)+' 条，暂未计入总览'+I('arrow'),'list:0','pending'):'')+
 `<div class="columns">${trend(rows)}${progress(rows)}</div><div class="bottom">
 <section class="latest"><div class="sectionTitle"><h2>最新商机</h2>${more('list:-1')}</div>${table(rows.slice(0,5),true)}</section>
 <section><div class="sectionTitle"><h2>报表处理</h2>${more('reports:-1','查看报表')}</div>
 <div class="donut" style="--pct:${rr.length?done/rr.length*100:0}%"><div><strong>${rr.length}</strong>报表总数</div></div>
 <div class="repStats">${btn('待复核 <b>'+ (rr.length-done)+'</b>','reports:0')+btn('已确认 <b>'+done+'</b>','reports:1')}</div></section></div>`
}
const match=(r,j)=>tags[j].filter(s=>tasks[r.i].includes(s)).length;
const channel=r=>r.source===2?'业务走访':channels[r.channel];
function table(rows,small=false){
 return rows.length?`<div class="table ${small?'compact':''}"><div class="row th"><span>企业与商机</span><span>信息来源</span><span>所属机构</span><span>业务经理</span><span>办理状态</span><span>操作</span></div>
 ${rows.map(r=>btn(`<span class="event"><b>${r.firm} · ${r.title}</b><small>${date(r.d,true)}　${r.client?'存客':'新客'} · ${tasks[r.i][0]}${publicOffer(r)&&match(r,u.idx)?' · 专长匹配':''}</small></span><span>${channel(r)}</span><span>${branches[r.b]}</span><span>${r.m<0?'—':mn(r.m)}</span><span>${statBadge(r.st)}</span><span class="blue">${publicOffer(r)?'认领':'详情'}${I('next',14)}</span>`,'detail:'+r.id,'row')).join('')}</div>`:empty('暂无符合条件的商机')
}
function center(){
 const f=filters;
 return heading('商机中心',canImport()?btn(I('bolt',16)+'模拟获取商机','fetch','primary'):isAgent()?btn(I('tag',16)+'我的标签','tags','outline'):'')+
 `<section><div class="filters"><label class="search">${I('search')}<input type="search" placeholder="搜索企业、事件或需求" value="${esc(f.q)}" aria-label="搜索商机"></label>
 ${brselect()}${f.kind===3?'':select('source',sources,'全部类别')+select('st',statuses,'全部状态')}
 ${select('industry',tasks.map(t=>t[0]),'全部行业')}${dates()}${btn('重置','clear','link')}</div>
 <div class="tabs">${[isAgent()?'我的商机':'全部商机','新客','存客',isAgent()?'我的待办':'待办理',...(isAgent()?['可认领']:[])].map((s,j)=>btn(s,'kind:'+(j-1),f.kind===j-1?'chosen':'')).join('')}</div>
 ${f.kind===3?'<div class="hint">仅展示本机构可认领的公开摘要，优先显示专长匹配的商机。</div>':''}
 <div id="matches">${matches()}</div></section>`
}
function matches(){
 const v=filtered(),f=filters;
 const marker=f.unit>=0?unitName(f.unit):f.cid>=0?client(f.cid).firm:f.day>=0?date(f.day,true)+(f.days===30?'起 5 天':''):'';
 return `<div class="result">共 ${v.length} 条商机 ${marker?btn(marker+I('close',14),'clear','secondary'):''}</div>`+table(v.slice(0,f.limit))+(v.length>f.limit?btn('加载更多'+I('down',14),'more','load'):'')
}
function detail(r){
 if(!allowed(r)&&!publicOffer(r))return;
 const t=tasks[r.i],offer=publicOffer(r),v=visits.find(v=>v.id===r.visit);
 let action='';
 if(offer)action=btn('认领商机','claim:'+r.id,'primary');
 else if(isAgent()&&r.st===2)action=btn('接收商机','accept:'+r.id,'primary');
 else if(isAgent()&&r.st===3)action=btn('填写跟进反馈','feedback:'+r.id,'primary');
 else if(!isAgent()&&!r.client&&r.st!==4)action=btn(r.st===0?'核实归属':r.st===1?'指定业务经理':'改派','alloc:'+r.id,'primary');
 modal('商机详情',`<div class="flex">${statBadge(r.st)}<small>${date(r.d)} · ${sources[r.source]}</small></div>
 <h2 class="subject">${r.firm} · ${r.title}</h2><div class="pills"><span>${shortOrg(r.b)}</span><span>${t[0]}</span><span>${t[1]}</span></div>
 <h3>信息依据</h3><p>${v?'走访记录 · '+v.when:channel(r)+' · '+t[3]+'（模拟）<br>'+t[5]}</p>
 <div class="guide"><b>${v?'走访安排':'建议核实 · '+t[1]}</b><p>${v?esc(v.next||'待补充'):t[4]}</p></div>
 ${offer?'<p>认领后仅由你跟进，不改变存量客户的管户关系。</p>':`<h3>分配与跟进</h3>${info('所属机构',branches[r.b]+' · '+team(r.dep))}${info('业务经理',mn(r.m))}${canImport()?info('分行项目经理',projects[r.p]):''}${r.log.map(s=>`<p class="record">${esc(s)}</p>`).join('')}`}
 <div class="foot">${v?btn('走访详情','visit:'+v.id,'outline'):r.client?btn('客户详情','client:'+r.client,'outline'):''}${action||btn('关闭','close','outline')}</div>`,'drawer')
}
function allocation(r){
 if(isAgent()||r.client||!allowed(r)||r.st===4)return;
 if(r.st===0){
   const matches=myClients().filter(c=>c.p===r.p&&c.b===r.b);
   modal('核实归属',`<p>“${r.firm}”企业简称未能唯一匹配。选择已核实的模拟档案后，自动推送给管户人。</p>${matches.map(c=>btn(c.firm+' · '+mn(c.m),'resolve:'+r.id+':'+c.id,'choice')).join('')}`);return
 }
 const choices=staff.filter(s=>s.b===r.b&&(u.role!==4||u.dep===s.dep)&&s.id!==r.m).sort((a,b)=>match(r,b.id)-match(r,a.id));
 const re=r.m>=0;
 modal(re?'改派商机':'分配商机',`<h3>${r.firm} · ${r.title}</h3><p>${branches[r.b]} · 按属地推荐，优先匹配业务专长</p>
 <form id="allocation">${choices.map((s,i)=>`<label class="pick"><input name="target" type="radio" value="${s.id}" required ${!i?'checked':''}><span><b>${s.name} · ${team(s.dep)}</b><small>${tags[s.id].join(' · ')||'暂无标签'} ${match(r,s.id)?' · 专长匹配':''}</small></span></label>`).join('')||'<p>部门内没有其他可改派的经理。</p>'}
 ${re&&choices.length?'<h3>改派原因</h3><input name="why" maxlength="80" required>':''}
 <div class="foot">${btn('返回','detail:'+r.id,'outline','type="button"')}${choices.length?'<button class="primary">确认分配</button>':''}</div></form>`)
 $('#allocation').onsubmit=e=>{
  e.preventDefault();const data=new FormData(e.target),j=+data.get('target');
  if(!choices.some(s=>s.id===j))return;
  Object.assign(r,assigned(j),{st:2});r.log.push('已分配给'+mn(j)+(re?' · '+data.get('why'):''));render();detail(r)
 }
}
function feedback(r){
 modal('填写跟进反馈',`<h3>${r.firm}${r.title}</h3><p>本页仅使用虚构数据，请勿填写真实客户信息。</p>
 <form id="feedback"><h3>联系结果</h3><select name="kind"><option>有意向</option><option>待回访</option><option>暂无需求</option></select>
 <h3>跟进记录与下一步</h3><textarea maxlength="250" rows="4" name="note" required placeholder="填写联系结果和后续安排"></textarea>
 ${btn('填入示例记录','example','link','type="button"')}
 <div class="foot"><button type="submit" class="primary">提交反馈</button></div></form>`)
 $('#feedback').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);if(!f.get('note').trim())return;r.st=4;r.log.push(mn(u.idx)+' · '+f.get('kind')+' · '+f.get('note'));render();detail(r)}
}

function tagPage(){
 modal('我的业务标签',`<p>选择擅长的行业和业务，优先推荐匹配的新客商机。</p><div class="tagForm">${['行业经验','业务专长'].map((s,k)=>`<h3>${s}</h3><div class="pills">${tasks.map(t=>`<label class="check"><input type="checkbox" value="${t[k]}" ${tags[u.idx].includes(t[k])?'checked':''}>${t[k]}</label>`).join('')}</div>`).join('')}</div><div class="foot">${btn('保存标签','saveTags','primary')}</div>`)
}

const badge=(label,k=3)=>`<span class="badge" style="--t:${cs[k]}">${label}</span>`;
const line=(icon,title,sub,state,cmd)=>btn(`<em>${I(icon,21)}</em><span><b>${title}</b><small>${sub}</small></span>${state}${I('next',16)}`,cmd,'repRow');
const block=(title,body)=>`<section><div class="sectionTitle"><h2>${title}</h2></div>${body}</section>`;
function clientPage(){
 const rows=myClients().filter(orgMatch);
 return heading('存量客户',brselect()+(canImport()?btn(I('upload',16)+'导入存客','import','primary'):''))+
 block('客户名单 · '+rows.length+' 户',rows.map(c=>line('home',c.firm,org(c.m)+' · '+mn(c.m)+(canImport()?'　项目经理 '+projects[c.p]:''),badge(c.tier+'客户',c.tier==='头部'?3:4),'client:'+c.id)).join('')||empty('暂无客户'))
}
function profile(c){
 if(!allowed(c))return;
 modal('客户档案',`<h2>${c.firm}</h2><p>${c.tier}客户 · ${tasks[c.i][0]}</p>
 ${info('客户编号',c.code)}${info('所属机构',org(c.m))}${info('管户业务经理',mn(c.m))}${canImport()?info('分行项目经理',projects[c.p]):''}
 ${btn('相关商机'+I('next'),'related:'+c.id,'choice')}
 <h3>走访历史</h3>${visits.filter(v=>v.cid===c.id).map(visitLine).join('')||'暂无记录'}
 <h3>历史报表</h3>${reports.filter(r=>r.cid===c.id).map(reportLine).join('')||'暂无报表'}
 ${isAgent()?`<div class="foot">${btn('走访录入','newVisit:'+c.id,'primary')+btn('报表录入','sample:'+c.id,'outline')}</div>`:''}`,'drawer')
}
function importDialog(){
 if(!canImport())return;
 const csv='客户编号,企业名称,统一社会信用代码,所属机构,所属部门,管户人,分行项目经理,客户层级';
 modal('导入存量客户',`<p>演示仅使用系统内置的虚构名单，不接收真实客户资料。预览和导入均限定在本岗位负责的项目内。</p>
 <div class="guide"><b>存量客户名单示例.csv</b><p>包含新增客户、归属变更及异常记录。</p><a class="blue" download="客户名单模板.csv" href="data:text/csv;charset=utf-8,${encodeURIComponent('\uFEFF'+csv+'\r\n')}">下载空白模板</a></div>
 <div class="foot">${btn('预览示例名单','preview','primary')}</div>`)
}
function preview(){
 if(!canImport())return;
 const p=projects.findIndex((_,j)=>ownsProject(j)),c=myClients().find(c=>c.p===p);
 const name=shortOrg(c.b)+['南麓精工','青禾电器','瓯澜商贸'][p],id=101+p+c.b*10;
 if(client(id)){modal('名单已导入','<p>客户编号已存在，本次没有重复导入。</p>');return}
 const next=staff.find(s=>s.b===c.b&&s.id!==c.m).id;
 modal('核对示例名单',`<p>项目经理 ${projects[p]} · 勾选需要导入的记录。</p>
 <form id="roster"><label class="pick"><input type="checkbox" name="add" checked><span>${name}　${badge('新增',4)}<small>DEMO-${id} · ${org(next)} · ${mn(next)} · 腰部</small></span></label>
 <label class="pick"><input type="checkbox" name="move"><span>${c.firm}　${badge('变更管户人',0)}<small>${org(c.m)} ${mn(c.m)} → ${org(next)} ${mn(next)}</small></span></label>
 <p class="hint">已跳过 1 条异常记录 · 企业编号缺失，需补全后再导入。</p>
 <div class="foot"><button class="primary">确认导入</button></div></form>`)
 $('#roster').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target);if(!f.has('add')&&!f.has('move'))return;
  if(f.has('add'))clients.push({id,code:'DEMO-'+id,firm:name,...assigned(next),p,i:staff[next].i,tier:'腰部'});
  if(f.has('move')){
   Object.assign(c,assigned(next));
   leads.filter(r=>r.client===c.id).forEach(r=>{Object.assign(r,assigned(next));r.log.push('管户变更 · '+mn(next))})
  }
  go(4);notify('已更新客户名单，异常行已跳过')
 }
}
function fetchDemo(){
 if(!canImport())return;
 const p=projects.findIndex((_,j)=>ownsProject(j));
 const c=myClients().find(v=>v.p===p),batch=c.b+'-'+p;
 if(loaded[batch]){notify('已检查，当前批次没有新增记录');return}
 const base={b:c.b,p,i:c.i,dep:c.dep,m:-1};
 addLead({...base,firm:['锦航工业','明川电气','捷安商贸'][p],st:1},true);
 addLead({...base,firm:c.firm.slice(0,2),st:0,log:['企业简称待核实，暂不公开。']},true);
 addLead({...c,id:seq,client:c.id,st:2,title:'发布新一期采购计划',log:['已自动推送至'+branches[c.b]+' · '+mn(c.m)]},true);
 loaded[batch]=true;go(1);notify('新增 3 条 · 新客可认领、存客已推送、待核实各 1 条')
}
const kinds=['存款类','授信类','代发类','票据类'];
function visitLine(v){
 const c=client(v.cid);
 return line('file',c.firm+' · '+v.kinds.join(' / '),v.when+'　'+v.author+(v.next?'　'+esc(v.next):''),v.draft?badge('草稿',0):badge('已记录',4),'visit:'+v.id)
}
function visitPage(){
 const rows=visits.filter(v=>allowed(client(v.cid))&&orgMatch(client(v.cid))).sort((a,b)=>a.d-b.d);
 return heading('走访记录',brselect()+(isAgent()?btn('报表录入','page:3','outline')+btn(I('add')+'业务走访','newVisit','primary'):''))+
 block('走访历史 · '+rows.length+' 条',rows.map(visitLine).join('')||empty('暂无走访记录'))
}
function syncVisit(v){
 if(v.draft)return;
 const c=client(v.cid),r=leads.find(l=>l.visit===v.id);
 const data={title:v.kinds.join('、')+'走访',d:v.d};
 if(r)Object.assign(r,data);
 else addLead({...c,id:seq,...data,visit:v.id,client:c.id,source:2,st:3,log:[v.author+' · 走访录入']},true)
}
const customerPicker=(cid,disabled=false)=>`<label class="field">选择本人管户客户<select name="cid" ${disabled?'disabled':''}>${myClients().map(c=>`<option value="${c.id}" ${cid===c.id?'selected':''}>${c.firm} · ${c.tier}客户</option>`).join('')}</select></label>`;
const field=(name,title,value='',extra='')=>`<label class="field">${title}<input name="${name}" value="${esc(value??'')}" maxlength="60" ${extra}></label>`;
const opt=(name,title,value,options=['待了解','是','否'])=>`<label class="field">${title}<select name="${name}">${options.map(s=>`<option ${s===value?'selected':''}>${s}</option>`).join('')}</select></label>`;
const number='type="number" min="0" step="any"';
const credit=(item={})=>`<div class="credit">${field('bank','授信合作银行',item.bank)}<div class="two">${field('amount','金额（万元）',item.amount,number)}${field('rate','利率（%）',item.rate,number)}</div>${btn('删除本组','dropBank','link','type="button"')}</div>`;
function visitForm(cid,v){
 if(!isAgent()||v&&!allowed(client(v.cid)))return;
 if(!myClients().length){notify('暂无本人管户客户');return}
 const f=v?.fields||{};
 const parts=[
 opt('buy','是否在他行购买理财',f.buy)+`<div class="pills conditional">${['短持型','活期化','封闭性'].map(s=>`<label class="check"><input name="products" type="checkbox" value="${s}" ${f.products?.includes(s)?'checked':''}>${s}</label>`).join('')}</div>`,
 `<div id="credits">${(f.banks||[{}]).map(credit).join('')}</div>${btn('+ 添加合作银行','bank','link','type="button"')}${opt('land','是否拿地',f.land)}`,
 field('payBank','代发银行',f.payBank)+field('people','代发人数',f.people,'type="number" min="0" step="1"')+opt('mode','代发方式',f.mode,['待了解','企业代发','个人代发']),
 opt('discount','是否有贴现',f.discount)+`<div class="conditional">${field('ticketBank','贴现银行',f.ticketBank)}</div>`
 ];
 modal('业务走访录入',`<form id="visitForm"><p>仅限虚构数据 · 录入人 ${mn(u.idx)}</p>${customerPicker(cid,!!v)}
 ${field('when','走访日期',v?.when||date(0),'type="date" required max="'+date(0)+'"')}
 <h3>走访业务（可多选）</h3>
 ${kinds.map((s,j)=>`<div class="category"><label><input type="checkbox" value="${s}" name="kind" ${(v?v.kinds.includes(s):!j)?'checked':''}>${s}</label><fieldset>${parts[j]}</fieldset></div>`).join('')}
 ${field('next','下一步安排',v?.next)}
 <p id="warning"></p><div class="foot">${!v||v.draft?'<button class="outline" name="draft">暂存草稿</button>':''}<button class="primary">保存走访</button></div></form>`,'drawer');
 const form=$('#visitForm');
 function toggle(){
  form.querySelectorAll('.category').forEach(el=>{const fs=el.querySelector('fieldset');fs.disabled=fs.hidden=!el.querySelector('input').checked});
  form.querySelectorAll('.conditional').forEach(el=>{el.hidden=el.previousElementSibling.querySelector('select').value!=='是'})
 }
 form.onchange=toggle;toggle();
 form.onsubmit=e=>{
  e.preventDefault();
  const data=new FormData(form),selected=data.getAll('kind'),when=data.get('when');
  if(!selected.length){$('#warning').textContent='请至少选择一类业务';return}
  const c=client(v?.cid||+data.get('cid'));if(!allowed(c))return;
  const fields=Object.fromEntries(data);
  fields.banks=data.getAll('bank').map((bank,i)=>({bank,amount:data.getAll('amount')[i],rate:data.getAll('rate')[i]}));
  fields.products=fields.buy==='是'?data.getAll('products'):[];
  if(fields.discount!=='是')fields.ticketBank='';
  if(fields.banks)fields.banks=fields.banks.filter(row=>row.bank||row.amount||row.rate);
  const rec=v||{id:seq++,cid:c.id,author:mn(u.idx)};
  Object.assign(rec,{when,d:Math.round((Date.parse(date(0))-Date.parse(when))/86400000),fields,kinds:selected,draft:e.submitter?.name==='draft',next:data.get('next')});
  if(!v)visits.unshift(rec);syncVisit(rec);go(2);notify(rec.draft?'已暂存本次走访':'走访已保存，商机中心同步更新')
 }
}
function visitDetail(v){
 if(!v||!allowed(client(v.cid)))return;
 const c=client(v.cid),f=v.fields;
 const vals=[['他行理财',f.buy],['理财类型',f.products?.join('、')],...(f.banks||[]).map(item=>['合作银行', (item.bank||'待了解')+' · '+(item.amount||'—')+' 万元 · '+(item.rate||'—')+'%']),['是否拿地',f.land],['代发银行',f.payBank],['代发人数',f.people],['代发方式',f.mode],['是否贴现',f.discount],['贴现银行',f.ticketBank]];
 modal('走访详情',`<h2>${c.firm}</h2><p>${v.when} · ${v.author} · ${v.kinds.join(' / ')}</p>
 ${vals.filter(a=>a[1]).map(([k,z])=>info(k,esc(z))).join('')}
 <div class="guide">下一步 · ${esc(v.next||'待补充')}</div>${isAgent()?btn('补充记录','edit:'+v.id,'primary'):''}`)
}

function reportLine(r){
 const c=client(r.cid);
 return line('doc',c.firm+' · '+r.period,org(c.m)+'　'+mn(c.m)+(r.done?'　负债率 '+r.values[2]+'%':''),badge(r.done?'已确认':'待复核',r.done?4:0),'review:'+r.id)
}
function reportPage(){
 const rows=reportRows().filter(r=>filters.report<0||Number(r.done)===filters.report);
 return heading('报表识别',brselect()+dates()+select('report',['待复核','已确认'],'全部状态'))+
 (isAgent()?`<section class="upload"><em>${I('upload',27)}</em><h2>客户报表录入</h2><p>支持 PDF、Excel、JPG、PNG。仅显示文件名，模拟结果来自内置样表。请勿选择真实材料。</p>
 <input id="pdf" type="file" hidden accept=".pdf,.xls,.xlsx,.jpg,.jpeg,.png">
 <div class="actions">${btn(I('upload',16)+'选择报表文件','upload','primary')+btn('使用示例报表','sample','outline')}</div></section>`:
 '<p class="hint">当前身份可查看范围内的报表。切换至业务经理可演示文件录入和人工复核。</p>')+
 block('客户报表 · '+rows.length+' 份',rows.map(reportLine).join('')||empty('暂无报表'))
}
function chooseReport(name,cid){
 if(!isAgent())return;
 if(!myClients().length){notify('暂无本人管户客户');return}
 modal('导入客户报表',`<div class="guide fileName">${esc(name)}</div><form id="parse">${customerPicker(cid)}
 ${field('period','报表期数','2026-10','type="month" required pattern="[0-9]{4}-(0[1-9]|1[0-2])"')}
 <p>模拟识别不读取文件内容，金额统一按万元展示。</p><div class="foot">${btn('移除文件','close','outline','type="button"')}<button class="primary">开始模拟识别</button></div></form>`);
 $('#parse').onsubmit=e=>{
   e.preventDefault();const f=new FormData(e.target),cid=+f.get('cid'),period=f.get('period');
   if(!allowed(client(cid)))return;
   const existing=reports.find(r=>r.cid===cid&&r.period===period);
   modal('模拟识别','<div class="loading"></div><p>正在加载内置样表…</p>');const loading=$('.loading');
   setTimeout(()=>{
     if(!dlg.open||!loading.isConnected)return;
     const row={id:seq++,cid,d:0,period,done:false,values:['1280','680','']};
     if(existing){
       modal('发现同一期报表',`<p>${client(cid).firm} · ${period}，原报表将保留至新版本确认。</p>${['货币资金','短期借款','资产负债率'].map((s,j)=>info(s,(existing.values[j]||'空白')+' → '+(row.values[j]||'空白'))).join('')}<div class="foot">${btn('保留原版','close','outline')}<button id="compareNew" class="primary">复核新版本</button></div>`);
       $('#compareNew').onclick=()=>review(row,existing)
     }else{reports.unshift(row);go(3);review(row)}
   },550)
 }
}
function review(r,old){
 if(!r||!allowed(client(r.cid)))return;
 const c=client(r.cid),canEdit=isAgent()&&!r.done;
 const labels=['货币资金（万元）','短期借款（万元）','资产负债率（%）'];
 const truth=['1280','860','56.2'];
 modal('报表复核',`<div class="flex"><h2>${c.firm}</h2>${badge(r.done?'已确认':'待复核',r.done?4:0)}</div>
 <p>内置模拟样表 · ${r.period} · 金额单位为万元</p>
 <div class="compare"><div class="paper"><h3>原表摘录</h3>
 ${info('企业名称',c.firm)+info('报表期数',r.period)+labels.map((s,i)=>info(s,truth[i])).join('')}</div>
 <form id="values"><h3>${r.done?'已确认结果':'模拟识别结果'}</h3>${info('企业名称',c.firm)+info('报表期数',r.period)}
 ${labels.map((s,i)=>`<label class="field">${s}<small>${(r.done?['已核对','已修正','已补录']:['已识别','核对 · 原识别值 680','未识别'])[i]}</small><input name="v" type="number" step="any" value="${esc(r.values[i])}" ${canEdit?'':'readonly'} placeholder="请手动补录"></label>`).join('')}</form></div>
 <div id="warning"></div><div class="foot">${canEdit?(!old?'<button id="draft" class="outline">暂存草稿</button>':'')+'<button id="confirm" class="primary">确认复核</button>':btn('关闭','close','primary')}</div>`,'wide');
 if(!canEdit)return;
 function save(done){
   const values=new FormData($('#values')).getAll('v');
   if(done&&values.some((v,j)=>v===''||+v!==+truth[j])){$('#warning').textContent='请对照原表修正错值，并补齐空白字段。';return}
   Object.assign(r,{values,done});
   if(old)reports.splice(reports.indexOf(old),1,r);
   go(3);notify(done?'已确认五项报表字段':'草稿已暂存')
 }
 if($('#draft'))$('#draft').onclick=()=>save(false);
 $('#confirm').onclick=()=>save(true)
}
function list(params={}){dlg.close();Object.assign(filters,{limit:12},params);page=1;render();window.scrollTo(0,0)}
function run(cmd){
 const [action,x,y]=cmd.split(':'),i=Number(x),r=leads.find(v=>v.id===i),v=visits.find(z=>z.id===i);
 switch(action){
 case 'close':dlg.close();break;
 case 'page':go(i);break;
 case 'role':roles();break;
 case 'demo':demo();break;
 case 'start':login(5,0);go(1,{kind:3});break;
 case 'qr':modal('手机扫码体验','<div class="qr"><img alt="手机访问二维码" src="mobile.png"><p>手机和电脑可独立演示，进度不互通。</p></div>');break;
 case 'reset':modal('重置演示数据','<p>清除本次操作，恢复虚构样例。</p><div class="foot">'+btn('取消','close','outline')+btn('确认重置','restart','primary')+'</div>');break;
 case 'restart':init();notify('已重置演示');break;
 case 'user':login(i,+y);break;
 case 'list':list({st:i});break;
 case 'day':list({day:i});break;
 case 'unit':if(byOffice())list({branch:i,unit:-1});else list({unit:i});break;
 case 'allOffices':{
  const rows=scoped().filter(r=>r.st>0);
  const items=branches.map((name,b)=>({name,b,total:count(rows,'b',b)})).filter(item=>item.total>0).sort((a,b)=>b.total-a.total);
  modal('机构办理进度',`<p>按商机数量排序，点击机构查看明细。</p><div class="officeList">${items.map(({name,b,total})=>btn('<span>'+name+'</span><b>'+total+' 条 '+I('next',13)+'</b>','unit:'+b,'choice')).join('')}</div>`,'wide');
  break
 }
 case 'pool':go(1,{days:filters.days,kind:3});break;
 case 'kind':list({kind:i,st:-1,source:-1,unit:-1,cid:-1,day:-1});break;
 case 'more':filters.limit+=12;$('#matches').innerHTML=matches();break;
 case 'clear':go(page);break;
 case 'clients':go(4,{branch:filters.branch});break;
 case 'client':profile(client(i));break;
 case 'related':if(allowed(client(i)))go(1,{cid:i,days:30});break;
 case 'import':importDialog();break;
 case 'preview':preview();break;
 case 'fetch':fetchDemo();break;
 case 'detail':detail(r);break;
 case 'alloc':allocation(r);break;
 case 'resolve':{
   const c=client(y);if(!allowed(r)||!allowed(c)||r.st!==0||!canImport()||r.p!==c.p||r.b!==c.b)return;
   Object.assign(r,assigned(c.m),{firm:c.firm,client:c.id,source:1,st:2,i:c.i,title:tasks[c.i][2],log:['已核实归属并推送给'+mn(c.m)]});
   render();detail(r);break
 }
 case 'claim':
  if(!publicOffer(r))return;
  Object.assign(r,assigned(u.idx),{st:3});r.log.push(mn(u.idx)+' · 主动认领，跟进中');go(1,{kind:2,days:30});detail(r);break;
 case 'accept':if(!isAgent()||!allowed(r)||r.st!==2)return;r.st=3;r.log.push(mn(u.idx)+' · 已接收，跟进中');render();detail(r);break;
 case 'feedback':if(isAgent()&&allowed(r)&&r.st===3)feedback(r);break;
 case 'example':$('textarea').value='已联系客户，约定下周核实项目进度与付款安排。';break;
 case 'tags':if(isAgent())tagPage();break;
 case 'saveTags':tags[u.idx]=Array.from(document.querySelectorAll('.tagForm input:checked'),el=>el.value);dlg.close();render();notify('已保存个人标签');break;
 case 'newVisit':visitForm(i);break;
 case 'visit':visitDetail(v);break;
 case 'edit':if(v)visitForm(v.cid,v);break;
 case 'bank':$('#credits').insertAdjacentHTML('beforeend',credit());break;
 case 'reports':go(3,{report:i,branch:filters.branch,days:filters.days});break;
 case 'upload':$('#pdf').click();break;
 case 'sample':chooseReport('企业报表（示例）.pdf',i);break;
 case 'review':review(reports.find(z=>z.id===i));break;
 }
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-go]');
 if(button){e.preventDefault();if(button.dataset.go==='dropBank')button.closest('.credit').remove();else run(button.dataset.go)}
 if(e.target===dlg){const rect=dlg.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dlg.close()}
});
document.addEventListener('change',e=>{
 const el=e.target,k=el.dataset.filter;
 if(k==='office'){$('#officeRoles').innerHTML=officeRoles(+el.value);return}
 if(el.id==='pdf'){
   const f=el.files[0];el.value='';if(f){if(!/\.(pdf|xlsx?|jpe?g|png)$/i.test(f.name))notify('请选择 PDF、Excel、JPG 或 PNG 文件');else chooseReport(f.name+' · '+Math.ceil(f.size/1024)+' KB')}
 }else if(k&&k in filters){filters[k]=Number(el.value);filters.limit=12;filters.day=-1;if(k==='branch')filters.unit=-1;render()}
});
document.addEventListener('input',e=>{if(e.target.type==='search'){filters.q=e.target.value;filters.limit=12;$('#matches').innerHTML=matches()}});
init();
