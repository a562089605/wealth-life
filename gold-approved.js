(() => {
 const imageRoot='assets/finance/gold-approved/';
 function place(frame,node,[left,top,width,height],style=''){
  node.classList.add('gold-approved-slot');
  if(style)node.classList.add(style);
  Object.assign(node.style,{left:left+'%',top:top+'%',width:width+'%',height:height+'%'});
  frame.append(node);
  return node;
 }
 function text(frame,value,bounds,style='gold-approved-value'){
  const node=document.createElement('span');
  node.textContent=value;
  return place(frame,node,bounds,style);
 }
 function hit(frame,button,bounds,label){
  if(label)button.classList.add('gold-approved-live-button');
  return place(frame,button,bounds,'gold-approved-hit');
 }
 function mount(kind,configure){
  const data=$('eventData');
  const marker=document.createElement('span');
  marker.hidden=true;
  data.append(marker);
  const image=new Image();
  image.alt='';
  image.src=imageRoot+kind+'.webp';
  image.decode().then(()=>{
   if(!marker.isConnected||!data.closest('.event-active'))return;
   const frame=document.createElement('section');
   frame.className='gold-approved gold-approved-'+kind;
   frame.setAttribute('aria-label',$('eventTitle').textContent);
   frame.append(image);
   configure(frame);
   const close=document.createElement('button');
   close.type='button';
   close.textContent='关闭';
   close.onclick=()=>$('eventClose').click();
   hit(frame,close,kind==='overview'?[85.5,2,11,6]:[86.5,2,11,7]);
   data.replaceChildren(frame);
   data.style.display='block';
  },()=>marker.remove());
 }
 function overview({date,price,chart,value,cash,actions,lots,entry,back}){
  mount('overview',frame=>{
   text(frame,date,[33,1.75,34,3.1],'gold-approved-date');
   text(frame,price,[53,27,37,4.1]);
   text(frame,value,[61,50.6,29,3.15]);
   text(frame,cash,[61,54.7,29,3.15]);
   const chartPanel=document.createElement('div');
   chartPanel.setAttribute('aria-label','金价走势');
   const graph=chart.querySelector('svg');
   graph.setAttribute('preserveAspectRatio','none');
   chartPanel.append(graph,chart.lastElementChild);
   place(frame,chartPanel,[7.1,36.9,86,11.25],'gold-approved-chart');
   hit(frame,actions[0],[6.5,59.3,42,6]);
   hit(frame,actions[1],[50.5,59.3,42,6]);
   const list=document.createElement('div');
   list.className='gold-approved-lots';
   list.tabIndex=0;
   list.setAttribute('role','region');
   list.setAttribute('aria-label','逐笔卖出');
   lots.forEach((button,index)=>{
    const fullLabel=button.textContent;
    const value=fullLabel.split(' · ').at(-1);
    button.textContent='';
    button.setAttribute('aria-label',fullLabel);
    for(const line of ['第 '+(index+1)+' 笔',value,'卖出']){
     const span=document.createElement('span');
     span.textContent=line;
     button.append(span);
    }
    list.append(button);
   });
   if(!lots.length)list.textContent='暂无持仓';
   place(frame,list,[7,70.8,86,16.5]);
   hit(frame,entry,[5.5,89.4,44,7]);
   hit(frame,back,[50,89.4,44,7],back.textContent!=='返回储蓄与投资');
  });
 }
 function investment(kind,value,rows){
  const buttons=[...$('actions').children];
  mount(kind,frame=>{
   const position=kind==='position';
   text(frame,(position?'黄金 · 当前持有 ':'本次买入 ')+value,
    position?[18,45.5,64,6.5]:[24,45.5,52,6.5],'gold-approved-badge');
   rows.forEach(([,value],index)=>text(frame,value,[51,55.1+index*8.05,42,6.25]));
   hit(frame,buttons[0],[4.1,83.3,47,10]);
   hit(frame,buttons[1],[52.8,83.3,43,10]);
  });
 }
 function settings(input){
  const [save,back]=$('actions').children;
  const date=$('eventMonth').textContent;
  mount('settings',frame=>{
   const warning=$('eventDesc').textContent;
   text(frame,date,[30,14,40,4.7],'gold-approved-badge');
   if(warning.includes('未保存'))text(frame,warning,[10,46,80,10],'gold-approved-notice');
   input.setAttribute('aria-label','每月买入金额（美元，填 0 停止）');
   place(frame,input,[8.5,67,83,8.1],'gold-approved-input');
   hit(frame,save,[3.9,85,47,10]);
   hit(frame,back,[52,85,44,10]);
  });
 }
 function saved(amount,back){
  const enabled=amount>0;
  const title=enabled?'黄金定投已保存':'黄金定投已停止';
  showEvent('黄金定投',title,enabled?'月末按游戏报价自动买入，现金不足时跳过当月。保存时不扣款。':'黄金定投已停止。',[
   ['每月定投金额',priceText(amount)]
  ],[['返回黄金',back,true]]);
  if($('eventTitle').textContent!==title)return;
  window.modalReturn=back;
  const button=$('actions').firstElementChild;
  mount('saved',frame=>{
   if(!enabled){
    text(frame,title,[16,7.1,68,8],'gold-approved-stopped-title');
    text(frame,'已停止每月自动买入黄金',[10,62.6,80,17],'gold-approved-notice');
   }
   text(frame,priceText(amount),[59,51.7,32,6.7]);
   hit(frame,button,[15,83.1,70,11.5]);
  });
 }
 window.GoldApproved={overview,investment,settings,saved};
})();
