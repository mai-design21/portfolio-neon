// Neon interactive JS - script.js

// Simple tilt effect using mousemove
function applyTilt(selector) {
  document.querySelectorAll(selector).forEach(el=>{
    el.addEventListener('mousemove', (e)=>{
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateX(${ -y * 6 }deg) rotateY(${ x * 6 }deg) translateY(-6px)`;
      el.style.transition = 'transform 0.12s';
    });
    el.addEventListener('mouseleave', ()=>{ el.style.transform=''; el.style.transition='transform .6s ease'; });
  });
}

// IntersectionObserver for reveal animations
const io = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
    }
  });
},{threshold:0.18});

// observe timeline items
document.querySelectorAll('.tl-item').forEach(i=> io.observe(i));

// observe cards and skills
document.querySelectorAll('.card, .skill-card').forEach(i=> io.observe(i));

// apply tilt to interactive items
applyTilt('.tilt');

// Quiz logic: uses 30 real-ish questions from earlier dataset
const quizQuestions = [
  {q:'ما هو النظام المسؤول عن تسجيل المعاملات اليومية في المؤسسة؟', opts:['DSS','TPS','EIS','ES'], a:1},
  {q:'أي مما يلي ليس من مكونات نظم المعلومات الأساسية؟', opts:['الأجهزة','البرمجيات','التسويق','البيانات'], a:2},
  {q:'ما هو النظام الذي يدمج جميع عمليات المؤسسة في نظام واحد؟', opts:['MIS','ERP','DSS','TPS'], a:1},
  {q:'ما اختصار نظم دعم القرار بالإنجليزية؟', opts:['TPS','DSS','MIS','ERP'], a:1},
  {q:'أي عنصر مسؤول عن معالجة البيانات وتحويلها إلى معلومات؟', opts:['الأفراد','البيانات','البرمجيات','الإجراءات'], a:2},
  {q:'ما الدور الأساسي لـ الأمن السيبراني؟', opts:['تطوير البرامج','حماية الأنظمة','تنظيف البيانات','تصميم الواجهات'], a:1},
  {q:'ما المقصود بـ ERP؟', opts:['نظام مبيعات','تطبيق هاتف','تخطيط موارد المؤسسة','تحليل بيانات'], a:2},
  {q:'أي لغة تستخدم كثيرًا في تحليل البيانات؟', opts:['HTML','CSS','Python','SQL'], a:2},
  {q:'ما الذي يصف الحوسبة السحابية؟', opts:['تشغيل خوادم محلية','خدمات عبر الإنترنت','شبكة محلية','أداة تصميم'], a:1},
  {q:'أي مما يلي يعتبر مخرجا لنظم المعلومات؟', opts:['معلومات لمساعدة القرار','قرص صلب','شاشة','بطاقة أم'], a:0},
  {q:'ما المقصود بـ MIS؟', opts:['نظم معالجة المعاملات','نظم معلومات إدارية','نظم خبرة','نظم دعم القرار'], a:1},
  {q:'ما الذي يحدد قواعد وسياسات النظام؟', opts:['الإجراءات','البرمجيات','العتاد','البيانات'], a:0},
  {q:'أهم وظيفة لمحلل نظم هي:', opts:['إدارة الخوادم','تحليل احتياجات العمل','التسويق','بيع البرامج'], a:1},
  {q:'ما الفرق بين البيانات والمعلومات؟', opts:['لا فرق','البيانات خام والمعلومات معالجة','المعلومات خام','البيانات صور فقط'], a:1},
  {q:'أي تقنية تساعد في التنبؤ بالأنماط من البيانات؟', opts:['الذكاء الاصطناعي','الهندسة المدنية','الهولوجرام','التصميم'], a:0},
  {q:'ما الذي يساهم في تحسين سرعة استرجاع البيانات؟', opts:['تنظيم قواعد البيانات','زيادة الإعلانات','تغيير اللغة','تصغير الصور'], a:0},
  {q:'ما المقصود بـ TPS؟', opts:['نظم دعم القرار','نظم معالجة المعاملات','نظم تنفيذية','نظم خبرة'], a:1},
  {q:'أي أداة مستخدمة في قواعد البيانات؟', opts:['Photoshop','MySQL','Figma','Illustrator'], a:1},
  {q:'ما المقصود بـ DSS؟', opts:['نظام تداول','نظام دعم القرار','نظام مستندات','نظام برمجي'], a:1},
  {q:'أي من الخيارات يمثل إجراء في نظم المعلومات؟', opts:['قواعد العمل','الهاردوير','الملفات الخام','المستخدمين'], a:0},
  {q:'ما الذي يساعد على حماية البيانات أثناء النقل؟', opts:['التشفير','التصفية','التجريد','التنسيق'], a:0},
  {q:'أي من التالي مهارة سحابية؟', opts:['إدارة AWS','اختبار الختام','تصميم مطبوعات','تدقيق محاسبي'], a:0},
  {q:'البرمجيات في نظم المعلومات تعني:', opts:['الأجهزة','التطبيقات','الطاقم','البيانات'], a:1},
  {q:'أداة تصور بيانات شائعة:', opts:['Power BI','Notepad','Paint','Terminal'], a:0},
  {q:'ما الفرق بين OLTP وOLAP؟', opts:['OLTP للتقارير','OLTP للمعاملات، OLAP للتحليل','نفس الشيء','لا علاقة'], a:1},
  {q:'ما الذي يعد جزءًا من أمن الشبكات؟', opts:['Firewalls','تصميم الشعار','ترجمة','تحرير فيديو'], a:0},
  {q:'ما المقصود بـ ES؟', opts:['نظام DB','نظام يحاكي خبرة الخبراء','محرك بحث','نظام تشغيل'], a:1},
  {q:'أداة لإدارة الإصدارات؟', opts:['Git','Word','Excel','PowerPoint'], a:0},
  {q:'ما فائدة اختبارات QA؟', opts:['تحسين الجودة واكتشاف الأخطاء','زيادة الإعلانات','تسريع الشبكة','إنشاء DB'], a:0},
  {q:'ما فائدة مشاركة مشروعك على GitHub؟', opts:['عرض المهارات وفرص العمل','زيادة الإعلانات','تقليل الجودة','لا فائدة'], a:0}
];

// quiz state
let state = { total: quizQuestions.length, answered:0, correct:0, used: {} };

const quizArea = document.getElementById('quizArea');
const scoreEl = document.getElementById('score');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const summary = document.getElementById('quizSummary');

function updateScore(){ scoreEl.textContent = `${state.correct} / ${state.total}`; }

function renderQuestion(idx){
  const item = quizQuestions[idx];
  const card = document.createElement('div'); card.className='q-card fade-in';
  const q = document.createElement('div'); q.className='q-question'; q.textContent = (idx+1)+'. '+item.q;
  const opts = document.createElement('div'); opts.className='q-options';
  item.opts.forEach((op,i)=>{
    const b = document.createElement('div'); b.className='q-option'; b.textContent = op;
    b.addEventListener('click', ()=> {
      if(state.used[idx]) return;
      state.used[idx]=true; state.answered++;
      if(i===item.a){ state.correct++; b.classList.add('correct'); }
      else { b.classList.add('wrong'); opts.children[item.a].classList.add('correct'); }
      updateScore();
      // small scroll to next question
      setTimeout(()=> { const next = card.nextElementSibling; if(next) next.scrollIntoView({behavior:'smooth'}); }, 300);
      if(state.answered===state.total) showSummary();
    });
    opts.appendChild(b);
  });
  card.appendChild(q); card.appendChild(opts);
  quizArea.appendChild(card);
}

function startQuiz(){
  quizArea.innerHTML=''; summary.style.display='none';
  // shuffle questions
  const order = Array.from(quizQuestions.keys()).sort(()=>Math.random()-0.5);
  order.forEach(i=> renderQuestion(i));
  state={ total: quizQuestions.length, answered:0, correct:0, used:{} };
  updateScore();
  // reveal with observer
  document.querySelectorAll('.q-card').forEach(n=> io.observe(n));
  window.location.hash='quiz';
}

function showSummary(){
  summary.style.display='block';
  summary.innerHTML = `<h3>انتهى الاختبار</h3><p>النتيجة: ${state.correct} من ${state.total} — ${(Math.round(state.correct/state.total*100))}%</p>`;
  summary.scrollIntoView({behavior:'smooth'});
}

// buttons
startBtn.addEventListener('click', startQuiz);
resetBtn.addEventListener('click', ()=> { quizArea.innerHTML=''; summary.style.display='none'; state={ total: quizQuestions.length, answered:0, correct:0, used:{} }; updateScore(); });

// initial small inits
updateScore();
document.addEventListener('DOMContentLoaded', ()=> {
  // observe cards for reveal
  document.querySelectorAll('.card, .skill-card').forEach(n=> io.observe(n));
  // apply tilt after a short delay
  setTimeout(()=> applyTilt('.tilt'), 300);
});