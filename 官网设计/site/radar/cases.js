// Each scenario is an illustrative conversation, independent of the company totals.
const scenarios=[
  [
    ['我负责课程中台重构，首页快了一倍。','“快一倍”缺少测量口径，团队成果也没有拆到个人。','我改了首屏加载顺序。同一机型下，首屏中位耗时从 4 秒降至 2 秒。','同一后端版本下做了分组对照。弱网场景还没测。','建议复试。请候选人带上分组记录，复核弱网表现。',[1,0,1,5,6]],
    ['我把一家新店的首月客流做到了三千人。','客流可能来自开业优惠，单看人数无法判断留存。','我给每个渠道配置独立券码，按首单来源跟踪复购。','停补后社群客复购更高，但社群里也有老店顾客。','暂不归因于新客运营。补看排除老客后的分组复购率。',[0,5,1,5,6]],
    ['供应商晚了两周，我把交付日期抢回来了。','按时交付的代价不清楚，需要核对责任和风险。','我把订单拆给两家通过验证的供应商，关键件优先。','加急费多了 8%，但没有压缩验收时间。','建议复试。对照加急审批和验收单，核实成本与质量。',[4,3,2,3,6]]
  ],
  [
    ['门店离我家不远，晚班也可以。','住得近不代表能赶上末班车。','晚班 22 点结束，末班车 22 点 10 分，步行要 15 分钟。','周末可以排班，但晚班回家没有其他交通方式。','暂缓约面。由人工确认早班空缺，再联系候选人。',[0,1,1,2,6]],
    ['能接受电话销售，我主要想知道收入。','候选人可能把提成算进了固定底薪。','我之前以为招聘页的综合薪资就是底薪。','了解底薪后愿意外呼，但想确认试用期提成。','转人工核实提成规则。双方确认后再发面试邀请。',[0,3,3,4,6]],
    ['我可以轮班，下周就能上班。','轮班意愿还没有覆盖夜班和节假日。','两种班次都可以，我需要提前一周知道排班。','下周三办完离职，周四可以到岗。','记录最早到岗日，确认排班通知周期后约面。签到后再计到面。',[0,2,2,5,6]]
  ]
]
function showCase(){
  clearTimeout(typing)
  const pro=dir<0,role=lines[dir].jobs[job],sample=scenarios[pro?0:1][job]
  const levels=pro?['锚定','缺口识别','分支追问','反证测试','收敛判定']:['岗位告知','意向识别','条件核实','异常复核','约面判断']
  const checks=pro?['尺度','归属','权衡','代价','失败','归因','边界']:['工作内容','通勤','排班','薪资','试用期','到岗','约面']
  const prompts=[role[3][0],sample[1],role[3][1],role[3][3],sample[4]]
  if(pro&&job===1)prompts[2]='你如何追踪不同渠道带来的顾客？'
  if(pro&&job===2)prompts[2]='你做了什么调整，为什么这样选？'
  if(pro&&job===0)prompts[2]='你改了哪一部分？怎么测量提速？'
  if(!pro){
    prompts[0]=['看过门店地址和班次后，通勤方便吗？','看过岗位说明后，能接受每天外呼吗？','看过排班表后，什么时候能到岗？'][job]
    prompts[2]=['晚班下班后，还赶得上末班车吗？','底薪和提成分开算，与你的预期一致吗？','夜班和节假日轮班都可以吗？'][job]
    prompts[3]=['周末晚班还有其他回家方式吗？','接受外呼工作吗？薪资还有疑问吗？','哪一天能正式到岗？'][job]
  }
  $('#context').textContent='05　/　'+role[1]+'　·　'+role[0]+'　/　案例示意'
  $('#caseTitle').textContent=role[2]
  $('#checkTitle').textContent=pro?'七类缺口 / GAPS':'七项核实 / CHECKS'
  $('#levels').innerHTML=levels.map((label,i)=>'<button>L'+(i+1)+(innerWidth<=650?'\n':'　')+label+'</button>').join('')
  $('#gaps').innerHTML=checks.map((label,i)=>'<div>0'+(i+1)+(innerWidth<=650?'\n':'　')+label+'</div>').join('')
  const rows=prompts.map((q,i)=>[i===1?'识别':i===4?'判断':'提问',q,sample[i]])
  function display(index,auto){
    clearTimeout(typing)
    const log=$('#log')
    $('#levels').querySelectorAll('button').forEach((b,i)=>{
      b.classList.toggle('current',i===index)
      b.onclick=()=>display(i,false)
    })
    $('#gaps').querySelectorAll('div').forEach((el,i)=>el.classList.toggle('current',i===sample[5][index]))
    log.innerHTML=''
    const parts=[]
    rows.slice(0,index+1).forEach(([label,q,a],i)=>{
      function append(key,value){
        const div=document.createElement('div')
        div.innerHTML='<span>'+key+'</span><section></section>'
        log.append(div)
        if(i===index)parts.push([div.lastChild,value])
        else div.lastChild.textContent=value
      }
      append(label,q)
      if(q!==a)append('回答',a)
    })
    let count=0
    function type(){
      if(busy)return
      let left=auto&&!paused?++count:Infinity
      for(const [el,value] of parts){
        el.parentElement.hidden=left<=0
        el.textContent=value.slice(0,Math.max(0,left))
        left-=value.length
      }
      log.scrollTop=log.scrollHeight
      if(left<0)typing=setTimeout(type,36)
      else if(auto&&!paused&&index<4)typing=setTimeout(()=>display(index+1,true),1150)
    }
    type()
  }
  $('#replay').onclick=()=>display(paused?4:0,true)
  display(paused?4:0,true)
}
