// 从本项目的 Wiki 工作副本构建静态页面。仅编译审核过的 Markdown。
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {marked} from 'marked'
const source=process.argv[2]
if(!source) throw new Error('请指定 Wiki 副本路径')
const chapters=[
 ['Home','手册首页','home','plague_core','导览'],
 ['游戏内手册','游戏内手册','guide','plague_launcher','导览'],
 ['新手入门','新手入门','start','plague_shield','导览'],
 ['配方图鉴','配方图鉴','recipes','spore_particle','图鉴与战斗'],
 ['生物与材料','生物与材料','materials','dead_eye','图鉴与战斗'],
 ['装备与修补','装备与修补','gear','plague_armor','图鉴与战斗'],
 ['弹药与爆燃','弹药与爆燃','ammo','plague_launcher','图鉴与战斗'],
 ['菌丝母体','菌丝母体','boss','plague_awakener','图鉴与战斗'],
 ['核心与共生','核心与共生','core','dormant_spore_core','领地与生态'],
 ['菌丝建筑','菌丝建筑','buildings','plague_homing_node','领地与生态'],
 ['投喂与空壳兵','投喂与空壳兵','feeding','corrupt_berry','领地与生态'],
 ['洞穴与蘑菇树','洞穴与蘑菇树','caves','plague_mushseed_blue','领地与生态'],
 ['房主指南','房主指南','server','plague_ward','联机设置']
]
const pages=chapters.map(([file,label,id,icon,group])=>{
 const text=readFileSync(resolve(source,file+'.md'),'utf8').replace(/\r/g,'').split('\n---\n')[0].trim()
 const title=file==='Home'?'瘟疫孢子':text.match(/^# (.*)/)[1]
 let body=text.substring(text.indexOf('\n')+1).trim()
 if(id==='home') body=body.slice(body.indexOf('## '))
 body=body.replaceAll('https://raw.githubusercontent.com/muchenjiang/Plague-Spore-Wiki/main/icons/','icons/')
    .replace(/https:\/\/github\.com\/muchenjiang\/Plague-Spore-Wiki\/wiki\/([^)]+)/g,(_,slug)=>{
      const target=chapters.find(row=>row[0]===decodeURIComponent(slug))
      if(!target)throw Error(slug)
      return '#'+target[2]
    })
 if(/<(?!img src="icons\/[a-z_]+\.png" width="\d+" height="\d+" align="middle" alt="">)[a-z!/?]|javascript:|data:|onerror=/i.test(body))throw Error('存在未审核的标记 '+file)
 const html=marked.parse(body,{gfm:true})
 for(const asset of ['icons/'+icon+'.png', ...Array.from(html.matchAll(/src="([^"]+)"/g),m=>m[1])]){
    if(!existsSync(asset))throw Error('缺少图标 '+asset)
 }
 return {id,file,label,icon,group,title,html}
})
writeFileSync('pages.js','// 由 build.mjs 从 Wiki 生成\nwindow.guide = '+JSON.stringify(pages,null,2)+'\n')
console.log('已生成 '+pages.length+' 页')
