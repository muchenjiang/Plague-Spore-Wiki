'use strict'
const $=s=>document.querySelector(s)
const main=$('main'), nav=$('nav'), input=$('#search'), results=$('#results')
const items=window.guide, lookup=id=>items.find(x=>x.id===id)
const icon=(name)=>'<img width="40" height="40" src="icons/'+name+'.png" alt="">'
const heading=(text)=>'<span class="category">'+text+'</span>'
const index=[]
let group='', current=-1
for(const page of items){
 if(page.group!==group){ group=page.group; nav.insertAdjacentHTML('beforeend',heading(group)) }
 nav.insertAdjacentHTML('beforeend','<a href="#'+page.id+'">'+icon(page.icon)+page.label+'</a>')
 const tmp=document.createElement('article')
 tmp.innerHTML=page.html
 let num=0,part={id:page.id,page,caption:page.title,lines:[page.label+' '+page.title]}
 index.push(part)
 for(const el of tmp.children){
   if(el.tagName==='H2'){
     el.id=page.id+'-'+(++num)
     part={id:el.id,page,caption:el.textContent,lines:[]}
     index.push(part)
   } else if(el.tagName==='TABLE'){
     for(const tr of el.querySelectorAll('tbody tr'))part.lines.push([...tr.cells].map(x=>x.textContent.trim()).join(' · '))
   } else part.lines.push(el.textContent.trim())
 }
 for(const table of tmp.querySelectorAll('table')){
   const wrap=document.createElement('div')
   wrap.className='table';wrap.tabIndex=0
   table.replaceWith(wrap);wrap.append(table)
 }
 page.body=tmp.innerHTML
}
const hero='<section class="hero"><div><div class="eyebrow">饥荒联机版　/　模组手册　·　v3.0.1</div><h1>瘟疫孢子</h1><p>游戏内按 Esc 打开手册，或在聊天框输入 /plaguehelp。</p><div class="actions"><a href="#start">新手入门 <span>→</span></a><a href="#recipes">查看配方</a></div></div></section>'
const shortcuts='<div class="shortcuts">'+[['core','六阶供奉'],['boss','母体攻略'],['ammo','弹药效果'],['caves','三色树种']].map(([id,label])=>'<a href="#'+id+'">'+icon(lookup(id).icon)+'<b>'+label+'</b><span>›</span></a>').join('')+'</div>'
function drawer(open){
 $('#side').classList.toggle('open',open)
 $('#shade').hidden=!open;$('#menu').setAttribute('aria-expanded',String(open))
 document.body.classList.toggle('locked',open)
}
function dismiss(){
 results.hidden=true
 current=-1
}
function render(){
 const fragment=location.hash.slice(1)
 if(fragment==='content'){main.focus();return}
 const page=lookup(fragment.split('-')[0])||items[0],pos=items.indexOf(page)
 const home=page.id==='home'
 document.title=(home?'瘟疫孢子 · Plague Spore':page.label+' · 瘟疫孢子')+' | 中文玩家手册'
 nav.querySelectorAll('a').forEach(a=>a.hash==='#'+page.id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 const sections=index.filter(p=>p.page===page&&p.id!==page.id)
 const title='<div class="crumb"><a href="#home">手册首页</a>　/　'+page.group+'</div><h1>'+page.title+'</h1>'
 const links='<div class="contents">'+sections.map(s=>'<a href="#'+s.id+'">'+s.caption+'</a>').join('')+'</div>'
 const foot=(home?'':'<div class="pager">'+[items[pos-1],items[pos+1]||items[0]].map((n,i)=>'<a href="#'+n.id+'">'+(i?'':'←　')+n.label+(i?'　→':'')+'</a>').join('')+'</div>')+'<footer>瘟疫孢子　·　v3.0.1 <a href="https://github.com/muchenjiang/Plague-Spore-Wiki/wiki/'+encodeURIComponent(page.file)+'" target="_blank" rel="noopener">在 GitHub 阅读 ↗</a></footer>'
 main.dataset.page=page.id
 main.innerHTML=(home?hero+shortcuts:title+links)+'<article>'+page.body+'</article>'+foot
 drawer(false);dismiss()
 const anchor=document.getElementById(fragment)
 if(anchor&&anchor.matches('h2'))anchor.scrollIntoView()
 else window.scrollTo(0,0)
}
function search(){
 current=-1
 results.replaceChildren()
 const terms=input.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
 if(!terms.length){dismiss();return}
 const matches=[]
 for(const entry of index){
   const {caption,lines,page}=entry
   const prefix=(page.label+' '+caption).toLowerCase()
   let best=-1,line=''
   for(const piece of lines){
      const t=piece.toLowerCase()
      if(!terms.every(q=>t.includes(q)||prefix.includes(q)))continue
      const score=terms.reduce((s,q)=>s+(page.label===q?13:0)+(caption.includes(q)?7:0)+(t.startsWith(q)?6:t.includes(q)?3:0),0)
      if(score>best){best=score;line=piece}
   }
   if(best>=0)matches.push({...entry,score:best,line})
 }
 matches.sort((a,b)=>b.score-a.score)
 const count=document.createElement('div')
 count.className='resultTitle'
 count.textContent=matches.length?'找到 '+matches.length+' 个相关段落':'没有匹配内容，试试「毒棘」「归巢」或「护盾」'
 results.append(count)
 for(const r of matches){
   const a=document.createElement('a'), b=document.createElement('b'),s=document.createElement('small')
   a.href='#'+r.id
   b.textContent=r.page.label+'　/　'+r.caption
   const start=Math.max(0,r.line.toLowerCase().indexOf(terms[0])-20)
   s.textContent=(start?'…':'')+r.line.slice(start,start+96)
   a.append(b,s);results.append(a)
 }
 results.hidden=false
}
input.addEventListener('input',e=>{if(!e.isComposing)search()})
input.addEventListener('compositionend',search)
input.addEventListener('focus',()=>{drawer(false);search()})
input.addEventListener('click',search)
input.addEventListener('keydown',e=>{
 if(e.isComposing||results.hidden)return
 const rows=[...results.querySelectorAll('a')]
 if(!rows.length)return
 if(e.key==='Enter'){e.preventDefault();rows[Math.max(current,0)].click()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault()
   current=e.key==='ArrowDown'?(current+1)%rows.length:current<=0?rows.length-1:current-1
   rows.forEach((a,i)=>a.classList.toggle('chosen',i===current))
   rows[current].scrollIntoView({block:'nearest'})
 }
})
$('#menu').onclick=()=>drawer(!$('#side').classList.contains('open'))
$('#shade').onclick=()=>drawer(false)
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){dismiss();drawer(false);input.blur()}
 if(e.key==='/'&&document.activeElement!==input&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
   e.preventDefault();input.focus();input.select()
 }
})
document.addEventListener('click',e=>{
 if(!e.target.closest('.find'))dismiss()
 const a=e.target.closest('a[href^="#"]')
 if(!a)return
 drawer(false)
 if(results.contains(a)){dismiss();input.blur();input.value=''}
 if(a.hash===location.hash){e.preventDefault();render()}
})
window.addEventListener('hashchange',render)
window.addEventListener('resize',()=>{if(innerWidth>820)drawer(false)})
render()
