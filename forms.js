'use strict';

const base='https://dogwarden.wixsite.com/licking-county-dog-s';
const pdfBase='https://d7b7caa1-72ef-49c7-aede-2eb6c97f3ad7.filesusr.com/ugd/';
const f=(id,label,type='text',req=false,opts=[],help='')=>({id,label,type,req,opts,help});
const group=title=>({group:title});
const configs={
 volunteer:{title:'Volunteer application',icon:'♡',summary:'Apply to help with dog care, exercise, events and outreach.',original:pdfBase+'559b59_b798f704062d4e038c8200bc4f7a9d70.pdf',desc:'Community service volunteer profile and acknowledgments. Review the original volunteer oath and release before official use.',privacy:'The original waiver and oath remain in the source PDF; this draft captures acknowledgments and a typed name only, not an approved electronic waiver.',fields:[
 group('Volunteer profile'),f('name','Full name','text',true),f('date','Application date','date',true),f('street','Street address','text',true),f('city','City, state and ZIP','text',true),f('phone','Phone number','tel',true),f('email','Email','email',true),f('age','Are you at least 16?','select',true,['Yes','No']),f('guardian','Parent / guardian name (if applicable)'),f('emergencyName','Emergency contact name','text',true),f('emergencyPhone','Emergency contact phone','tel',true),f('availability','When are you available?','textarea',true),f('experience','Animal handling experience','textarea'),f('prior','Previous volunteer experience','textarea'),f('heard','How did you hear about the program?','textarea'),
 group('Volunteer interests'),f('clean','Morning kennel cleaning / feeding','check'),f('walk','Dog exercise','check'),f('win','Wherever needed','check'),f('outreach','Outreach and education','check'),f('eventHelp','Event support','check'),f('fundraising','Fundraising','check'),f('social','Dog socialization','check'),
 group('Original volunteer oath and release (review with staff)'),f('confidential','I have reviewed the original confidentiality obligation','check',true),f('standards','I have reviewed the original conduct and respect obligation','check',true),f('policies','I have reviewed the original policy and conflict obligation','check',true),f('incidents','I have reviewed the original incident disclosure obligation','check',true),f('cooperation','I have reviewed the original cooperation obligation','check',true),f('releaseReview','I have read the original release of liability; final acceptance is handled by staff','check',true),f('signer','Printed name / proposed typed signature','text',true),f('signed','Signature date','date',true),f('orientation','Orientation manual received (staff only)','select',false,['Yes','No']),f('staff','Staff name / signature (staff only)'),f('staffDate','Staff date','date')]},
 pantry:{title:'Dog food pantry request',icon:'♡',summary:'Request short-term food assistance for your dogs.',original:pdfBase+'559b59_20b94bc642e54b23af6c63f90dbfc8b3.pdf',desc:'For Licking County residents who need temporary food assistance. Review the original terms before official submission.',fields:[
 group('Applicant details'),f('email','Email','email',true),f('name','Full name','text',true),f('address','Street address','text',true),f('apt','Apartment number'),f('city','City and state','text',true),f('zip','ZIP code','text',true),f('phone','Phone number','tel',true),
 group('Your dogs'),f('number','How many dogs are in the home?','number',true),f('pets','Describe each dog: name, breed, color, sex, age and current Licking County license','textarea',true),f('altered','Are all dogs spayed or neutered?','select',true,['Yes','No']),f('submitted','First submitted date','date',true),f('further','Further assistance dates','textarea'),
 group('Acknowledgments (see original form for full wording)'),f('adult','Full name acknowledging age 18 or older and ability to sign','text',true),f('shortTerm','Full name acknowledging assistance is temporary and further requests require review','text',true),f('limited','Full name acknowledging donation-based funding is limited and information must be accurate','text',true),
 group('Staff use only - food distribution'),...['January','February','March','April','May','June','July','August','September','October','November','December'].map(m=>f(m.toLowerCase(),m+' distribution / staff notes'))]},
 records:{title:'Public records request',icon:'▤',summary:'Describe the records you are looking for and preferred delivery.',original:pdfBase+'559b59_8741f3be2b0d4311bb698184b3863683.pdf',desc:'This is a preview of the published public records form. The original form notes that requester contact information is optional.',fields:[
 group('Request details'),f('date','Request date','date'),f('requester','Requester name (optional)'),f('incidentDate','Date of incident','date'),f('location','Incident location'),f('victims','Victims involved'),f('witnesses','Witnesses involved'),f('owner','Dog owner / keeper / harborer'),f('description','Describe the records or incident','textarea',true),f('delivery','Preferred delivery','select',false,['Email','View in person','Paper copies','Flash drive','Other']),
 group('Optional contact information'),f('contactName','Name'),f('address','Street address'),f('city','City'),f('state','State'),f('zip','ZIP'),f('phone','Phone','tel'),f('email','Email','email'),
 group('Staff use only'),f('received','Received / acknowledged by'),f('receivedDate','Received date','date'),f('provided','Information provided and noted redactions','textarea'),f('redactions','Redactions','textarea'),f('completed','Completed by'),f('completedDate','Completed date','date'),f('fulfilled','Fulfilled or denied by'),f('fulfilledDate','Fulfilled / denied date','date')]},
 statement:{title:'Voluntary statement',icon:'▤',summary:'Prepare a statement of facts about a dog-related incident.',original:pdfBase+'559b59_56aaa535b7f54a5ebbc6e7bb1fed6529.pdf',desc:'For official statements, follow the Dog Warden’s instructions and coordinate signature and identity verification directly.',privacy:'This prototype intentionally excludes Social Security number and date of birth fields. Do not enter them, or other sensitive identifiers, in the statement. Use the official process for identity verification. No email draft is offered for this form.',noEmail:true,fields:[
 group('Incident'),f('offenseDate','Date of offense','date',true),f('offenseTime','Time of offense','time'),f('case','LCDW case number (if known)'),f('location','Location of offense','text',true),
 group('Statement provider'),f('name','First, middle and last name','text',true),f('address','Home address'),f('phone','Phone','tel'),f('employer','Employer'),f('employerPhone','Employer phone','tel'),
 group('Dog and owner information'),f('size','Dog size','select',false,['Small','Medium','Large','Unknown']),f('color','Color'),f('hair','Hair length'),f('breed','Breed if known'),f('sex','Sex, if known'),f('dogName','Dog name if known'),f('owner','Owner / keeper / harborer name (if known)'),f('ownerAddress','Known address'),f('facts','Describe what happened. Include where, when, and details you directly observed.','textarea',true),
 group('Signature and staff review'),f('truth','I have reviewed my statement for accuracy','check',true),f('signature','Printed name / proposed typed signature','text',true),f('date','Signature date','date',true),f('witness','Witness signature (if applicable)'),f('witnessDate','Witness date','date'),f('deputy','Deputy name / signature (staff only)'),f('deputyDate','Deputy date','date')]},
 events:{title:'Community event request',icon:'▣',summary:'Invite the shelter to a community event or outreach activity.',original:base+'/community-events',desc:'The current community event page requests at least one month’s notice. The shelter will review event requests.',fields:[
 group('Organizer information'),f('first','First name','text',true),f('last','Last name','text',true),f('phone','Phone','tel',true),f('email','Email','email',true),f('org','Company / organization','text',true),
 group('Event details'),f('date','Date of event','date',true),f('where','Event location'),f('details','What would you like to do?','textarea',true),f('guidelines','I understand requests should be made at least one month in advance and are subject to approval','check',true)]},
 complaint:{title:'Non-emergency complaint',icon:'!',summary:'Document a dog-related concern for the Dog Warden.',original:base+'/contact-us',desc:'Use the official contact page for real reports. The website states that anonymous complaints are not accepted.',privacy:'For emergencies, call local law enforcement. Do not use this demo for a real report, medical details, or sensitive personal information.',fields:[
 group('Your information'),f('first','First name','text',true),f('last','Last name','text',true),f('email','Email','email',true),f('phone','Phone','tel',true),
 group('Report details'),f('issue','Issue you are reporting','select',true,['Stray / loose dog','License issue','Dog bite','Dog attack on companion animal','Dangerous dog compliance','Dog hit by vehicle','Dogs and livestock','Other dog-related concern']),f('number','Number of dogs','number',true),f('description','Dog description','textarea',true),f('owner','Owner information, if known','textarea'),f('location','Location of incident'),f('message','Message / incident details','textarea',true)]}
};

