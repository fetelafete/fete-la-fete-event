/* Les avis publiés sont ajoutés manuellement à avis-clients.json, sans données privées. */
(function(){
  'use strict';
  const area=document.querySelector('[data-site-reviews]');
  const form=document.getElementById('form-avis');
  const starValue=document.getElementById('note-selectionnee');
  if(form){
    const status=document.getElementById('avis-status');
    form.addEventListener('change',function(e){
      if(e.target.name==='note'&&starValue) starValue.textContent=e.target.value+' / 5';
    });
    if(window.fetch&&window.FormData){
      form.addEventListener('submit',async function(e){
        e.preventDefault();
        const button=form.querySelector('button[type=submit]');
        button.disabled=true;
        status.dataset.state='';
        status.textContent='Envoi en cours…';
        try{
          const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
          if(!response.ok) throw new Error('Envoi non confirmé');
          form.reset();
          if(starValue) starValue.textContent='Sélectionnez une note.';
          status.dataset.state='success';
          status.textContent='Merci ! Votre avis a bien été envoyé. Il sera examiné avant toute publication.';
        }catch(error){
          status.dataset.state='error';
          status.textContent='L’envoi n’a pas pu être confirmé. Veuillez réessayer ou nous contacter par e-mail.';
        }finally{button.disabled=false;}
      });
    }
  }
  if(!area)return;
  const list=area.querySelector('[data-reviews-list]');
  const summary=area.querySelector('[data-reviews-summary]');
  const isHome=area.hasAttribute('data-home-reviews');
  function addText(parent,tag,cls,value){
    const el=document.createElement(tag);el.className=cls;el.textContent=value;parent.appendChild(el);return el;
  }
  fetch('/avis-clients.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw Error();return r.json();}).then(function(data){
    if(!Array.isArray(data))throw Error();
    const reviews=data.filter(function(r){return r&&Number.isInteger(r.note)&&r.note>=1&&r.note<=5&&typeof r.nom==='string'&&r.nom.trim()&&typeof r.message==='string'&&r.message.trim()&&typeof r.date==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&!Number.isNaN(Date.parse(r.date));}).sort(function(a,b){return b.date.localeCompare(a.date);});
    if(!reviews.length){if(!isHome)summary.textContent='Aucun avis recueilli directement sur notre site n’a encore été publié.';return;}
    const average=reviews.reduce(function(sum,r){return sum+r.note;},0)/reviews.length;
    summary.textContent=average.toLocaleString('fr-FR',{maximumFractionDigits:1})+'/5 · '+reviews.length+' avis publié'+(reviews.length>1?'s':'')+' recueilli'+(reviews.length>1?'s':'')+' sur notre site';
    (isHome?reviews.slice(0,3):reviews).forEach(function(r){
      const card=document.createElement('article');card.className='avis-card';
      const stars=addText(card,'p','avis-stars','★'.repeat(r.note)+'☆'.repeat(5-r.note));stars.setAttribute('aria-label',r.note+' étoiles sur 5');
      addText(card,'p','avis-quote',r.message);
      addText(card,'p','avis-name',r.nom);
      const submitted=new Date(r.date+'T12:00:00Z').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
      addText(card,'p','avis-meta',(typeof r.type==='string'&&r.type?r.type+' · ':'')+'Avis reçu le '+submitted);
      list.appendChild(card);
    });
    area.hidden=false;
  }).catch(function(){if(!isHome)summary.textContent='Les avis ne peuvent pas être chargés pour le moment.';});
})();
