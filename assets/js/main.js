

const systems=[['01','Revenue Engines','Strengthening, diversifying and sustaining institutional revenue.','AI Development Office',[
['Revenue Growth & Sustainability','Revenue Diversification & Financial Sustainability Strategy','Revenue Intelligence Agent','Understand revenue dependencies and identify sustainable earned and contributed revenue opportunities.'],['Philanthropy & Fundraising','Fundraising & Development Transformation','Fundraising Intelligence Agent','Strengthen fundraising strategy, campaign planning and development capacity.'],['Grants & Corporate Partnerships','Institutional Funding & Partnership Strategy','Grant & Sponsorship Discovery Agent','Identify qualified funding opportunities and build a targeted partnership pipeline.']]],['02','Relationship Lifecycle','Transforming institutional relationships into long-term strategic assets.','AI Relationship Office',[
['Student, Family & Alumni Engagement','Student-to-Alumni Lifecycle Strategy','Alumni & Family Engagement Agent','Design engagement pathways that preserve relationships beyond enrollment.'],['Donor & Audience Development','Stakeholder Engagement & Retention Strategy','Donor & Audience Engagement Agent','Develop meaningful engagement and retention strategies.'],['Relationship Intelligence & Institutional Memory','Institutional Relationship & Data Strategy','Relationship Intelligence Agent','Organize authorized relationship histories and strengthen institutional knowledge.']]],['03','Operating Capabilities','Building the institutional capabilities necessary to sustain artistic excellence.','AI Executive Office',[
['Organizational & Governance Excellence','Institutional Operating Model & Governance Design','Governance & Institutional Knowledge Agent','Strengthen leadership accountability, governance and organizational design.'],['Operational Excellence','Business Process & Operational Transformation','Business Operations Agent','Improve administrative workflows and operational coordination.'],['AI & Digital Transformation','Institutional AI Readiness & Enablement Program','Executive Assistant Agent','Identify valuable AI use cases and establish responsible implementation practices.']]],['04','Execution Discipline','Transforming institutional strategy into measurable results.','AI Strategy & PMO',[
['Institutional Strategic Planning','Multiyear Strategic Plan & Implementation Roadmap','Strategic Planning Agent','Translate institutional ambitions into strategic priorities and milestones.'],['Strategic Execution & PMO','Strategic Execution & Transformation Office','PMO & Accountability Agent','Strengthen initiative management, risk tracking and accountability.'],['Performance & Impact Management','Institutional Performance & Impact Framework','Performance & Impact Intelligence Agent','Define meaningful KPIs and measure artistic, educational and community impact.']]]];