// These are sample workflows, not changes to approved county documents.
const conditional=(field,when,required=field.req)=>({...field,when,req:required});
const info=(label)=>({note:label});
function insert(key,after,...specs){const fields=configs[key].fields;const i=fields.findIndex(x=>x.id===after);if(i<0)throw Error('Unknown field '+key+':'+after);fields.splice(i+1,0,...specs)}
function append(key,...specs){configs[key].fields.push(...specs)}
function remove(key,...ids){configs[key].fields=configs[key].fields.filter(x=>!ids.includes(x.id))}
function staff(key,ids){for(const x of configs[key].fields)if(ids.includes(x.id))x.staff=true}
const guardianOnly=()=>ageYears()>=16&&ageYears()<18;
const renter=()=>valueOf('housing')==='Rent';
const minorGroup={group:'Parent / guardian consent (ages 16–17 only)',when:guardianOnly};
const ageLocal={...f('dobLocal','Date of birth (example only; used locally to calculate age)','date',true,[],'Not included in the completed PDF. Confirm the county’s eligibility policy.'),localOnly:true};
const ageBracket={...f('ageBracket','Calculated eligibility band','text',false),readOnly:true};
remove('volunteer','age','guardian');
insert('volunteer','email',ageLocal,ageBracket,minorGroup,
 conditional(f('guardian','Parent / guardian full name','text',true),guardianOnly),
 conditional(f('guardianRelationship','Relationship to minor','text',true),guardianOnly),
 conditional(f('guardianPhone','Guardian phone','tel',true),guardianOnly),
 conditional(f('guardianEmail','Guardian email','email',true),guardianOnly),
 conditional(f('guardianAccompany','I understand minors must be accompanied according to the confirmed county policy','check',true),guardianOnly),
 conditional(f('guardianConsent','Parent/guardian has reviewed the proposed consent and original release; final acceptance requires staff approval','check',true),guardianOnly),
 conditional(f('guardianSignature','Guardian typed name (proposed signature, not a verified e-signature)','text',true),guardianOnly),
 conditional(f('guardianSigned','Guardian signature date','date',true),guardianOnly),
 group('Availability and experience'));
