/* Secretaria IA · landing de producción (secretariaiapremium.com).
 * Conversiones existentes de Google Ads (formulario y clic en teléfono) vía gtag + Consent Mode.
 * El clic en WhatsApp envía un evento gtag, no una acción de conversión nueva. */
(function(){'use strict';
var STAGING=false, WEB3FORMS_KEY='5dedf6c3-c29d-44ff-9613-41d0ce4189f7', ADS_ID='AW-18597096565', CONV_FORM='rk7NCKqV7L8dEPXY5KNF', CONV_TEL='H6OmCK2V7L8dEPXY5KNF';
function conv(l){if(typeof gtag==='function')gtag('event','conversion',{send_to:ADS_ID+'/'+l});}
/* Eventos GA4 (click_whatsapp, click_telefono, formulario_enviado). Se envían SOLO al flujo de GA4 (send_to),
   nunca a Google Ads, para no duplicar las conversiones de Ads. No incluyen datos personales. */
function ga4(name,params){var id=window.GA4_ID;if(typeof gtag!=='function'||!id||!/^G-(?!PENDIENTE)[A-Z0-9]{6,}$/.test(id))return;
 var o={send_to:id};for(var k in (params||{}))o[k]=params[k];gtag('event',name,o);}
function ubic(a){if(!a)return '';if(a.closest('.wa-float'))return 'flotante';if(a.closest('.mbar'))return 'barra_movil';
 if(a.closest('header'))return 'cabecera';if(a.closest('#cbm'))return 'popup_llamada';if(a.closest('#fok,#cb-ok'))return 'gracias';
 if(a.closest('footer'))return 'pie';if(a.closest('form'))return 'formulario';return 'pagina';}
var q=new URLSearchParams(location.search);
/* Variante A/B: ?v=b muestra el titular B */
var v=q.get('v')==='b'?'b':'a';
if(v==='b'){var h=document.querySelector('[data-ab-h1]');if(h)h.innerHTML='No solo atendemos a tus clientes. <span class="hl">También te ayudamos a conseguirlos.</span>';
 var l=document.querySelector('[data-ab-lead]');if(l)l.innerHTML='<span class="lead-d">Cristina, tu secretaria con IA, coge todas tus llamadas las 24 horas. Y nuestro equipo de marketing te ayuda a que suenen más, con Google Ads.</span><span class="lead-m">Cristina coge tus llamadas 24/7. Nosotros te traemos más.</span>';}
var fv=document.getElementById('f-var');if(fv)fv.value=v;
var g=document.getElementById('f-gclid');if(g)g.value=q.get('gclid')||q.get('gbraid')||q.get('wbraid')||'';
var u=[];['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(function(k){if(q.get(k))u.push(k+'='+q.get(k));});
var ut=document.getElementById('f-utm');if(ut)ut.value=u.join('&');
/* Clic en teléfono = conversión secundaria */
document.addEventListener('click',function(e){
 var t=e.target.closest&&e.target.closest('a[href^="tel:"]');if(t){conv(CONV_TEL);ga4('click_telefono',{link_url:t.getAttribute('href'),ubicacion:ubic(t)});}
 var w=e.target.closest&&e.target.closest('a[href*="wa.me"]');
 if(w){if(typeof gtag==='function')gtag('event','whatsapp',{send_to:ADS_ID,event_category:'contacto',event_label:'Escríbenos por WhatsApp'});
  ga4('click_whatsapp',{ubicacion:ubic(w)});}
});
document.querySelectorAll('[data-plan]').forEach(function(b){b.addEventListener('click',function(){var f=document.getElementById('f-plan');if(f)f.value=b.getAttribute('data-plan')||'';});});
/* Ir al formulario con foco */
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-go-form]');if(!a)return;e.preventDefault();
 var c=document.getElementById('prueba');c.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(function(){var i=c.querySelector('input');if(i)i.focus({preventScroll:true});},450);});
/* Calculadora: solo datos del usuario */
var n=document.getElementById('c-n'),p=document.getElementById('c-p'),val=document.getElementById('c-v'),out=document.getElementById('c-out');
function calc(){var a=parseFloat(n.value),b=parseFloat(p.value),c=parseFloat(val.value);
 if(!(a>=0&&b>=0&&c>=0)||n.value===''||p.value===''||val.value===''){out.innerHTML='<span>Rellena los tres datos para ver tu estimación.</span>';return;}
 b=Math.min(b,10);var r=Math.round(a*(b/10)*c);
 out.innerHTML='<span>Con tus datos, podrías estar dejando de ingresar unos</span><b>'+r.toLocaleString('es-ES')+' € al mes</b><span>Cristina: planes desde 59 €/mes + IVA.</span>';}