const drawer=document.querySelector('#drawer'),panel=document.querySelector('#panel');let previous;const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});function show(title,body){if(!drawer.open)previous=document.activeElement;panel.innerHTML=`<div class="panel-banner"><img src="assets/img/stagera-icon.svg" alt="Stagera" class="panel-banner__icon"></div><h2 id="drawerTitle">${title}</h2>${body}`;if(!drawer.open)drawer.showModal();drawer.scrollTop=0;document.body.style.overflow='hidden';}drawer.addEventListener('close',()=>{document.body.style.overflow='';previous?.focus()});document.querySelector('#close').onclick=()=>drawer.close();drawer.addEventListener('click',e=>{if(e.target===drawer)drawer.close()});const scope=o=>`<p>${o[3]}</p><div class="label">Strategic advisory</div><h3>${o[1]}</h3><p>Assessment, capability design and implementation roadmap.</p><div class="label">AI enablement</div><h3>${o[2]}</h3><p>Configuration, approved integration, testing and deployment; optional ongoing maintenance.</p>`;const office=s=>`<p>${s[2]}</p><h3>Integrated agents</h3><ul>${s[4].map(o=>`<li>${o[2]}</li>`).join('')}</ul><p>Agent monitoring, maintenance, quality assurance, optimization and agreed performance reporting. Scope and human oversight are agreed for each engagement.</p>`;document.querySelector('#systems').innerHTML=systems.map((s,i)=>`<article class="system"><div class="number">${s[0]}</div><h3><button data-system-detail="${i}"><span>${s[1]}</span><span aria-hidden="true">↗︎</span></button></h3>${s[4].map((o,j)=>`<button data-offer="${i},${j}"><span>${o[0]}</span><span aria-hidden="true">↗︎</span></button>`).join('')}<div class="office"><small>Managed service</small><button data-office="${i}">${s[3]} <span aria-hidden="true">↗︎</span></button></div></article>`).join('');
function list(k){if(['systems','offerings','agents','managed','advisory'].includes(k)){let names={systems:'The Four Systems',offerings:'Service offerings',agents:'AI agent portfolio',managed:'Managed Solutions',advisory:'Strategic advisory solutions'};show(names[k],systems.map((s,i)=>`<h3>${s[0]} · ${s[1]}</h3>${k==='managed'?`<button class="entry" data-office="${i}">${s[3]} ↗︎</button>`: (k==='systems'?`<p>${s[2]}</p>`:'')+s[4].map((o,j)=>`<details><summary>${o[k==='agents'?2:k==='advisory'?1:0]}</summary>${scope(o)}</details>`).join('')}`).join('')+(k==='agents'?'<p>All implementations require authorized data, testing and appropriate human approval.</p>':''));return}if(k==='chart'){show('Changing economics of arts institutions',`<p>Real change, 2019–2025 (preliminary).</p>${[['Foundation giving',7],['Unrestricted contributed revenue',-16],['Earned revenue',-27],['Ticket sales',-29],['Corporate support',-38],['Membership & subscriptions',-48]].map(([n,v])=>`<div>${n} <b>${v>0?'+':''}${v}%</b></div><div class="bar"><i style="width:${Math.abs(v)*2}%;background:${v>0?'#397c68':'#B79563'}"></i></div>`).join('')}<p class="source">Bars represent absolute magnitude; sign indicates direction. Broader nonprofit arts and culture sector. <a href="https://www.culturaldata.org/national-trends/national-trends-2026/revenue-and-attendance/" target="_blank" rel="noopener">Source: SMU DataArts</a></p>`)}else if(k==='calculator'){show('How resilient is your revenue model?',`<label>Annual revenue: <output id="budgetVal"></output></label><input id="budget" aria-label="Annual revenue" type="range" min="500000" max="25000000" step="500000" value="5000000"><label>Contributed revenue share: <output id="shareVal"></output></label><input id="share" aria-label="Contributed revenue share" type="range" min="0" max="100" value="60"><label>Hypothetical decline: <output id="declineVal"></output></label><input id="decline" aria-label="Hypothetical decline" type="range" min="0" max="50" value="15"><hr><p>Potential annual revenue exposure</p><div class="result" id="exposure" aria-live="polite"></div><p id="percent"></p><p class="source">Illustrative sensitivity analysis; assumes only contributed and earned revenue, with no offsetting changes. Inputs stay in your browser and are not transmitted.</p>`);const update=()=>{let b=+document.querySelector('#budget').value,s=+document.querySelector('#share').value,d=+document.querySelector('#decline').value;document.querySelector('#budgetVal').value=money(b);document.querySelector('#shareVal').value=s+'%';document.querySelector('#declineVal').value=d+'%';document.querySelector('#exposure').textContent=money(b*s*d/10000);document.querySelector('#percent').textContent=(s*d/100).toFixed(1)+'% of annual revenue.'};panel.querySelectorAll('input').forEach(x=>x.oninput=update);update()}else if(k==='principles'){show('Our guiding principles',['Preserve What Works|Protect artistic and institutional strengths.','Fix What Does Not|Address structural weaknesses and fragmented execution.','Scale What Creates Impact|Expand programs and revenue that support mission value.','Invest in Talent|Develop people and leadership capabilities.'].map(x=>{let [a,b]=x.split('|');return `<h3>${a}</h3><p>${b}</p>`}).join(''))}else if(k==='faq'){show('Common questions',`<details><summary>Who do we work with?</summary>Nonprofit performing arts institutions, including dance, opera, theater, orchestras and arts education.</details><details><summary>Can we deploy just one agent?</summary>Yes, with an agreed use case, testing and optional ongoing maintenance.</details><details><summary>Are managed services required?</summary>No. Advisory and implementation can be scoped independently.</details><details><summary>Can we use existing systems?</summary>Where permissions and integration feasibility allow.</details><details><summary>How do we begin?</summary>A focused conversation, followed by a diagnostic, targeted transformation or ongoing partnership.</details>`)}}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.list)list(b.dataset.list);if(b.dataset.offer){let [i,j]=b.dataset.offer.split(',').map(Number),s=systems[i],o=s[4][j];show(o[0],scope(o)+(i===1?'<h3>From first experience to lifelong advocacy</h3><p>Participant · Student · Family · Audience · Member · Donor · Ambassador · Legacy supporter. These are interconnected relationships, not a mandatory sequence.</p>':'')+`<button class="entry" data-office="${i}">Related managed service: ${s[3]} ↗︎</button>`)}if(b.dataset.office!==undefined){let s=systems[+b.dataset.office];show(s[3],office(s))}});