insert('volunteer','availability',f('preferredShifts','Preferred days or shifts'),f('hours','Estimated hours per month','number'),f('courtService','Seeking court-ordered / agency service hours?','select',false,['Yes','No','Not sure']),f('accommodations','Preferred way to discuss accessibility or accommodations (optional)','text'));
insert('volunteer','social',f('photo','Photography / video','check'),f('media','Social media / editing','check'),f('technology','IT / administrative support','check'),f('transport','Transportation / donation pickup','check'),f('trades','Skilled trades / maintenance','check'),f('skills','Other skills or interests','textarea'),f('mediaChoice','Permission preference for photos/videos of you (subject to staff-approved release)','select',false,['Contact me about consent','Prefer not to be photographed or filmed']));
const vi=configs.volunteer.fields.findIndex(x=>x.id==='orientation');configs.volunteer.fields.splice(vi,0,{group:'Staff use only – orientation record',staff:true});staff('volunteer',['orientation','staff','staffDate']);
configs.volunteer.desc='Preview an updated community service volunteer profile, availability, expanded roles and conditional guardian consent. The original oath and release remain authoritative and must be reviewed by staff.';
configs.volunteer.privacy='Use fictional information only. The demo applies an assumed 16+ minimum; ages 16–17 require guardian fields. The published rules conflict. The original waiver is not replaced, and typed names are not verified electronic signatures. The exact birth date is not exported.';

