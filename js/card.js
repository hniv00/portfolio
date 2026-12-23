// Two printed hands support the edges, leaving all contact links usable.
import {site} from './content.js?v=34'

function hand(side){
 return `<span class="offering ${side}" aria-hidden="true"></span>`
}

export function businessCard({compact=false,who=1}={}){
 const links=`<a href="mailto:${site.email}">${site.email}</a><a href="${site.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>`
 return `<section class="meishi" data-who="${who}" aria-label="Veronika’s business card">
 <div class="exchange">
  <div class="calling-card">
   <svg class="postmark" aria-hidden="true" viewBox="0 0 70 42">
    <g fill="none" stroke="currentColor" stroke-width="1.7">
     <path id="postal-wave" d="M1 14q8 -5 16 0t16 0t16 0t16 0"/>
     <use href="#postal-wave" y="6"/><use href="#postal-wave" y="12"/>
    </g>
   </svg>
   <strong class="card-name">${site.name}</strong>
   <span class="card-role">${site.tagline.replace(' · ','<br>')}</span>
   <div class="card-links">${links}</div>
  </div>
  ${compact?'':hand('left')+hand('right')}
 </div>
 </section>`
}
