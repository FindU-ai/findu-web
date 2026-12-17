const $=s=>document.querySelector(s), canvas=$('canvas'),ctx=canvas.getContext('2d')
const lines={
  '-1':{
    name:'专业岗',title:'看清一个人，<br>做成过什么。',
    intro:'用 30–60 分钟深度访谈，还原候选人的决策、行动和结果。每周推荐时，附上判断依据和待验证的问题。',
    steps:[['拆解需求','明确岗位画像'],['深度访谈','追问实战证据'],['按周推荐','根据反馈校准']],
    brief:'从一句招聘需求开始，把岗位拆成可以验证的能力。选择雷达上的岗位，看看面试时如何追问。',
    jobs:[
      ['前端工程师','在线教育 · 北京','课程中台重构',['请讲一次你负责的中台重构。','哪些模块由你独立完成？','重构前后，加载时间各是多少？','如何排除服务器升级带来的影响？','记录性能数据，标注待核实的贡献。']],
      ['增长运营','消费连锁 · 上海','新门店冷启动',['选一家你从零启动的门店。','第一批顾客从哪里来？','你亲自调整了哪一个环节？','停掉补贴后，复购率如何变化？','区分补贴效果与持续增长。']],
      ['项目经理','商业航天 · 北京','供应链交付',['讲一次供应商延期的经历。','哪项交付最先受到影响？','你如何决定是否更换供应商？','为追回工期，多花了多少成本？','核对交付节点，记录决策依据。']]
    ]},
  '1':{
    name:'批量岗',title:'从有意向，<br>到人到场。',
    intro:'AI 先讲清岗位条件，再用 5–10 分钟确认求职意向。人工跟进约面和行程变化，按实际到面人数结算。',
    steps:[['AI 触达','说明岗位条件'],['确认意向','疑问转人工'],['跟进到面','核对实到人数']],
    brief:'先确定门店、班次和到岗时间，再逐一确认候选人能否到场。选择一个岗位，查看约面前的核实步骤。',
    jobs:[
      ['门店店员','消费连锁 · 上海','通勤与排班',['发送门店地址和实际班次。','确认晚班结束后是否有车回家。','核实周末排班能否接受。','约定面试时间，发送门店定位。','到面后与店长核对签到记录。']],
      ['电话销售','企业服务 · 北京','工作内容与薪资',['说明外呼对象和日常工作量。','分别列出底薪与提成规则。','确认候选人接受外呼工作。','薪资疑问转人工，确认后再约面。','跟进面试行程，核对到场情况。']],
      ['在线客服','电子商务 · 杭州','轮班与到岗时间',['说明服务渠道和轮班安排。','确认夜班及节假日值班意愿。','核实最早可到岗的日期。','发送面试地址和改约方式。','向现场负责人确认到面结果。']]
    ]}
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
let W,H,R,X,Y,mobile,stage=-1,dir=-1,job=0,busy=false,paused=reduce,angle=-60,fill=0,shift=1,hero=1,shown=0,typing
const rad=Math.PI/180, clamp=v=>Math.max(0,Math.min(1,v))
const dots=Array.from({length:185},(_,i)=>[i*137.508*rad,Math.sqrt((i*71%187)/187),i%13])
function resize(){
  W=innerWidth;H=innerHeight;mobile=W<=H
  const d=Math.min(devicePixelRatio,2)
  canvas.width=W*d;canvas.height=H*d;canvas.style.width=W+'px';canvas.style.height=H+'px'
  ctx.setTransform(d,0,0,d,0,0);draw()
}
function draw(){
  X=W*(.5+(mobile?0:.205)*shift);Y=H*(.5+(mobile?.18:0)*shift)
  R=Math.min(W*.39,H*.61)*(1-shift)+(mobile?Math.min(W*.405,H*.194):Math.min(W*.222,H*.37))*shift
  Y-=hero*H*(mobile?.07:.035)
  R*=1-hero*(mobile?.24:.12)
  const reach=Math.hypot(W,H)
  ctx.fillStyle='#fcfdff';ctx.fillRect(0,0,W,H)
  if(hero>0){
    ctx.save();ctx.beginPath();ctx.arc(X,Y,R+1+(1-hero)*reach,0,Math.PI*2);ctx.clip()
  }
  $('#hub').style.left=X+'px';$('#hub').style.top=Y+'px'
  ctx.save();ctx.translate(X,Y)
  function field(blue){
    const c=blue?'255,255,255':'0,86,239'
    const tint=a=>'rgba('+c+','+a+')'
    ctx.fillStyle=blue?'#0755fa':'#fcfdff';ctx.fillRect(-X,-Y,W,H)
    ctx.lineWidth=1
    for(const r of [.23,.48,.74,1,1.29,1.61,2,2.43,2.9,3.4]){
      ctx.beginPath();ctx.arc(0,0,R*r,0,Math.PI*2);ctx.strokeStyle=tint(r===1?.32:r>1?.09:.16);ctx.stroke()
    }
    ctx.beginPath()
    for(let i=0;i<24;i++){
      const a=i*15*rad;ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*reach,Math.sin(a)*reach)
    }
    ctx.strokeStyle=tint(.063);ctx.stroke()
    ctx.beginPath()
    for(let i=0;i<360;i++){
      const a=i*rad,x=Math.cos(a),y=Math.sin(a),r=R+(i%15===0?15:i%5===0?8:4)
      ctx.moveTo(x*R,y*R);ctx.lineTo(x*r,y*r)
    }
    ctx.strokeStyle=tint(.34);ctx.stroke()
    for(const [a,d,k] of dots){
      const x=Math.cos(a)*d*reach*.69,y=Math.sin(a)*d*reach*.69
      const delta=((angle-a/rad-90)*dir%360+360)%360
      const quiet=mobile ? y+Y<H*.47 : x+X<W*.47
      if(quiet && shift>.5)continue
      const glow=clamp(1-delta/60)
      ctx.fillStyle=tint(.23+.45*glow+(k===0?.48:0))
      ctx.beginPath();ctx.arc(x,y,(k===0?3:1.25)+glow*1.6,0,Math.PI*2);ctx.fill()
      if(!k||glow>.6){
        ctx.beginPath();ctx.arc(x,y,7+glow*4,0,Math.PI*2);ctx.strokeStyle=tint(.36);ctx.stroke()
      }
    }
    ctx.save();ctx.rotate((angle-90)*rad);ctx.scale(1,dir)
    const g=ctx.createConicGradient(0,0,0)
    g.addColorStop(0,tint(0));g.addColorStop(.84,tint(0));g.addColorStop(1,tint(blue?.26:.16))
    ctx.fillStyle=g;ctx.fillRect(-reach,-reach,2*reach,2*reach)
    ctx.fillStyle=tint(.85);ctx.shadowBlur=12;ctx.shadowColor=tint(.9);ctx.fillRect(0,-1,reach,2)
    ctx.restore()
  }
  if(fill<360)field(false)
  if(fill>0){
    if(fill<360){ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,reach,-Math.PI/2,(fill-90)*rad);ctx.closePath();ctx.clip()}
    field(true)
  }
  ctx.restore()
  if(hero>0){
    ctx.restore()
    ctx.fillStyle='rgba(0,83,250,'+hero+')'
    ctx.font='11px Menlo, monospace'
    for(const [i,a] of [32,141,213,293].entries()){
      const x=X+Math.sin(a*rad)*R*.76,y=Y-Math.cos(a*rad)*R*.76
      ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill()
      if(!mobile)ctx.fillText('C-0'+(477+i*46),x+8,y-6)
    }
  }
  document.querySelectorAll('.pin').forEach((pin,i)=>{
    const a=positions()[stage===3?job:i]*rad
    pin.style.left=X+Math.sin(a)*R*.76+'px';pin.style.top=Y-Math.cos(a)*R*.76+'px'
  })
}
const positions=()=>[55,163,284].map(a=>a*dir)
function reveal(){
  if(![1,2].includes(stage)||busy)return
  const line=lines[dir]
  while(shown<3 && (paused||angle*dir>=Math.abs(positions()[shown]))){
    const i=shown++,item=(stage===1?line.steps:line.jobs)[i]
    if(stage===3&&i!==job)continue
    const pin=document.createElement(stage===2?'button':'div')
    if(paused)pin.style.animation='none'
    pin.className='pin';pin.innerHTML=item[0]+(stage===2?' ↗':'')+'<span>'+item[1]+'</span>'
    if(stage===2)pin.onclick=()=>go(3,dir,i)
    $('#targets').append(pin)
  }
}
const screens=['hero','cover','story','story','method','data','brief']
const screen=n=>$('#'+screens[n+1])
const belt=$('.belt')
belt.append(belt.firstElementChild.cloneNode(true))
let chosen='',edited=false
const chapters=[[-1,'首页'],[0,'业务'],[1,'旅程'],[2,'案例'],[5,'联系我们']]
const isBlue=(page,direction)=>page>=1&&page<=4&&direction===1
function render(){
  const line=lines[dir],role=line.jobs[job]
  document.body.className=[stage===0?'start':'',isBlue(stage,dir)?'blue':'',screens[stage+1]].join(' ')
  new Set(screens).forEach(id=>$('#'+id).hidden=id!==screens[stage+1])
  $('#hub').hidden=stage<0||stage>=3
  $('#targets').replaceChildren();shown=0
  $('#switcher').hidden=stage<1||stage>3
  $('#contact').hidden=stage===5
  $('#switcher').textContent='切换到'+lines[-dir].name+' ⇄'
  const active=chapters.findLastIndex(([start])=>stage>=start)
  $('nav').innerHTML=chapters.map(([,label],i)=>'<button '+(i===active?'class="active" aria-current="step"':'')+'><em>0'+(i+1)+'</em>'+label+'</button>').join('')
  $('nav').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>go(chapters[i][0]))
  $('#next').textContent=['探索业务 ↓','向下滚动 ↓','扫描岗位 ↓','查看案例 ↓','交付数据 ↓','填写需求 ↓','返回首页 ↺'][stage+1]
  screen(stage).scrollTop=0
  if(stage===3){chosen=role[0];showCase()}
  if(stage===5&&!edited)$('[name=role]').value=chosen
  if(stage!==1&&stage!==2)return
  $('#copy').innerHTML='<small>0'+(stage+2)+'　/　'+line.name+'　·　'+(stage===1?'客户旅程':'岗位扫描示例')+'</small><h1>'+(stage===1?line.title:'想招什么人？')+'</h1><p>'+(stage===1?line.intro:line.brief)+'</p><button id="advance">'+(stage===1?'扫描岗位　→':'查看'+role[0]+'案例　→')+'</button>'
  $('#advance').onclick=()=>go(stage+1)
}
function go(to,d=dir,j=d===dir?job:0){
  if(drag||busy||to< -1||to>5||(stage===to&&d===dir))return
  busy=true;clearTimeout(typing)
  const start=performance.now(),fromFill=fill,fromShift=shift,fromAngle=angle,fromHero=hero
  const destination=to===0?180:isBlue(to,d)?360:0
  const wipe=destination!==fill,turn=wipe?Math.sign(destination-fill):d
  if(d!==dir)chosen=''
  // Bring the moving beam to the colour boundary before expanding the sector.
  const align=((fill-fromAngle)%360+540)%360-180
  const lead=wipe?Math.abs(align)*2.6:0
  const sweep=360+((-fromAngle*turn%360)+360)%360
  const duration=paused?0:wipe?1450:1050
  const chrome=[$('header'),$('footer')]
  const content=screen(stage)
  function animate(now){
    if(duration && now-start<lead){
      const progress=clamp((now-start)/lead)
      angle=fromAngle+align*(1-Math.cos(progress*Math.PI))/2
      draw();requestAnimationFrame(animate);return
    }
    const t=duration?clamp((now-start-lead)/duration):1
    const ease=(1-Math.cos(t*Math.PI))/2
    content.style.opacity=clamp(1-t*(wipe?3:1.8))
    document.body.style.setProperty("--shade",.72*(wipe?clamp(1-t*4):1))
    if(wipe)chrome.forEach(el=>el.style.opacity=clamp(1-t*4))
    shift=fromShift+((to?1:0)-fromShift)*ease
    hero=fromHero+((to===-1?1:0)-fromHero)*ease
    fill=fromFill+(destination-fromFill)*ease
    angle=wipe?fill:fromAngle+turn*sweep*ease
    if(t<1){draw();requestAnimationFrame(animate);return}
    stage=to;dir=d;job=j;angle=to?0:180;busy=false
    document.body.style.removeProperty('--shade')
    content.style.opacity='';render();reveal();draw()
    const incoming=[screen(stage),...(wipe?chrome:[])]
    incoming.forEach(el=>{
      el.style.opacity=''
      if(!paused)el.animate([{opacity:0},{opacity:1}],{duration:420})
    })
  }
  requestAnimationFrame(animate)
}
let last=0
function tick(now){
  if(!busy&&!drag&&!paused&&now-last>=16){
    angle+=Math.min(50,now-last)*dir*([1,2].includes(stage)&&shown<3?.123:.022)
    last=now;reveal();draw()
  }
  requestAnimationFrame(tick)
}
function step(delta){
  if(!stage&&delta>0)go(1,1)
  else go(stage+delta)
}
const cover=$('#cover'),choices=cover.querySelectorAll('.choice')
let drag=null,blockClick=false
choices.forEach(b=>b.onclick=e=>{
  if(!blockClick||!e.detail)go(1,+b.dataset.dir)
})
cover.onpointerdown=e=>{
  if(busy||!e.isPrimary||e.button!==0)return
  blockClick=false
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,axis:null}
  e.target.closest('.choice')?.setPointerCapture(e.pointerId)
}
cover.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(!drag.axis&&Math.hypot(dx,dy)>8){
    drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y'
    blockClick=true
  }
  if(drag.axis!=='x')return
  document.body.classList.add('dragging')
  // The lower radius sweeps into the opposite half, expanding the selected colour.
  angle=fill=180+Math.sign(dx)*48*clamp(Math.abs(dx)/(W*.32))
  choices.forEach(b=>{
    const selected=Math.sign(dx)===+b.dataset.dir
    b.classList.toggle('selected',selected)
    b.style.opacity=selected?1:1-.8*clamp(Math.abs(dx)/(W*.25))
  })
  draw()
}
function release(e){
  if(!drag||drag.id!==e.pointerId)return
  const {axis,x,y}=drag,dx=e.clientX-x,dy=e.clientY-y
  drag=null
  if(!axis)return
  document.body.classList.remove('dragging')
  choices.forEach(b=>{b.style.opacity='';b.classList.remove('selected')})
  if(e.type==='pointerup'){
    if(axis==='x'&&Math.abs(dx)>=Math.min(65,W*.11)){go(1,Math.sign(dx));return}
    if(axis==='y'&&Math.abs(dy)>40)step(-Math.sign(dy))
  }
  if(axis==='x'){fill=angle=180;draw()}
}
cover.onpointerup=cover.onpointercancel=cover.onlostpointercapture=release
$('#home').onclick=()=>go(-1)
$('#explore').onclick=()=>go(0)
$('#contact').onclick=$('#request').onclick=()=>go(5)
$('#change').onclick=()=>go(2)
$('#results').onclick=()=>go(4)
$('[name=role]').oninput=()=>edited=true
$('form').onsubmit=e=>{
  e.preventDefault()
  const labels=['称呼','公司','岗位','联系方式','招聘需求']
  const text=Array.from(new FormData(e.target).values(),(value,i)=>labels[i]+'　'+value.trim()).join('\n')
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob(['\uFEFF'+text],{type:'text/plain;charset=utf-8'}))
  link.download='FindU-招聘需求单.txt';link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
  $('#status').textContent='已生成本地需求单，尚未发送给 FindU。'
}
$('#switcher').onclick=()=>go(1,-dir)
$('#next').onclick=()=>stage===5?go(-1):step(1)
function pauseUI(){
  document.documentElement.classList.toggle('paused',paused)
  $('#pause').classList.toggle('off',paused)
  $('#pause').ariaLabel=paused?'继续扫描':'暂停扫描'
}
$('#pause').onclick=()=>{paused=!paused;pauseUI();if(stage===3&&!busy)showCase();reveal();draw()}
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
if(!document.fullscreenEnabled)$('#full').hidden=true
let lastWheel=0,total=0
addEventListener('wheel',e=>{
  if(e.ctrlKey||ignoreGesture(e))return
  const now=performance.now()
  if(now-lastWheel>180)total=0
  lastWheel=now
  if(busy||total===null)return
  total+=e.deltaY*(e.deltaMode?32:1)
  if(Math.abs(total)>35){step(Math.sign(total));total=null}
})
function ignoreGesture(e){
  const panel=screen(stage)
  return e.target.closest('form,#log')||panel.scrollHeight>panel.clientHeight+1
}
let touch
addEventListener('touchstart',e=>touch=e.touches[0].clientY)
addEventListener('touchend',e=>{
  if(e.target.closest('#cover')||ignoreGesture(e))return
  const dy=touch-e.changedTouches[0].clientY
  if(Math.abs(dy)>40)step(Math.sign(dy))
})
addEventListener('keydown',e=>{
  if(e.target.closest('form'))return
  if(e.key==='Escape')go(0)
  if(e.key==='ArrowDown')step(1)
  if(e.key==='ArrowUp')step(-1)
  if(e.key==='ArrowLeft')go(1,-1)
  if(e.key==='ArrowRight')go(1,1)
})
addEventListener('resize',resize)
pauseUI();render();resize();requestAnimationFrame(tick)