remove('pantry','adult','shortTerm','limited');
insert('pantry','altered',f('foodPreferences','Food type or preferences (if any)'),f('diet','Dietary restrictions or allergies (optional; do not include medical records)'),f('quantity','Approximate amount needed'),f('pickup','Preferred pickup availability'),f('repeat','Is this a first request or renewed assistance?','select',false,['First request','Renewal','Unsure']));
const pi=configs.pantry.fields.findIndex(x=>x.group?.startsWith('Acknowledgments'));configs.pantry.fields.splice(pi+1,0,f('adultConfirm','I acknowledge the original age and eligibility terms','check',true),f('shortConfirm','I understand assistance is temporary and requests are reviewed','check',true),f('limitedConfirm','I have reviewed the original donation-funded program terms','check',true),f('pantrySignature','Printed name / proposed signature','text',true),f('pantryDate','Date','date',true));
for(const x of configs.pantry.fields){if(x.group?.startsWith('Staff use only'))x.staff=true;if(/distribution \/ staff notes/.test(x.label||''))x.staff=true}
insert('records','date',f('case','Case number or report number (if known)'));
remove('records','requester');
for(const x of configs.records.fields){if(x.group?.startsWith('Staff use only'))x.staff=true;if(['received','receivedDate','provided','redactions','completed','completedDate','fulfilled','fulfilledDate'].includes(x.id))x.staff=true}
configs.records.privacy='Use fictional information only. Requester contact information remains optional. Staff-only fulfillment fields are blank in the PDF. The official form and county process remain authoritative.';
insert('statement','location',f('evidence','Evidence available? Describe type only; ask the deputy for a secure submission method','textarea'),f('previous','Prior related case number(s), if known'));
insert('statement','dogName',f('collar','Collar / tag description, if observed'),f('direct','How did you observe this incident?','textarea'));
for(const x of configs.statement.fields)if(['deputy','deputyDate'].includes(x.id))x.staff=true;
configs.statement.privacy='Fictional information only. This concept excludes SSN and exact birth date and does not accept evidence uploads. Confirm secure identity verification, evidence handling and signature requirements with a deputy.';
insert('complaint','location',f('incidentDate','Incident date','date',true),f('incidentTime','Approximate time','time'),f('incidentAddress','Incident address / intersection','text',true),f('priorIncident','Previous related report or case number, if known'),f('evidence','Type of photo/video evidence available (do not upload; ask staff for secure instructions)','textarea'));
configs.complaint.noEmail=true;
insert('events','where',f('address','Full event address','text',true),f('start','Start time','time'),f('end','End time','time'),f('attendance','Expected attendance','number'),f('type','Event type','select',false,['Adoption event','Education or outreach','Fundraiser','Community gathering','Other']),f('services','Requested shelter participation (staff, dogs, table, etc.)','textarea'),f('facilities','Available facilities / parking / shelter from weather','textarea'),f('accessibility','Accessibility and setup information','textarea'));
const proposed=(title,summary,fields,desc)=>({title,summary,icon:'♡',proposed:true,desc,privacy:'PROPOSED WORKFLOW — fictional information only. This form is not official, does not reserve or place an animal, and sends nothing to the county.',fields});
const identity=[group('About you'),f('name','Full name','text',true),f('email','Email','email',true),f('phone','Phone','tel',true),f('city','City, state and ZIP','text',true),f('adult','I am at least 18 years of age','check',true)];
const household=[group('Home and household'),f('housing','Housing arrangement','select',true,['Own','Rent','Other']),conditional(f('landlord','Have you checked the lease, restrictions and approval?','select',true,['Yes','Not yet','Approval pending']),renter),conditional(f('restrictions','Breed, size, pet limits or deposits (if known)','textarea'),renter),f('adults','Number of adults in household','number'),f('children','Children in household or frequent visitors (ages only, no names)'),f('pets','Existing pets, approximate ages and species','textarea'),f('vaccinated','Are current pets up to date on veterinary care?','select',false,['Yes','No','No pets','Unsure']),f('space','Describe dog’s expected living and sleeping space','textarea'),f('schedule','Typical schedule and time alone','textarea')];
const sign=[group('Review and acknowledgment'),f('ack','I have reviewed the readiness guidance and understand staff must approve the next steps','check',true),f('signed','Typed name (proposed acknowledgment only)','text',true),f('date','Date','date',true)];
configs.adoption=proposed('Adoption interest questionnaire','Prepare for adoption and discuss your household with staff.',[...identity,group('Dog you are interested in'),f('dog','Dog name or ID, if known'),f('preferences','Age, size and temperament preferences','textarea'),...household,group('Adoption readiness'),f('experience','Dog ownership or training experience','textarea'),f('care','Plan for exercise, veterinary care and acclimation','textarea'),f('meet','Interested in a meet-and-greet with household members or existing dog?','select',false,['Yes','No','Ask staff']),...sign],'Proposed adoption matching questions inspired by common shelter intake practices, not an approved county adoption form.');
configs.meet=proposed('Meet-and-greet request','Request a time to meet an adoptable dog (concept only).',[...identity,group('Visit details'),f('dog','Dog name or ID','text',true),f('firstDate','Preferred date','date',true),f('secondDate','Alternative date','date'),f('time','Preferred time or availability'),f('household','Who will attend? Do not provide children’s names.','textarea'),f('pets','Existing pets or introductions to discuss','textarea'),f('questions','Questions and accessibility needs to discuss','textarea'),...sign],'This example does not book an appointment. Call the shelter to schedule a visit.');
configs.foster=proposed('Foster application','Explore future short-term, medical, longer-term or foster-to-adopt placements.',[...identity,group('Foster availability'),f('types','Preferred foster commitment','select',true,['Day out','Weekend / sleepover','Short term','Longer term','Medical recovery','Foster to adopt','Unsure']),f('start','Available start date','date'),f('duration','Available length of stay'),f('prior','Foster or animal care experience','textarea'),...household,group('Care and transportation'),f('separation','Can you provide a separate space if needed?','select',true,['Yes','No','Discuss with staff']),f('transport','Can you transport a dog to approved appointments?','select',true,['Yes','No','Discuss with staff']),f('needs','Supplies or medical support to discuss','textarea'),f('return','Understand the need to discuss emergency contacts and early-return arrangements before placement','check',true),...sign],'Potential foster program only. County must confirm eligibility, care responsibilities, safety rules, veterinary arrangements and return procedure.');
configs.outing=proposed('Day out / weekend sleepover request','Request a proposed short break for an approved dog.',[...identity,group('Outing'),f('type','Type of outing','select',true,['Day out','Weekend sleepover']),f('dog','Dog ID or preference'),f('pick','Preferred pickup date','date'),f('return','Preferred return date','date'),f('plan','Proposed outing or home plan','textarea'),...household,f('transport','Safe transport arrangements','textarea'),f('safety','I understand staff would confirm approved dog selection, handling and emergency rules before pickup','check',true),...sign],'Proposed program only. Not available for actual bookings and no animal may be collected based on this form.');
configs.followup=proposed('Adoption follow-up','Share sample feedback about a dog’s adjustment and ask for help.',[...identity,group('Dog and adjustment'),f('dog','Dog name / ID','text',true),f('adoptionDate','Adoption date','date'),f('adjustment','How is the dog adjusting?','textarea'),f('concerns','Behavior, training or care questions (no medical records)','textarea'),f('help','Would you like staff to contact you?','select',false,['Yes','No']),f('story','Optional success story','textarea'),f('permission','Media preference','select',false,['Contact me about permission','Private feedback only']),...sign],'Potential follow-up workflow; how records and any media consent are handled must be approved.');
configs.rescue=proposed('Rescue partnership interest','Express interest in helping with eligible rescue transfers.',[group('Organization'),f('org','Rescue organization name','text',true),f('name','Contact name','text',true),f('email','Email','email',true),f('phone','Phone','tel',true),f('website','Website'),f('county','Service area'),group('Placement support'),f('scope','Types of dogs and placements you can support','textarea'),f('capacity','Typical placement capacity'),f('transport','Transportation availability','textarea'),f('vet','Veterinary and foster support (describe generally)','textarea'),f('references','Relevant affiliations or references','textarea'),...sign],'Proposed introductory interest form, not a qualification decision or transfer agreement. County staff must verify rescue partners.');