const workflowExamples=[
['Funding opportunity discovery',['Read a sample funding brief','Screen eligibility and mission fit','Prioritize opportunities','Prepare development action list'],['Illustrative foundation A: education program fit — verify eligibility.','Illustrative sponsor B: community programming fit — research application route.','Next action: development director reviews shortlist before outreach.']],
['Alumni reengagement',['Read sample authorized engagement records','Identify inactive adult alumni segments','Prepare engagement suggestions','Queue human review'],['Sample segment: adult alumni with no recorded engagement for 24 months.','Suggested action: opt-in alumni update invitation.','Next action: review consent and approve communication.']],
['Executive briefing',['Read sample meeting notes','Extract decisions and open questions','Draft executive briefing','Queue leadership approval'],['Decision: review next season planning assumptions.','Open question: confirm education program capacity.','Next action: leadership verifies summary and assigns owners.']],
['Strategic execution',['Read sample initiative tracker','Identify milestone variance','Summarize risks and dependencies','Prepare leadership review'],['Sample milestone: audience campaign plan is overdue.','Dependency: budget approval is pending.','Next action: PMO owner confirms revised milestone and escalation.']]];
let runToken=0;drawer.addEventListener('close',()=>runToken++);
function demoFlow(){runToken++;show('Experience an agent workflow',`<p>Explore how an AI-enabled workflow could support your institution. This demonstration uses fictional data and predefined outputs, not a live AI model.</p><label for="workflow">Choose a workflow</label><select id="workflow">${workflowExamples.map((w,i)=>`<option value="${i}">${w[0]}</option>`).join('')}</select><div id="flowSteps"></div><button id="runFlow" class="btn">Run demonstration</button><div id="flowResult" aria-live="polite"></div>`);const choice=panel.querySelector('#workflow'),steps=panel.querySelector('#flowSteps'),run=panel.querySelector('#runFlow'),out=panel.querySelector('#flowResult');const reset=()=>{runToken++;run.disabled=false;out.innerHTML='';steps.innerHTML=workflowExamples[+choice.value][1].map((x,i)=>`<div class="step"><strong>${i+1}. ${x}</strong><small>Ready</small></div>`).join('')};choice.onchange=reset;reset();run.onclick=async()=>{const token=++runToken,w=workflowExamples[+choice.value];run.disabled=true;out.innerHTML='';const rows=[...steps.children];for(const row of rows){row.classList.remove('done');row.querySelector('small').textContent='Ready'}for(const row of rows){if(token!==runToken||!row.isConnected)return;row.querySelector('small').textContent='Processing sample…';await new Promise(r=>setTimeout(r,window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:450));if(token!==runToken||!row.isConnected)return;row.classList.add('done');row.querySelector('small').textContent='Complete'}out.innerHTML=`<div class="brief"><div class="label">Illustrative output · Human review required</div><ul>${w[2].map(x=>`<li>${x}</li>`).join('')}</ul></div><button class="entry" data-office="${choice.value}">Explore related managed service ↗︎</button>`;run.disabled=false};}
function advisor(){runToken++;show('Find your starting point',`<p>Answer two questions to receive a tailored, rules-based recommendation. No data is sent or stored.</p><label for="priority">Your institutional priority</label><select id="priority">${systems.map((s,i)=>`<optgroup label="${s[1]}">${s[4].map((o,j)=>`<option value="${i},${j}">${o[0]}</option>`).join('')}</optgroup>`).join('')}</select><label for="engagement">What kind of support do you need?</label><select id="engagement"><option value="0">Develop a strategy or roadmap</option><option value="1">Deploy an AI agent</option><option value="2">Ongoing managed support</option></select><div id="recommendation" aria-live="polite"></div>`);const update=()=>{let [i,j]=panel.querySelector('#priority').value.split(',').map(Number),k=+panel.querySelector('#engagement').value,s=systems[i],o=s[4][j],name=k===0?o[1]:k===1?o[2]:s[3];panel.querySelector('#recommendation').innerHTML=`<div class="brief"><div class="label">Suggested starting point · ${s[1]}</div><h3>${name}</h3><p>${o[3]}</p><p>${['Start with a focused diagnostic and agree on a roadmap.','Start with a scoped use case, authorized data and acceptance testing.','Start with an agreed workflow scope, monitoring and human review.'][k]}</p><button class="entry" ${k===2?`data-office="${i}"`:`data-offer="${i},${j}"`}>Explore this capability ↗︎</button><button class="btn" data-automation="brief">Prepare conversation brief</button></div>`;panel.querySelector('[data-automation=brief]').onclick=()=>brief(`${s[1]} / ${o[0]}\nRecommended starting point: ${name}`)};panel.querySelectorAll('select').forEach(x=>x.onchange=update);update()}
function brief(context=''){runToken++;show('Prepare a conversation brief',`<p>Create a short introduction to share with Stagera. This prototype does not submit or email anything.</p><label for="org">Institution (optional)</label><input type="text" id="org" maxlength="150"><label for="goals">Your priorities</label><textarea id="goals" style="min-height:110px"></textarea><button class="btn" id="makeBrief">Generate brief</button><div id="briefOutput" aria-live="polite"></div>`);panel.querySelector('#goals').value=context;panel.querySelector('#makeBrief').onclick=()=>{const text='Stagera consulting inquiry\nInstitution: '+(panel.querySelector('#org').value.trim()||'Not specified')+'\nPriorities: '+(panel.querySelector('#goals').value.trim()||'To be discussed');const el=panel.querySelector('#briefOutput');el.innerHTML='<div class="brief"><pre style="white-space:pre-wrap;font:inherit" id="briefText"></pre><button class="btn" id="downloadBrief">Save brief</button></div>';el.querySelector('#briefText').textContent=text;el.querySelector('#downloadBrief').onclick=()=>{const url=URL.createObjectURL(new Blob([text],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download='stagera-conversation-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-automation]');if(!b)return;if(b.dataset.automation==='demo')demoFlow();if(b.dataset.automation==='advisor')advisor()});

// Visible homepage interactions. Final figures remain present if motion is disabled.
(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const stats=[...document.querySelectorAll('#opportunity .stat')];const metrics=[...document.querySelectorAll('.herofoot .metric b')];let counterRun=0;
function count(el, target, suffix='', signed=false, delay=0, token=counterRun){const format=n=>(signed?(n<0?'−':'+'):'')+Math.abs(n)+suffix;if(reduced){el.textContent=format(target);return;}setTimeout(()=>{if(token!==counterRun)return;const start=performance.now();function frame(now){if(token!==counterRun)return;let t=Math.min(1,(now-start)/2200);el.textContent=format(Math.round(target*(1-Math.pow(1-t,3))));if(t<1)requestAnimationFrame(frame);}requestAnimationFrame(frame);},delay);}
const figures=[-27,-48,-38,7];const group=document.querySelector('#opportunity .stats');if(!reduced)group.classList.add('motion-ready');const replay=document.createElement('div');replay.className='stat-actions';replay.innerHTML='<button class="textlink" type="button">Replay figures ↻</button>';group.after(replay);const eqCanvas=document.getElementById('opportunity-eq');const EQ_BAR_COUNT=70;let eqCtx,eqW=0,eqH=0,eqBars=[],eqBuildStart=0,eqRunning=false;
function eqSize(){if(!eqCanvas)return;const DPR=Math.min(2,window.devicePixelRatio||1);const stage=eqCanvas.parentElement;eqW=stage.clientWidth;eqH=stage.clientHeight;eqCanvas.width=eqW*DPR;eqCanvas.height=eqH*DPR;eqCtx=eqCanvas.getContext('2d');eqCtx.setTransform(DPR,0,0,DPR,0,0);}
function eqFrame(now){if(!eqCtx)return;const t=now/1000;const elapsed=now-eqBuildStart;eqCtx.clearRect(0,0,eqW,eqH);const gap=eqW/EQ_BAR_COUNT,baseline=eqH*0.72;for(let i=0;i<EQ_BAR_COUNT;i++){const b=eqBars[i];const sinceOn=elapsed-b.onAt;if(sinceOn<0)continue;const rampIn=Math.min(1,sinceOn/260);const eased=1-Math.pow(1-rampIn,3);const breathe=Math.sin(t*b.speed+b.seed)*0.5+0.5;const h=breathe*(eqH*0.3)*eased+(eqH*0.05)*eased;const alpha=(0.18+0.3*breathe)*eased;const x=i*gap+gap*0.5;eqCtx.fillStyle='rgba(183,149,99,'+alpha+')';eqCtx.fillRect(x-1.6,baseline-h,3.2,h);eqCtx.fillStyle='rgba(90,130,160,'+(alpha*0.55)+')';eqCtx.fillRect(x-1.6,baseline,3.2,h*0.35);if(sinceOn<180){const flash=1-(sinceOn/180);eqCtx.fillStyle='rgba(255,236,196,'+(flash*0.6)+')';eqCtx.fillRect(x-1.6,baseline-h-4,3.2,4);}}requestAnimationFrame(eqFrame);}
function buildEq(){if(!eqCanvas||reduced)return;eqSize();eqBars=Array.from({length:EQ_BAR_COUNT},(_,i)=>({speed:0.6+Math.random()*0.9,seed:Math.random()*10,onAt:i*55+Math.random()*40}));eqBuildStart=performance.now();if(!eqRunning){eqRunning=true;requestAnimationFrame(eqFrame);}}
window.addEventListener('resize',()=>{if(eqCanvas)eqSize();});
function animateStats(){counterRun++;const token=counterRun;buildEq();stats.forEach((el,i)=>{el.classList.remove('is-live');const b=el.querySelector('b');b.textContent=(figures[i]<0?'−':'+')+Math.abs(figures[i])+'%';count(b,figures[i],'%',true,i*260,token);setTimeout(()=>{if(token===counterRun)el.classList.add('is-live')},i*260+80);});}replay.querySelector('button').onclick=animateStats;
const cards=[...document.querySelectorAll('#systems .system')],tabs=[...document.querySelectorAll('[data-preview]')],insight=document.querySelector('#system-insight'),tour=document.querySelector('#tour');let timer=null,index=0,started=false;function highlight(i){index=i;cards.forEach((c,j)=>c.classList.toggle('is-highlight',j===i));tabs.forEach((t,j)=>t.setAttribute('aria-pressed',String(j===i)));insight.innerHTML='<strong>'+systems[i][0]+' — '+systems[i][1]+'</strong> · '+systems[i][2];}function stop(){clearTimeout(timer);timer=null;tour.textContent='Play systems overview ▷';}function play(){stop();highlight(0);tour.textContent='Pause overview Ⅱ';function next(){if(index===3){stop();return;}highlight(index+1);timer=setTimeout(next,2200);}timer=setTimeout(next,2200);}tour.onclick=()=>timer?stop():play();tabs.forEach((t,i)=>t.onclick=()=>{stop();highlight(i)});cards.forEach((c,i)=>{c.addEventListener('focusin',()=>{stop();highlight(i)});c.addEventListener('pointerenter',()=>{if(timer)stop();highlight(i)});});document.addEventListener('click',e=>{const b=e.target.closest('[data-system-detail]');if(!b)return;stop();const i=+b.dataset.systemDetail;highlight(i);const s=systems[i];show(s[1],'<p>'+s[2]+'</p>'+s[4].map((o,j)=>'<button class="entry" data-offer="'+i+','+j+'">'+o[0]+' ↗︎</button>').join('')+'<button class="entry" data-office="'+i+'">'+s[3]+' ↗︎</button>');});highlight(0);
if('IntersectionObserver' in window&&!reduced){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;observer.unobserve(e.target);if(e.target===group)animateStats();else if(e.target.id==='systems'&&!started){started=true;play();}})},{threshold:.22});observer.observe(group);observer.observe(document.querySelector('#systems'));}else{stats.forEach(e=>e.classList.add('is-live'));}document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
})();

