// Two printed hands support the edges, leaving all contact links usable.
import {site} from './content.js?v=26'

function hand(side){
 return `<svg class="offering ${side}" aria-hidden="true" viewBox="0 0 170 150">
  <defs><pattern id="screen-${side}" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(27)"><circle cx="1" cy="1" r=".72" fill="#18171c"/></pattern></defs>
  <g stroke="#19171a" stroke-linejoin="round" stroke-width="2">
   <path fill="#f3e7d2" d="M22 96Q57 81 65 52L77 27Q81 14 89 17L103 26L91 48L103 68L152 74Q164 77 156 85L145 88Q154 97 142 101L132 102Q134 111 120 113L104 116Q87 128 68 130L39 147Z"/>
   <path fill="url(#screen-${side})" stroke="none" d="M34 99L69 66L157 79L154 86L140 91L148 97L109 115L77 124L54 138Z"/>
   <path fill="none" d="M142 88L113 87Q97 92 87 90M134 102L109 102L93 106M81 63Q63 76 72 91"/>
   <path fill="#fff3db" d="M33 87L45 80L90 133L68 149Z"/>
   <path fill="#1b1a1e" d="M0 94L37 78L79 147L0 150Z"/>
   <path stroke="#bcb29e" d="M1 103L32 88M54 132L31 95" />
   <path fill="#f6ebd6" d="M65 66Q66 48 81 36L101 12Q112 2 118 10Q123 18 115 31L98 56Q95 76 78 82"/>
   <path fill="url(#screen-${side})" stroke="none" d="M79 81Q94 69 92 52L115 24L118 16L115 30L98 57Q94 78 79 81Z"/>
   <path fill="none" stroke-width="1" d="M102 19Q108 11 115 12Q119 19 109 26ZM91 35L99 41M89 38L96 44"/>
  </g></svg>`
}

const vcard=[
 'BEGIN:VCARD','VERSION:3.0','N:Hniličková;Veronika;;;','FN:'+site.name,
 'TITLE:'+site.jobTitle,'EMAIL;TYPE=INTERNET:'+site.email,'URL:'+site.linkedin,'END:VCARD',''
].join('\r\n')

export function businessCard({compact=false}={}){
 const links=`<a href="mailto:${site.email}">${site.email}</a><a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>`
 return `<section class="meishi" aria-label="Veronika’s business card">
 <div class="exchange">
  <div class="calling-card"><strong>${site.name}</strong><span>${site.tagline.replace(' · ','<br>')}</span>${links}</div>
  ${compact?'':hand('left')+hand('right')}
 </div>
 ${!compact?`<div class="card-actions">
  <a download="Veronika-Hnilickova.vcf" href="data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}">Save contact ↓</a>
 </div>`:''}</section>`
}

export function bindCard(main){
 const card=main.querySelector('.meishi')
 card.querySelector('[download]').addEventListener('click',()=>card.classList.add('received'))
}