const formGrid=document.getElementById('formGrid'),panel=document.getElementById('formPanel'),form=document.getElementById('digitalForm'),fields=document.getElementById('formFields'),status=document.getElementById('formStatus');let active=null;
// The public demo must never contain a real application recipient. Replace only after county approval.
const demoEmailRecipient='dog-shelter@example.invalid';
const emailSteps=document.getElementById('emailSteps'),emailRecipient=document.getElementById('emailRecipient'),copyEmailStatus=document.getElementById('copyEmailStatus'),deliveryStatus=document.getElementById('deliveryStatus');
function el(tag,props={},text=''){const n=document.createElement(tag);for(const [k,v] of Object.entries(props)){if(k==='class')n.className=v;else n.setAttribute(k,v)}if(text)n.textContent=text;return n}
function valueOf(id){return form?.elements.namedItem(id)?.value||''}
// Use local calendar dates rather than UTC parsing, and reject impossible or future dates.
function localDateKey(now=new Date()){return now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0')}
function dobInfo(){
 const raw=valueOf('dobLocal'),now=new Date();
 if(!raw)return {age:NaN,error:''};
 if(!/^\d{4}-\d{2}-\d{2}$/.test(raw))return {age:NaN,error:'Enter a valid date of birth.'};
 const [yr,m,d]=raw.split('-').map(Number),date=new Date(0);
 date.setFullYear(yr,m-1,d);date.setHours(0,0,0,0);
 if(yr<1||date.getFullYear()!==yr||date.getMonth()+1!==m||date.getDate()!==d)return {age:NaN,error:'Enter a valid date of birth.'};
 if(raw>localDateKey(now))return {age:NaN,error:'Date of birth cannot be in the future.'};
 let age=now.getFullYear()-yr;
 if(now.getMonth()+1<m||(now.getMonth()+1===m&&now.getDate()<d))age--;
 return {age,error:''};
}
function ageYears(){return dobInfo().age}
let lastConditionKey='',validationAction=null;
function conditionKey(){return active?JSON.stringify([active,valueOf('dobLocal'),valueOf('housing'),localDateKey()]):''}
function syncConditions(){
 if(!active)return;
 const c=configs[active];
 if(active==='volunteer'){
  const {age,error}=dobInfo(),dob=form.elements.namedItem('dobLocal'),band=form.elements.namedItem('ageBracket');
  const next=error?'Invalid date':!Number.isFinite(age)?'':age<16?'Under 16 — ask staff':age<18?'16–17 (guardian needed)':'18 or older';
  if(band&&band.value!==next){
   band.value=next;
   const announcement=fields.querySelector('[data-age-announcement]');
   if(announcement)announcement.textContent=next?'Calculated eligibility: '+next:'Calculated eligibility cleared.';
  }
  if(dob){dob.max=localDateKey();dob.setCustomValidity(error||(Number.isFinite(age)&&age<16?'Please contact the shelter to confirm eligibility; this demo assumes a 16+ minimum.':''));}
 }
 for(const spec of c.fields){if(!spec.when||spec.staff)continue;const node=fields.querySelector('[data-spec="'+(spec.id||'group-'+c.fields.indexOf(spec))+'"]');if(!node)continue;const show=!!spec.when();node.hidden=!show;const input=spec.id?form.elements.namedItem(spec.id):null;if(input){input.disabled=!show;input.required=show&&!!spec.req;if(!show){if(input.type==='checkbox')input.checked=false;else input.value=''}}}
 lastConditionKey=conditionKey();
 if(validationAction)updateValidation();
}
// Do not rely on browser validation bubbles, which may be hidden off-screen on mobile.
function invalidControls(){
 return Array.from(form.elements).filter(input=>input.willValidate&&!input.validity.valid);
}
function setFieldErrors(invalid){
 const flagged=new Set(invalid);
 for(const input of form.elements){
  if(!input.name)continue;
  const error=fields.querySelector('[data-field-error="'+input.name+'"]');
  if(!error)continue;
  const bad=flagged.has(input),message=bad?(input.validationMessage||'Please check this field.'):'';
  if(bad)input.setAttribute('aria-invalid','true');else input.removeAttribute('aria-invalid');
  if(error.textContent!==message)error.textContent=message;
  error.hidden=!bad;
 }
}
function clearValidation(){
 validationAction=null;
 for(const action of ['email','save']){
  document.getElementById(action+'Validation').hidden=true;
  document.getElementById(action+'ValidationMessage').textContent='';
 }
 setFieldErrors([]);
}
function updateValidation(invalid=invalidControls()){
 if(!validationAction)return;
 if(!invalid.length){clearValidation();return;}
 setFieldErrors(invalid);
 const action=validationAction,other=action==='email'?'save':'email';
 document.getElementById(other+'Validation').hidden=true;
 const box=document.getElementById(action+'Validation'),message=document.getElementById(action+'ValidationMessage');
 const labels=invalid.slice(0,4).map(input=>configs[active].fields.find(spec=>spec.id===input.name)?.label||'Required field');
 const more=invalid.length>labels.length?' and '+(invalid.length-labels.length)+' more':'';
 const next='Form not complete. '+(invalid.length===1?'1 field needs':invalid.length+' fields need')+' attention. Scroll up to complete or correct the required fields before '+(action==='email'?'emailing':'saving')+'. Check: '+labels.join('; ')+more+'.';
 box.hidden=false;
 if(message.textContent!==next)message.textContent=next;
}
function validForm(action='save'){
 syncConditions();
 const invalid=invalidControls();
 if(!invalid.length){clearValidation();return true;}
 validationAction=action;
 updateValidation(invalid);
 const box=document.getElementById(action+'Validation');
 box.focus({preventScroll:true});box.scrollIntoView({block:'nearest'});
 return false;
}
function goToInvalidField(){
 syncConditions();
 const first=invalidControls()[0];
 if(!first)return;
 first.focus({preventScroll:true});
 first.scrollIntoView({block:'center'});
}
function exportFields(c,blank){let group=null,result=[];for(const spec of c.fields){if(spec.group){group=spec;continue}if(spec.note||spec.localOnly)continue;if(!blank&&spec.when&&!spec.when())continue;if(group){result.push(group);group=null}result.push(spec)}return result}
for(const [key,c] of Object.entries(configs)){const a=el('article',{class:'card form-card'});a.append(el('span',{class:'pill'},c.proposed?'Proposed workflow':'Existing workflow'),el('h3',{},c.title),el('p',{},c.summary));a.append(el('button',{class:'btn sm',type:'button','data-form':key},'Open fillable form →'));if(c.original)a.append(el('a',{class:'source',href:c.original,target:'_blank',rel:'noopener noreferrer','aria-label':'Official source (opens in a new tab)'},'Official source ↗'));formGrid.append(a)}
function showStatus(msg){status.textContent=msg;status.classList.add('active')}
function modified(){return Array.from(form.elements).some(x=>x.name&&!x.disabled&&!x.readOnly&&(x.type==='checkbox'?x.checked:x.value))}
function openForm(key,scroll=true){if(!configs[key])return;if(active===key&&!panel.classList.contains('hidden'))return;if(active&&modified()&&!confirm('Switch forms? Unsaved entries will be cleared.'))return;active=key;const c=configs[key];document.getElementById('formTitle').textContent=c.title;document.getElementById('formDesc').textContent=c.desc;const source=document.getElementById('originalLink');source.hidden=!c.original;if(c.original)source.href=c.original;document.getElementById('formPrivacy').textContent=c.privacy||'Fictional sample information only. Not an official submission.';emailSteps.classList.toggle('hidden',!!c.noEmail);emailRecipient.value=c.noEmail?'':demoEmailRecipient;copyEmailStatus.textContent='';deliveryStatus.textContent='';clearValidation();fields.replaceChildren();status.classList.remove('active');let staff=false;
 for(const [i,spec] of c.fields.entries()){
 if(spec.group){staff=!!spec.staff;if(!staff)fields.append(el('h4',{'data-spec':'group-'+i},spec.group));continue}if(spec.note){fields.append(el('p',{class:'form-section-note'},spec.note));continue}if(staff||spec.staff)continue;
 let label=el('label',{class:'field'+(['textarea','check'].includes(spec.type)?' full':''),'data-spec':spec.id});const title=el('span',{id:'label-'+spec.id},spec.label);if(spec.req)title.append(el('span',{class:'required'},' *'));let input;
 if(spec.type==='check'){label.classList.add('checkfield');input=el('input',{type:'checkbox',name:spec.id});label.append(input,title)}else{label.append(title);if(spec.type==='select'){input=el('select',{name:spec.id});input.append(el('option',{value:''},'Select…'));for(const opt of spec.opts)input.append(el('option',{value:opt},opt))}else if(spec.type==='textarea')input=el('textarea',{name:spec.id,rows:'4',maxlength:'2000'});else{input=el('input',{type:spec.type,name:spec.id,maxlength:'220'});if(spec.type==='number'){input.min='0';input.max='1000';input.step='1'}if(spec.id==='dobLocal')input.max=localDateKey()}label.append(input)}
 input.setAttribute('aria-labelledby','label-'+spec.id);input.required=!!spec.req;if(spec.readOnly)input.readOnly=true;const helpIds=[];
 if(spec.help){const helpId='help-'+spec.id;label.append(el('small',{id:helpId},spec.help));helpIds.push(helpId);}
 if(!spec.readOnly){const errorId='error-'+spec.id;const error=el('small',{class:'field-error',id:errorId,'data-field-error':spec.id});error.hidden=true;label.append(error);helpIds.push(errorId);}
 if(helpIds.length)input.setAttribute('aria-describedby',helpIds.join(' '));
 fields.append(label);
 if(spec.id==='ageBracket')fields.append(el('span',{class:'sr-only','data-age-announcement':'','role':'status','aria-live':'polite'}));
 if(['dobLocal','housing'].includes(spec.id)){input.addEventListener('input',syncConditions);input.addEventListener('change',refreshConditions);input.addEventListener('blur',refreshConditions)}
 }
 panel.classList.remove('hidden');syncConditions();const url=new URL(location.href);url.searchParams.set('form',key);history.replaceState(null,'',url);if(scroll){panel.scrollIntoView({behavior:'smooth',block:'start'});panel.focus({preventScroll:true})}
}
// Native date pickers and autofill can commit a value after focus/change events.
function refreshConditions(){syncConditions();setTimeout(syncConditions,0)}
function checkConditionChanges(){if(active&&!document.hidden&&conditionKey()!==lastConditionKey)syncConditions()}
form.addEventListener('input',syncConditions);form.addEventListener('change',refreshConditions);
form.addEventListener('focusin',syncConditions);form.addEventListener('focusout',refreshConditions);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshConditions()});
window.addEventListener('pageshow',refreshConditions);
setInterval(checkConditionChanges,250);
document.getElementById('emailFixFields').onclick=goToInvalidField;
document.getElementById('saveFixFields').onclick=goToInvalidField;
document.addEventListener('click',e=>{const trigger=e.target.closest('[data-form]');if(!trigger)return;e.preventDefault();openForm(trigger.dataset.form)});
document.getElementById('closeForm').onclick=()=>{if(modified()&&!confirm('Close this form? Unsaved entries will be cleared.'))return;clearValidation();active=null;fields.replaceChildren();panel.classList.add('hidden');const url=new URL(location.href);url.searchParams.delete('form');history.replaceState(null,'',url);document.getElementById('forms').scrollIntoView();formGrid.querySelector('button')?.focus()};
form.addEventListener('reset',e=>{if(modified()&&!confirm('Clear all current entries?'))e.preventDefault();else setTimeout(()=>{clearValidation();syncConditions();emailRecipient.value=active&&!configs[active].noEmail?demoEmailRecipient:'';copyEmailStatus.textContent='';deliveryStatus.textContent='';showStatus('Form cleared.');},0)});
const initial=new URLSearchParams(location.search).get('form');if(initial&&configs[initial])openForm(initial,true);