(()=>{const section=document.querySelector('#about');const replay=section.querySelector('.about-replay');const preference=matchMedia('(prefers-reduced-motion: reduce)');function play(){if(preference.matches)return;section.classList.remove('about-playing');void section.offsetWidth;section.classList.add('about-playing');}if(!preference.matches){replay.hidden=false;replay.onclick=play;if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();play();}},{threshold:.2});observer.observe(section);}}})();



(()=>{
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const metrics=document.querySelector('.herofoot'), solutions=document.querySelector('#solutions');
const buttons=[...metrics.querySelectorAll('.metric')];buttons.forEach((b,i)=>{b.style.setProperty('--stage-delay',i*230+'ms');const rail=document.createElement('span');rail.className='metric-rail';rail.setAttribute('aria-hidden','true');rail.innerHTML='<i></i>';b.append(rail);});const sweep=document.createElement('div');sweep.className='metric-sweep';sweep.setAttribute('aria-hidden','true');metrics.append(sweep);
const cards=[...solutions.querySelectorAll('.model')];cards.forEach((c,i)=>{c.style.setProperty('--stage-delay',(200+i*420)+'ms');});
let token=0;function animateMetrics(){const run=++token;metrics.classList.remove('stage-play');void metrics.offsetWidth;if(motion.matches){buttons.forEach((b,i)=>b.querySelector('b').textContent=[4,12,12,4][i]);return}metrics.classList.add('stage-play');buttons.forEach((b,i)=>{const n=b.querySelector('b'),target=[4,12,12,4][i];setTimeout(()=>{if(run!==token)return;const begin=performance.now();function tick(t){if(run!==token)return;if(motion.matches){n.textContent=target;return}const f=Math.min(1,(t-begin)/1050);n.textContent=Math.round(target*(1-(1-f)**3));if(f<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)},230*i)})}
function animateSolutions(){solutions.classList.remove('stage-play');void solutions.offsetWidth;if(!motion.matches)solutions.classList.add('stage-play')}
function replay(parent,fn,cls){const row=document.createElement('div');row.className=cls;const b=document.createElement('button');b.type='button';b.className='textlink motion-replay';b.textContent='Replay animation ↻';b.onclick=fn;row.append(b);parent.append(row)}
replay(metrics,animateMetrics,'portfolio-motion-tools');replay(solutions.querySelector('.wrap'),animateSolutions,'solution-motion-tools');
function enterSystems(){document.querySelectorAll('#systems .system').forEach((c,i)=>{c.style.setProperty('--stage-delay',i*150+'ms');c.classList.add('stage-enter')})}
const groups=new Map([[metrics,animateMetrics],[solutions.querySelector('.models'),animateSolutions],[document.querySelector('#systems'),enterSystems]]);if(!motion.matches){if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){observer.unobserve(e.target);groups.get(e.target)()}})},{threshold:.15});groups.forEach((fn,el)=>observer.observe(el))}else groups.forEach(fn=>fn())}
const panel=document.querySelector('#panel');if(panel)new MutationObserver(records=>{if(motion.matches||!records.some(r=>r.target===panel))return;[...panel.children].forEach((e,i)=>{e.classList.add('stage-detail');e.style.setProperty('--stage-delay',Math.min(i*65,420)+'ms')})}).observe(panel,{childList:true});
})();