[n,p,val].forEach(function(i){i.addEventListener('input',calc);});
/* Formulario */
var f=document.getElementById('leadform'),err=document.getElementById('ferr'),ok=document.getElementById('fok');
var enviando=false,enviado=false,btn=f.querySelector('[type="submit"]');
f.addEventListener('submit',function(e){e.preventDefault();err.hidden=true;
 if(enviando||enviado)return;
 var tel=(f.telefono.value||'').replace(/\D/g,'');
 if(!f.nombre.value.trim()){err.textContent='Escribe tu nombre.';err.hidden=false;return;}
 if(tel.length<9||tel.length>15){err.textContent='Revisa el teléfono: necesitamos 9 cifras.';err.hidden=false;f.telefono.focus();return;}
 if(!f.privacidad.checked){err.textContent='Marca la casilla de privacidad para poder llamarte.';err.hidden=false;return;}
 if(f._honey.checked)return;
 function done(){if(enviado)return;enviado=true;enviando=false;f.hidden=true;ok.hidden=false;conv(CONV_FORM);ga4('formulario_enviado',{formulario:'principal',variante:v});}
 if(STAGING||!WEB3FORMS_KEY){done();return;}
 enviando=true;if(btn)btn.disabled=true;
 var d=new FormData(f);d.append('access_key',WEB3FORMS_KEY);d.append('from_name','Landing Secretaria IA');d.append('subject','Nueva solicitud - Prueba gratis Secretaria IA (variante '+v+')');
 fetch('https://api.web3forms.com/submit',{method:'POST',body:d}).then(function(r){return r.json();}).then(function(j){if(j.success)done();else throw 0;})
 .catch(function(){enviando=false;if(btn)btn.disabled=false;err.innerHTML='No hemos podido enviar tus datos. Llámanos al <a href="tel:+34639792807">639 792 807</a>.';err.hidden=false;});});

/* Popup «Quiero que me llaméis»: mismo Web3Forms y misma conversión de formulario; el asunto marca la solicitud de llamada */
(function(){
var m=document.getElementById('cbm');if(!m)return;
var cf=document.getElementById('cbform'),cerr=document.getElementById('cb-err'),cok=document.getElementById('cb-ok'),cform=document.getElementById('cbm-form'),last=null;
var a=document.getElementById('cb-gclid');if(a)a.value=g?g.value:'';
var b=document.getElementById('cb-utm');if(b)b.value=ut?ut.value:'';
var c=document.getElementById('cb-var');if(c)c.value=v;
function open(){last=document.activeElement;m.hidden=false;document.body.classList.add('cbm-open');setTimeout(function(){var i=cf.querySelector('input[name=nombre]');if(i)i.focus({preventScroll:true});},60);}
function close(){m.hidden=true;document.body.classList.remove('cbm-open');if(last&&last.focus)last.focus();}
document.addEventListener('click',function(e){
 if(e.target.closest&&e.target.closest('[data-callback]')){e.preventDefault();open();return;}
 if(!m.hidden&&e.target.closest&&e.target.closest('[data-cb-close]'))close();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)close();});
cf.addEventListener('input',function(){cerr.hidden=true;});
var cenviando=false,cenviado=false,cbtn=cf.querySelector('[type="submit"]');
cf.addEventListener('submit',function(e){e.preventDefault();cerr.hidden=true;
 if(cenviando||cenviado)return;
 var tel=(cf.telefono.value||'').replace(/\D/g,'');
 if(!cf.nombre.value.trim()){cerr.textContent='Escribe tu nombre.';cerr.hidden=false;return;}
 if(tel.length<9||tel.length>15){cerr.textContent='Revisa el teléfono: necesitamos 9 cifras.';cerr.hidden=false;cf.telefono.focus();return;}
 if(!cf.privacidad.checked){cerr.textContent='Marca la casilla de privacidad para poder llamarte.';cerr.hidden=false;return;}
 if(cf._honey.checked)return;
 function done(){if(cenviado)return;cenviado=true;cenviando=false;cform.hidden=true;cok.hidden=false;conv(CONV_FORM);ga4('formulario_enviado',{formulario:'popup_llamada',variante:v});}
 if(STAGING||!WEB3FORMS_KEY){done();return;}
 cenviando=true;if(cbtn)cbtn.disabled=true;
 var d=new FormData(cf);d.append('access_key',WEB3FORMS_KEY);d.append('from_name','Landing Secretaria IA');d.append('subject','SOLICITUD DE LLAMADA - Quiero que me llaméis - Secretaria IA (variante '+v+')');
 fetch('https://api.web3forms.com/submit',{method:'POST',body:d}).then(function(r){return r.json();}).then(function(j){if(j.success)done();else throw 0;})
 .catch(function(){cenviando=false;if(cbtn)cbtn.disabled=false;cerr.innerHTML='No hemos podido enviar tus datos. Llámanos al <a href="tel:+34639792807">639 792 807</a>.';cerr.hidden=false;});});
})();
})();