function latin(s){return String(s??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[—–]/g,'-').replace(/…/g,'...').replace(/[^\x20-\x7E\n\r\t]/g,'?')}
function ps(s){return '('+latin(s).replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)').replace(/\r/g,'').replace(/\n/g,'\\n').replace(/\t/g,' ')+')'}
function wrap(s,max=85){const lines=[];for(const part of latin(s).split('\n')){let line='';for(const w of part.split(/\s+/)){if(!w)continue;if(w.length>max){if(line){lines.push(line);line=''}for(let i=0;i<w.length;i+=max)lines.push(w.slice(i,i+max));continue}if(line.length+w.length+1>max){lines.push(line);line=w}else line+=(line?' ':'')+w}lines.push(line)}return lines}
function pdfData(c,blank){const objs=[null],add=s=>(objs.push(s),objs.length-1),set=(i,s)=>objs[i]=s,ref=i=>i+' 0 R';const catalog=add(''),pages=add(''),font=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'),bold=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');const currentPages=[],allFields=[];let page,cmd,anns,y,pageNo=0;const green='0.09 0.25 0.21',blue='0.13 0.37 0.29';
 const stream=s=>'<< /Length '+s.length+' >>\nstream\n'+s+'\nendstream';
 function lineText(t,x,yy,size=10,weight='F1',color='0.14 0.22 0.18'){cmd.push('BT /'+weight+' '+size+' Tf '+color+' rg 1 0 0 1 '+x+' '+yy+' Tm '+ps(t)+' Tj ET')}
 function newPage(){if(page)finish();page=add('');cmd=[];anns=[];pageNo++;cmd.push(green+' rg 0 722 612 70 re f');lineText('LICKING COUNTY DOG SHELTER - WEBSITE CONCEPT',36,768,10,'F2','1 1 1');lineText(c.title,36,744,20,'F2','1 1 1');lineText('DEMO - NOT AN OFFICIAL SUBMISSION',36,704,10,'F2','0.66 0.24 0.13');lineText('Page '+pageNo+' | Review original instructions before official use.',36,25,9);y=680}
 function finish(){const content=add(stream(cmd.join('\n')));set(page,'<< /Type /Page /Parent '+ref(pages)+' /MediaBox [0 0 612 792] /Resources << /Font << /F1 '+ref(font)+' /F2 '+ref(bold)+' >> >> /Contents '+ref(content)+' /Annots ['+anns.map(ref).join(' ')+'] >>');currentPages.push(page)}
 function need(height){if(y-height<56)newPage()}
 function note(t){for(const l of wrap(t,90)){need(14);lineText(l,36,y,9);y-=13}y-=7}
 newPage();note(c.desc);note(c.privacy||'Sample data only. No data is submitted online. Staff must approve the digital process.');if(c.original)note('Official source: '+c.original);else note('Proposed workflow for shelter review; no official form published.');
 for(const spec of exportFields(c,blank)){if(spec.group){need(75);y-=7;cmd.push('0.89 0.94 0.88 rg 36 '+(y-6)+' 540 23 re f');lineText(spec.group,43,y+1,11,'F2',blue);y-=37;continue}
 const x=form.elements.namedItem(spec.id);let value=blank||!x||x.disabled?'':(spec.type==='check'?(x.checked?'Yes':'No'):(x.value||''));
 let label=spec.label+(spec.type==='check'?' (Yes/No)':'');const labels=wrap(label,91);const lines=wrap(value,84);const isMulti=spec.type==='textarea'||lines.length>1;const h=Math.min(480,Math.max(isMulti?70:26,lines.length*13+12));need(h+labels.length*13+12);for(const l of labels){lineText(l,36,y,10,'F2');y-=13}const bottom=y-h+4;
 // Each widget is a top-level text field. The appearance stream shows saved values.
 const txt=lines.slice(0,Math.max(1,Math.floor((h-8)/12))).map((l,i)=>'BT /F1 10 Tf 0.12 0.20 0.16 rg 1 0 0 1 6 '+(h-15-i*12)+' Tm '+ps(l)+' Tj ET').join('\n');
 const ap=add('<< /Type /XObject /Subtype /Form /BBox [0 0 540 '+h+'] /Resources << /Font << /F1 '+ref(font)+' >> >> /Length '+('0.97 0.98 0.96 rg 0 0 540 '+h+' re f\n0.65 0.72 0.66 RG 0.7 w 0.5 0.5 539 '+(h-1)+' re S\n'+txt).length+' >>\nstream\n0.97 0.98 0.96 rg 0 0 540 '+h+' re f\n0.65 0.72 0.66 RG 0.7 w 0.5 0.5 539 '+(h-1)+' re S\n'+txt+'\nendstream');
 const widget=add('<< /Type /Annot /Subtype /Widget /FT /Tx /T '+ps(spec.id)+' /TU '+ps(label)+' /V '+ps(value)+' /DV '+ps(value)+' /Rect [36 '+bottom+' 576 '+(bottom+h)+'] /P '+ref(page)+' /F 4 /Ff '+(isMulti?4096:0)+' /DA (/F1 10 Tf 0.12 0.20 0.16 rg) /AP << /N '+ref(ap)+' >> /MK << /BG [0.97 0.98 0.96] /BC [0.65 0.72 0.66] >> /BS << /W 0.7 /S /S >> >>');anns.push(widget);allFields.push(widget);y=bottom-18}
 finish();set(pages,'<< /Type /Pages /Count '+currentPages.length+' /Kids ['+currentPages.map(ref).join(' ')+'] >>');const acro=add('<< /Fields ['+allFields.map(ref).join(' ')+'] /DR << /Font << /F1 '+ref(font)+' >> >> /DA (/F1 10 Tf 0 g) /NeedAppearances false >>');set(catalog,'<< /Type /Catalog /Pages '+ref(pages)+' /AcroForm '+ref(acro)+' >>');let pdf='%PDF-1.7\n',offset=[0];for(let i=1;i<objs.length;i++){offset.push(pdf.length);pdf+=i+' 0 obj\n'+objs[i]+'\nendobj\n'}let start=pdf.length;pdf+='xref\n0 '+objs.length+'\n0000000000 65535 f \n';for(let i=1;i<objs.length;i++)pdf+=String(offset[i]).padStart(10,'0')+' 00000 n \n';pdf+='trailer\n<< /Size '+objs.length+' /Root '+ref(catalog)+' >>\nstartxref\n'+start+'\n%%EOF\n';return new Blob([pdf],{type:'application/pdf'})}