/* ---------------- Get in Touch form ---------------- */
(()=>{
  // TODO: replace with the real values once the HubSpot form is created.
  // Portal ID: Settings -> Account Setup -> Account Defaults (top right, under your account name).
  // Form ID: the form's own settings/embed page, in the share/embed code as a GUID.
  const HUBSPOT_PORTAL_ID = 'REPLACE_WITH_PORTAL_ID';
  const HUBSPOT_FORM_ID = 'REPLACE_WITH_FORM_ID';

  const form = document.getElementById('get-in-touch-form');
  if (!form) return;
  const status = document.getElementById('gf-status');

  const toggle = document.getElementById('connect-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const willOpen = !form.classList.contains('is-open');
      form.classList.toggle('is-open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
      toggle.textContent = willOpen ? 'Hide form' : 'Connect';
      if (willOpen) {
        window.setTimeout(() => form.querySelector('#gf-name').focus(), 300);
      }
    });
  }
  const loadedAt = Date.now();

  function mailtoFallback(data) {
    const lines = [
      'Name: ' + data.name,
      'Email: ' + data.email,
      'Institution: ' + data.organization,
      'Role / Title: ' + (data.title || '—'),
      'Area of Interest: ' + data.area_of_interest,
      '',
      data.message,
    ];
    const mailto =
      'mailto:cdidio@carlodidio.net?subject=' +
      encodeURIComponent('Stagera inquiry from ' + data.name) +
      '&body=' +
      encodeURIComponent(lines.join('\n'));
    window.location.href = mailto;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const honey = form.querySelector('[name="company"]');
    if (honey && honey.value.trim() !== '') return; // likely a bot

    if (Date.now() - loadedAt < 2000) {
      status.textContent = 'Please take a moment before sending — try again in a few seconds.';
      status.classList.add('is-error');
      return;
    }

    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      organization: form.organization.value.trim(),
      title: form.title.value.trim(),
      area_of_interest: form.area_of_interest.value,
      message: form.message.value.trim(),
    };

    if (!data.name || !data.email || !data.organization || !data.area_of_interest || !data.message) {
      status.textContent = 'Please complete all required fields.';
      status.classList.add('is-error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    status.classList.remove('is-error');
    status.textContent = 'Sending…';

    const configured = HUBSPOT_PORTAL_ID !== 'REPLACE_WITH_PORTAL_ID' && HUBSPOT_FORM_ID !== 'REPLACE_WITH_FORM_ID';

    if (!configured) {
      // Not wired up to HubSpot yet — hand off to email so nothing is lost.
      status.textContent = 'Opening your email application to send this to Carlo…';
      submitBtn.disabled = false;
      mailtoFallback(data);
      return;
    }

    const payload = {
      fields: [
        { name: 'firstname', value: data.name },
        { name: 'email', value: data.email },
        { name: 'company', value: data.organization },
        { name: 'jobtitle', value: data.title },
        { name: 'message', value: 'Area of interest: ' + data.area_of_interest + '\n\n' + data.message },
      ],
      context: {
        pageUri: window.location.href,
        pageName: document.title,
      },
    };

    fetch('https://api.hsforms.com/submissions/v3/integration/submit/' + HUBSPOT_PORTAL_ID + '/' + HUBSPOT_FORM_ID, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then((res) => {
        submitBtn.disabled = false;
        if (res.ok) {
          status.textContent = 'Thank you, ' + data.name.split(' ')[0] + '. We will be in touch soon.';
          form.reset();
        } else {
          throw new Error('HubSpot submission failed');
        }
      })
      .catch(() => {
        submitBtn.disabled = false;
        status.textContent = 'Something went wrong — opening your email application instead.';
        mailtoFallback(data);
      });
  });
})();