function getPDF(blank=false){const c=configs[active];return {blob:pdfData(c,blank),name:'LCDS-demo-'+active+(blank?'-blank':'-completed')+'.pdf'}}
function downloadPdf(p){const url=URL.createObjectURL(p.blob),a=el('a',{href:url,download:p.name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
form.addEventListener('submit',e=>{e.preventDefault();if(!active||!validForm())return;downloadPdf(getPDF());showStatus('PDF downloaded. Open it in your PDF viewer to verify and make any further edits. Nothing was sent.')});
document.getElementById('blankPDF').onclick=()=>{if(!active)return;downloadPdf(getPDF(true));showStatus('Blank editable PDF downloaded. Open with a PDF viewer capable of saving form fields.')};
// Copy before validation: applicants may need the address even if they save the PDF first.
document.getElementById('copyEmail').onclick=async()=>{
 if(!active||configs[active].noEmail)return;
 const address=emailRecipient.value;
 let copied=false;
 try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(address);copied=true}}catch(_){}
 if(!copied){
  try{emailRecipient.focus();emailRecipient.select();emailRecipient.setSelectionRange(0,address.length);copied=!!document.execCommand?.('copy')}catch(_){}
 }
 copyEmailStatus.textContent=copied?'Email address copied. Paste it into the To field in your email app.':'Select and copy the address manually, then paste it into the To field.';
};
function fallbackEmail(p,c){
 downloadPdf(p);
 deliveryStatus.textContent='PDF downloaded. Your email app may open with the demo address. Attach the PDF manually. Do not send the demo message.';
 const subject='DEMO - '+c.title;
 const body='Website redesign concept for review. Do not send this demo message.\n\nAttach the downloaded PDF manually to preview the workflow.';
 const to=emailRecipient.value;
 window.location.href='mailto:'+encodeURI(to)+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
}
document.getElementById('sharePDF').onclick=async()=>{
 if(!active||configs[active].noEmail||!validForm('email'))return;
 const c=configs[active],p=getPDF(),file=new File([p.blob],p.name,{type:'application/pdf'});
 let shareSupported=false;
 try{shareSupported=typeof navigator.share==='function'&&!!navigator.canShare?.({files:[file]})}catch(_){}
 if(!shareSupported){fallbackEmail(p,c);return}
 deliveryStatus.textContent='Choose your email app, paste the copied address into To, and check the PDF attachment. Do not send the demo message.';
 try{
  await navigator.share({files:[file],title:'Demo '+c.title,text:'Demonstration only. Do not send this sample application.'});
  deliveryStatus.textContent='Share menu closed. Review the message and PDF attachment in your chosen app. The website did not send anything automatically.';
 }catch(err){
  if(err.name==='AbortError')deliveryStatus.textContent='Sharing canceled. No automatic submission was made.';
  else fallbackEmail(p,c);
 }
};
