'use strict';
const AR='٠١٢٣٤٥٦٧٨٩';
const state={route:'home',theme:'light'};
const n=v=>String(v).replace(/[0-9]/g,d=>AR[+d]);
const egp=v=>n(v)+' ج.م';
const ICON={
  back:'<path d="m14.5 6-6 6 6 6"/>', bell:'<path d="M18 8.6a6 6 0 1 0-12 0c0 6.4-2.4 8.1-2.4 8.1h16.8S18 15 18 8.6z"/><path d="M13.7 20.4a2 2 0 0 1-3.4 0"/>',
  check:'<path d="m5 12.6 4.4 4.4L19 7.4"/>', lock:'<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  play:'<path d="M8.6 5.4 19 12 8.6 18.6z"/>', chev:'<path d="m6 9.5 6 6 6-6"/>',
  doc:'<path d="M6 3.5h7.4L19 9v11.5H6z"/><path d="M13.4 3.5V9H19"/>',
  clock:'<circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3 1.9"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10.5h18"/><circle cx="16.6" cy="14.8" r="1.1" fill="currentColor" stroke="none"/>',
  chat:'<path d="M20.5 11.6a8.2 8.2 0 0 1-11.9 7.3L4 20.5l1.7-4.4A8.2 8.2 0 1 1 20.5 11.6z"/>',
  user:'<circle cx="12" cy="8" r="3.4"/><path d="M4.8 20c0-3.5 3.2-6 7.2-6s7.2 2.5 7.2 6"/>',
  card:'<rect x="3" y="5.5" width="18" height="13" rx="3"/><path d="M3 10h18"/>',
  star:'<path d="m12 4 2.4 5 5.6.8-4 4 .9 5.6L12 16.8 7.1 19.4l.9-5.6-4-4L9.6 9z"/>',
  fire:'<path d="M12 3s5 4.2 5 8.6A5 5 0 0 1 7 11.6C7 8.4 9.5 6 9.5 6s.6 2.2 2 3.2C12.6 7.4 12 4.8 12 3z"/>',
  cert:'<circle cx="12" cy="9" r="5"/><path d="m8.6 13.4-1 7 4.4-2.4 4.4 2.4-1-7"/>',
  gift:'<rect x="3.5" y="8.5" width="17" height="12" rx="2"/><path d="M3.5 12.5h17M12 8.5v12"/><path d="M12 8.5S10.8 4 8.5 4a2.2 2.2 0 0 0 0 4.5zM12 8.5S13.2 4 15.5 4a2.2 2.2 0 0 1 0 4.5z"/>',
  pin:'<path d="M12 21s6.4-5.6 6.4-10.4A6.4 6.4 0 0 0 5.6 10.6C5.6 15.4 12 21 12 21z"/><circle cx="12" cy="10.4" r="2.3"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3.5v2M12 18.5v2M4.9 7.8l1.7 1M17.4 15.2l1.7 1M4.9 16.2l1.7-1M17.4 8.8l1.7-1"/>',
  globe:'<circle cx="12" cy="12" r="8.4"/><path d="M3.6 12h16.8M12 3.6c2.4 2.4 3.6 5.2 3.6 8.4s-1.2 6-3.6 8.4c-2.4-2.4-3.6-5.2-3.6-8.4S9.6 6 12 3.6z"/>',
  exit:'<path d="M14 7V5a1.5 1.5 0 0 0-1.5-1.5h-6A1.5 1.5 0 0 0 5 5v14a1.5 1.5 0 0 0 1.5 1.5h6A1.5 1.5 0 0 0 14 19v-2"/><path d="M10.5 12H20M17 8.8 20 12l-3 3.2"/>',
  dl:'<path d="M12 4v10M8 10.5l4 4 4-4M5 20h14"/>',
  quiz:'<circle cx="12" cy="12" r="8.4"/><path d="M9.6 9.4a2.4 2.4 0 1 1 3.4 2.2c-.7.4-1 .9-1 1.6v.4M12 17v.1"/>'
};
const ic=(k,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24">${ICON[k]||''}</svg>`;

const DATA={
  me:{name:'زياد الشيخ',initials:'ز',stage:'تالتة ثانوي · علمي علوم',phone:'01012345678',points:340,goal:365},
  courses:[
    {t:'الفيزياء — تالتة ثانوي',teach:'م. محمد عبد الغني',pct:62,tint:'a',tag:'تالتة ثانوي',lessons:64,done:40},
    {t:'الكيمياء — تالتة ثانوي',teach:'د. منى السيد',pct:38,tint:'b',tag:'تالتة ثانوي',lessons:48,done:18},
    {t:'الأحياء — تالتة ثانوي',teach:'د. هالة رشدي',pct:14,tint:'c',tag:'تالتة ثانوي',lessons:52,done:7}
  ],
  chapters:[
    {n:1,t:'الحركة الدورانية',lessons:8,done:8,open:false},
    {n:2,t:'الجاذبية والحركة المدارية',lessons:7,done:7,open:false},
    {n:3,t:'الزخم والتصادمات',lessons:9,done:4,open:true},
    {n:4,t:'الشغل والطاقة',lessons:8,done:0,open:false,locked:true},
    {n:5,t:'المرونة والاهتزاز',lessons:9,done:0,open:false,locked:true}
  ],
  chapterLessons:[
    {t:'الدرس ١ — مقدمة الزخم',dur:'١٤:٢٠',state:'done'},
    {t:'الدرس ٢ — قانون حفظ الزخم',dur:'١٨:٤٥',state:'done'},
    {t:'الدرس ٣ — التصادمات المرنة',dur:'١٨:٢٤',state:'now'},
    {t:'الدرس ٤ — التصادمات غير المرنة',dur:'١٦:١٠',state:''},
    {t:'امتحان الفصل الثالث',dur:'١٠ أسئلة',state:'quiz'}
  ],
  attendance:{pct:92,present:24,absent:2,late:1},
  invoices:[
    {id:'INV-2481',t:'باقة الترم الثاني',amt:1500,st:'paid',d:'١٠ ديسمبر'},
    {id:'INV-2270',t:'دفعة أولى — باقة الترم الأول',amt:750,st:'paid',d:'٢ سبتمبر'},
    {id:'INV-2510',t:'المتبقي من باقة الترم الثاني',amt:750,st:'due',d:'٢٠ يناير'}
  ],
  notes:[
    'الزخم كمية متجهة: <b>p = m × v</b> ووحدته kg·m/s.',
    'في النظام المعزول، الزخم الكلي قبل التصادم = الزخم الكلي بعده.',
    'التصادم المرن: الطاقة الحركية محفوظة. غير المرن: جزء منها يتحول حرارة.'
  ]
};

/* ---------- screens ---------- */
function head(title,sub,{back=false,actions=true}={}){
  return `<div class="apphead">
    ${back?`<button class="iconbtn" data-route="home">${ic('back')}</button>`:''}
    <div class="apphead-txt"><h1>${title}</h1>${sub?`<p>${sub}</p>`:''}</div>
    ${actions?`<button class="iconbtn dot" data-route="notifications">${ic('bell')}</button>`:''}
    <span class="avatar">${DATA.me.initials}</span>
  </div>`;
}

function screenHome(){
  const c=DATA.courses[0];
  return `<div class="screen">
    ${head('أهلاً يا زياد','يومك فيه حصة واحدة و٣ دروس مستنياك')}
    <div class="card">
      <div class="continue">
        <div class="thumb"><span class="play"></span></div>
        <div style="flex:1;min-width:0">
          <div class="cont-t">كمّل من حيث وقفت</div>
          <div class="cont-s">الفيزياء · الفصل ٣ · الدرس ٣</div>
          <div class="prog"><i style="width:38%"></i></div>
        </div>
        <button class="btn btn-primary btn-sm" data-route="lesson" style="height:34px">كمّل</button>
      </div>
    </div>
    <div class="card live-card">
      <div class="lt"><span class="pill live"><span class="d"></span>مباشر الآن</span><span style="font-size:10.5px;opacity:.8">بدأ ٤:٠٠ م</span></div>
      <h3>فيزياء — الحركة الدورانية</h3>
      <p>م. محمد عبد الغني · حصة المراجعة</p>
      <button class="btn solid" style="width:100%;margin-top:12px" data-toast="هتفتح الحصة المباشرة">${ic('play')} ادخل الحصة</button>
    </div>
    <div class="stats">
      <div class="stat accent"><b>${n(DATA.me.points)}</b><span>نقطة خطوة</span></div>
      <div class="stat"><b>${n(7)}</b><span>يوم متواصل</span></div>
      <div class="stat"><b>${n(3)}</b><span>كورسات</span></div>
    </div>
    <div class="sec"><h2>كورساتي</h2><button data-route="course">كل الكورسات</button></div>
    <div class="hscroll">
      ${DATA.courses.map(x=>`<div class="ccard" data-route="course">
        <div class="cover t-${x.tint}"><span class="lbl">${x.tag}</span></div>
        <div class="body"><div class="t">${x.t}</div><div class="m">${x.teach}</div>
        <div class="prog"><i style="width:${x.pct}%"></i></div></div></div>`).join('')}
    </div>
    <div class="sec"><h2>حصتك الجاية</h2></div>
    <div class="card" style="margin-bottom:0">
      <div class="rows">
        <div class="row" style="padding-top:0"><div class="ico info">${ic('clock')}</div>
          <div class="row-main"><div class="row-t">كيمياء — المركبات العضوية</div><div class="row-s">د. منى السيد · ٦:٣٠ م</div></div>
          <div class="row-end"><span class="pill neutral">النهاردة</span></div></div>
        <div class="row"><div class="ico">${ic('doc')}</div>
          <div class="row-main"><div class="row-t">امتحان الفصل الثالث</div><div class="row-s">الفيزياء · ١٠ أسئلة · ٢٠ دقيقة</div></div>
          <div class="row-end"><span class="pill warn">لازم تخلصه</span></div></div>
      </div>
    </div>
  </div>`;
}

function screenCourse(){
  const c=DATA.courses[0];
  return `<div class="screen" style="padding:0">
    <div class="hero">
      <div class="art t-a"></div><div class="fade"></div>
      <div class="nav"><button data-route="home">${ic('back')}</button><button data-toast="اتحفظ في المحفوظات">${ic('star')}</button></div>
      <div class="txt"><h1>الفيزياء — تالتة ثانوي</h1>
        <div class="meta"><span class="star">★ ٤.٩</span><span>${n(412)} طالب</span><span>${n(64)} درس</span></div></div>
    </div>
    <div class="sheet">
      <div style="padding:0 16px">
        <div class="teacher"><span class="av">م ع</span>
          <div style="flex:1"><div class="row-t">م. محمد عبد الغني <span class="verif">${ic('check')}موثّق</span></div>
          <div class="row-s">مدرس الفيزياء · ${n(12)} سنة خبرة</div></div>
          <span class="pill ok"><span class="d"></span>أنت مشترك</span></div>
        <div class="card flat" style="background:var(--surface-2);box-shadow:none">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px">
            <span class="tiny muted">تقدمك في الكورس</span><b class="tiny num">${n(62)}٪</b></div>
          <div class="prog" style="margin:0"><i style="width:62%"></i></div>
        </div>
        <div class="sec" style="margin-top:14px"><h2>الفصول</h2><span class="tiny muted">${n(5)} فصول · ${n(41)} درس</span></div>
        ${DATA.chapters.map(ch=>`
          <div class="chapter ${ch.open?'open':''}">
            <button class="ch-head" data-chapter="${ch.n}">
              <span class="ch-num ${ch.done===ch.lessons?'done':ch.locked?'locked':''}">${ch.done===ch.lessons?ic('check'):ch.locked?ic('lock'):n(ch.n)}</span>
              <span style="flex:1;text-align:start"><span class="ch-t">${ch.t}</span>
                <span class="ch-s">${n(ch.lessons)} دروس · ${n(ch.done)} مكتمل</span></span>
              <span class="ch-caret">${ic('chev')}</span>
            </button>
            ${ch.open?`<div class="ch-lessons">
              ${DATA.chapterLessons.map(l=>`<div class="lesson ${l.state==='done'?'done':l.state==='now'?'now':''}" ${l.state==='quiz'?'data-toast="هيبدأ الامتحان"':'data-route="lesson"'}>
                <span class="st">${l.state==='done'?ic('check'):l.state==='quiz'?ic('quiz'):ic('play')}</span>
                <span style="flex:1">${l.t}</span><span class="dur">${l.dur}</span></div>`).join('')}
            </div>`:''}
            ${ch.locked?`<div style="padding:0 12px 11px;font-size:10px;color:var(--ink-3)">يتفتح بعد ما تخلص امتحان الفصل ${n(ch.n-1)}</div>`:''}
          </div>`).join('')}
        <button class="btn btn-primary btn-block" style="margin:6px 0 4px" data-route="lesson">${ic('play')} كمّل الدرس ٣</button>
      </div>
    </div>
  </div>`;
}

function screenLesson(){
  return `<div class="screen" style="padding:0">
    <div class="player">
      <div class="art"></div>
      <div class="nav" style="position:absolute;top:10px;inset-inline:14px;display:flex;justify-content:space-between;z-index:3">
        <button class="iconbtn" style="background:rgba(9,17,26,.45);border:0;color:#fff" data-route="course">${ic('back')}</button>
        <button class="iconbtn" style="background:rgba(9,17,26,.45);border:0;color:#fff" data-toast="هيتنزّل الدرس">${ic('dl')}</button>
      </div>
      <div class="center"><span class="bigplay"></span></div>
      <div class="ctrl"><span class="time">٧:٠٢</span><div class="track"><i></i></div><span class="time">١٨:٢٤</span></div>
    </div>
    <div style="padding:0 16px">
      <div class="lesson-head">
        <div class="tiny muted">الفيزياء · الفصل ٣ · الدرس ٣</div>
        <h1>التصادمات المرنة وغير المرنة</h1>
        <p>${n(18)} دقيقة · م. محمد عبد الغني</p>
      </div>
      <div class="sec" style="margin-top:12px"><h2>مع الدرس</h2><span class="tiny muted">اسحب</span></div>
      <div class="slider" id="extras">
        <div class="slide"><div class="card" style="margin:0;height:100%">
          <div class="card-h" style="display:flex;align-items:center;gap:7px;margin-bottom:6px">
            <span class="ico info" style="width:26px;height:26px;border-radius:9px">${ic('doc')}</span>
            <b style="font-size:12px">ملاحظات الدرس</b></div>
          ${DATA.notes.map(x=>`<div class="note-item"><span style="color:var(--accent)">•</span><span>${x}</span></div>`).join('')}
          <button class="btn btn-ghost btn-sm btn-block" style="margin-top:6px" data-toast="هيتحمّل ملف الملاحظات">حمّل الملزمة</button>
        </div></div>
        <div class="slide"><div class="card" style="margin:0;height:100%">
          <div style="display:flex;align-items:center;gap:7px;margin-bottom:6px">
            <span class="ico warn" style="width:26px;height:26px;border-radius:9px">${ic('quiz')}</span>
            <b style="font-size:12px">امتحان الدرس</b></div>
          <div class="qrow"><span>عدد الأسئلة</span><b>${n(10)}</b></div>
          <div class="qrow"><span>المدة</span><b>${n(15)} دقيقة</b></div>
          <div class="qrow"><span>أعلى درجة سابقة</span><b>${n(8)}/${n(10)}</b></div>
          <button class="btn btn-primary btn-sm btn-block" style="margin-top:8px" data-toast="هيبدأ الامتحان">ابدأ الامتحان</button>
        </div></div>
        <div class="slide"><div class="card" style="margin:0;height:100%">
          <div style="display:flex;align-items:center;gap:7px;margin-bottom:8px">
            <span class="ico ok" style="width:26px;height:26px;border-radius:9px">${ic('chat')}</span>
            <b style="font-size:12px">اسأل في الدرس</b></div>
          <p style="font-size:11px;color:var(--ink-3);line-height:1.6">سؤال في نقطة مش واضحة؟ ابعت للمدرس وهيوصلك رد في نفس اليوم.</p>
          <button class="btn btn-ghost btn-sm btn-block" style="margin-top:8px" data-toast="هيتفتح الشات مع المدرس">اكتب سؤالك</button>
        </div></div>
      </div>
      <div class="dots"><i class="on"></i><i></i><i></i></div>
      <div class="sec"><h2>الدرس الجاي</h2></div>
      <div class="card" style="margin-bottom:12px">
        <div class="row" style="padding:0">
          <div class="ico">${ic('play')}</div>
          <div class="row-main"><div class="row-t">الدرس ٤ — التصادمات غير المرنة</div><div class="row-s">١٦:١٠ · ${n(4)} أسئلة</div></div>
          <div class="row-end"><button class="btn btn-ghost btn-sm" data-toast="الدرس الجاي">التالي</button></div>
        </div>
      </div>
      <button class="btn btn-primary btn-block" data-toast="خلصت الدرس — اتضافت ${n(2)} نقطة">${ic('check')} خلّصت الدرس</button>
      <div style="height:6px"></div>
    </div>
  </div>`;
}

function screenAttendance(){
  const days=[];
  // December 2026 starts Tuesday; week starts Saturday
  const offset=3;
  for(let i=0;i<offset;i++) days.push('<div class="day" style="background:transparent"></div>');
  const marks={1:'present',2:'present',3:'present',4:'absent',6:'present',7:'present',8:'present',9:'late',10:'present',11:'today'};
  for(let d=1;d<=31;d++){
    const k=marks[d]||'';
    days.push(`<div class="day ${k}">${n(d)}</div>`);
  }
  return `<div class="screen">
    ${head('الحضور والغياب','ديسمبر ٢٠٢٦')}
    <div class="card">
      <div style="display:flex;align-items:center;gap:14px">
        <div class="ring">
          <svg width="104" height="104"><circle class="track" cx="52" cy="52" r="46"/><circle class="val" cx="52" cy="52" r="46" stroke-dasharray="266 289"/></svg>
          <div class="t"><b>${n(92)}٪</b><span>نسبة الحضور</span></div>
        </div>
        <div style="flex:1">
          <div class="qrow" style="padding:4px 0"><span class="muted">حصص حضرتها</span><b>${n(24)}</b></div>
          <div class="qrow" style="padding:4px 0"><span class="muted">غياب</span><b style="color:var(--bad)">${n(2)}</b></div>
          <div class="qrow" style="padding:4px 0"><span class="muted">تأخير</span><b style="color:var(--warn)">${n(1)}</b></div>
        </div>
      </div>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:12.5px">ديسمبر</b>
        <div style="display:flex;gap:10px;font-size:9.5px;color:var(--ink-3)">
          <span><i style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--ok);margin-inline-end:4px"></i>حضر</span>
          <span><i style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--bad);margin-inline-end:4px"></i>غاب</span>
          <span><i style="display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--warn);margin-inline-end:4px"></i>تأخير</span>
        </div>
      </div>
      <div class="cal">
        ${['س','ح','ن','ث','ر','خ','ج'].map(d=>`<div class="dow">${d}</div>`).join('')}
        ${days.join('')}
      </div>
    </div>
    <div class="sec"><h2>آخر الحصص</h2></div>
    <div class="card">
      <div class="rows">
        ${[['فيزياء — الحركة الدورانية','النهاردة ٤:٠٠ م','present'],
           ['كيمياء — المركبات العضوية','أمس ٦:٣٠ م','present'],
           ['أحياء — الوراثة','الثلاثاء ٧:٠٠ م','late'],
           ['فيزياء — الزخم','الاثنين ٤:٠٠ م','absent']].map(([t,w,s])=>`
          <div class="row"><div class="ico ${s==='present'?'ok':s==='late'?'warn':'bad'}">${ic(s==='absent'?'clock':'check')}</div>
            <div class="row-main"><div class="row-t">${t}</div><div class="row-s">${w}</div></div>
            <div class="row-end"><span class="pill ${s==='present'?'ok':s==='late'?'warn':'bad'}">${s==='present'?'حضر':s==='late'?'تأخير':'غياب'}</span></div></div>`).join('')}
      </div>
    </div>
  </div>`;
}

function screenPayments(){
  const methods=[['فودافون كاش','#B8382C'],['إنستاباي','#6B4FA0'],['فيزا / ماستركارد','#0F4C97'],['فوري','#B0812C'],['أبل باي','#45535F']];
  return `<div class="screen">
    ${head('المدفوعات','باقة الترم الثاني')}
    <div class="card balance">
      <div class="lbl">المتبقي عليك</div>
      <div class="amt">${egp(750)}</div>
      <div class="due">الاستحقاق ٢٠ يناير · قسمين بدون فوايد</div>
      <button class="btn" data-toast="هيتفتح الدفع">${ic('card')} ادفع المتبقي</button>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <b style="font-size:12.5px">باقة الترم الثاني</b><span class="pill ok"><span class="d"></span>سارية</span></div>
      <div class="qrow"><span class="muted">بتشمل</span><b>${n(3)} كورسات + حصص مباشرة</b></div>
      <div class="qrow"><span class="muted">من</span><b>١ أكتوبر ٢٠٢٦</b></div>
      <div class="qrow"><span class="muted">لحد</span><b>٢٠ يناير ٢٠٢٧</b></div>
    </div>
    <div class="sec"><h2>اختار طريقة الدفع</h2></div>
    <div class="pay-methods">
      ${methods.map(([m,c],i)=>`<button class="pm ${i===0?'on':''}" data-pm><i style="background:${c}"></i>${m}</button>`).join('')}
    </div>
    <div class="sec"><h2>الفواتير</h2><button data-toast="هيتم تحميل كل الفواتير">تحميل الكل</button></div>
    <div class="card">
      <div class="rows">
        ${DATA.invoices.map(v=>`<div class="inv">
          <div class="ico ${v.st==='paid'?'ok':'warn'}">${ic(v.st==='paid'?'check':'clock')}</div>
          <div class="row-main"><div class="row-t">${v.t}</div><div class="row-s">${v.id} · ${v.d}</div></div>
          <div class="amt">${egp(v.amt)}</div>
          <span class="pill ${v.st==='paid'?'ok':'warn'}" style="margin-inline-start:6px">${v.st==='paid'?'مدفوع':'مستحق'}</span>
        </div>`).join('')}
      </div>
    </div>
    <div class="card flat" style="background:var(--surface-2)">
      <div class="row" style="padding:0"><div class="ico gold">${ic('gift')}</div>
        <div class="row-main"><div class="row-t">حوّل ${n(2)} من أصحابك وخد ${n(150)} جنيه خصم</div>
        <div class="row-s">الخصم بيتحسب على أقرب دفعة</div></div>
        <div class="row-end"><button class="btn btn-sm" data-toast="هيتفتح رابط الدعوة">شارك</button></div></div>
    </div>
  </div>`;
}

function screenNotifications(){
  const list=(items)=>items.map(([t,s,tm,unread,icon,tone])=>`
    <div class="notif ${unread?'unread':''}">
      <div class="ico ${tone}">${ic(icon)}</div>
      <div style="flex:1"><div class="t">${t}</div><div class="s">${s}</div><div class="tm">${tm}</div></div>
    </div>`).join('');
  return `<div class="screen">
    ${head('الإشعارات','٤ جديدة من ٩',{actions:false})}
    <div class="nday">النهاردة</div>
    ${list([
      ['حصة الفيزياء بدأت','م. محمد عبد الغني فتح الحصة المباشرة دلوقتي','قبل ٥ دقايق',true,'play','bad'],
      ['امتحان الفصل الثالث متاح','١٠ أسئلة · ١٥ دقيقة · لازم تخلصه قبل الحصة الجاية','قبل ساعة',true,'quiz','warn'],
      ['الدرس الجديد نزل','الزخم والتصادمات — الدرس ٣ اتضاف لكورس الفيزياء','قبل ٣ ساعات',true,'doc','info'],
      ['دفعة مستحقة','متبقي ٧٥٠ ج.م على باقة الترم الثاني · الاستحقاق ٢٠ يناير','قبل ٦ ساعات',true,'wallet','gold']
    ])}
    <div class="nday">أمس</div>
    ${list([
      ['حضرت حصة الكيمياء','اتسجل حضورك في حصة المركبات العضوية','أمس ٦:٣٠ م',false,'check','ok'],
      [`اتضافت ${n(2)} نقطة`,'خلصت درس «قانون حفظ الزخم» كامل','أمس ٣:١٠ م',false,'fire','info']
    ])}
    <div class="nday">قبل كده</div>
    ${list([
      ['فاتورة مدفوعة','تم تأكيد دفعة ١,٥٠٠ ج.م — باقة الترم الثاني','١٠ ديسمبر',false,'card','ok'],
      ['شهادة جديدة','خدت شهادة إتمام كورس الفيزياء — الفصل الأول','٢ ديسمبر',false,'cert','gold']
    ])}
    <button class="btn btn-ghost btn-block" style="margin-top:6px" data-toast="اتقريت كل الإشعارات">${ic('check')} علّم الكل كمقروء</button>
  </div>`;
}

function screenProfile(){
  return `<div class="screen">
    ${head('حسابي','',{actions:false})}
    <div class="prof">
      <span class="big">${DATA.me.initials}</span>
      <h1>${DATA.me.name}</h1>
      <p>${DATA.me.stage}</p>
      <span class="pill info" dir="ltr" style="unicode-bidi:isolate">${DATA.me.phone.slice(0,4)} ${DATA.me.phone.slice(4,7)} ${DATA.me.phone.slice(7)}</span>
    </div>
    <div class="points">
      <span class="n">${n(DATA.me.points)}</span>
      <div style="flex:1"><div class="tiny muted" style="margin-bottom:4px">باقي ${n(DATA.me.goal-DATA.me.points)} نقطة وتاخد كورس مجاني</div>
      <div class="bar"><i style="width:93%"></i></div></div>
    </div>
    <div class="sec"><h2>شهاداتي</h2><button data-toast="كل الشهادات">الكل</button></div>
    <div class="badges">
      <div class="badge gold">${ic('cert')}<b>الفيزياء</b><span>الفصل الأول</span></div>
      <div class="badge">${ic('cert')}<b>الكيمياء</b><span>الفصل الأول</span></div>
      <div class="badge" style="opacity:.55">${ic('cert')}<b>الأحياء</b><span>لسه</span></div>
    </div>
    <div class="sec"><h2>الحساب</h2></div>
    <div class="card">
      <div class="rows">
        <div class="row" style="padding-top:2px"><div class="ico info">${ic('user')}</div>
          <div class="row-main"><div class="row-t">بياناتي</div><div class="row-s">الاسم، المدرسة، رقم الموبايل</div></div>
          <div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
        <div class="row"><div class="ico info">${ic('wallet')}</div>
          <div class="row-main"><div class="row-t">المدفوعات</div><div class="row-s">متبقي ${egp(750)}</div></div>
          <div class="row-end"><button class="btn btn-sm" data-route="payments">افتح</button></div></div>
        <div class="row"><div class="ico">${ic('globe')}</div>
          <div class="row-main"><div class="row-t">اللغة</div><div class="row-s">العربية</div></div>
          <div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
        <div class="row"><div class="ico">${ic('gear')}</div>
          <div class="row-main"><div class="row-t">الإشعارات</div><div class="row-s">حصة، امتحان، دفع</div></div>
          <div class="row-end"><span class="pill ok">مفعّلة</span></div></div>
        <div class="row"><div class="ico bad">${ic('exit')}</div>
          <div class="row-main"><div class="row-t">تسجيل الخروج</div></div>
          <div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
      </div>
    </div>
    <p style="text-align:center;font-size:9.5px;color:var(--ink-4);margin:10px 0 4px">الخطوة أكاديمي · الإصدار ٢.٤</p>
  </div>`;
}

/* ---------- router ---------- */
const SCREENS={home:screenHome,course:screenCourse,lesson:screenLesson,attendance:screenAttendance,
  payments:screenPayments,notifications:screenNotifications,profile:screenProfile};
const TITLES={home:'الرئيسية',course:'الكورس',lesson:'الدرس',attendance:'الحضور',payments:'المدفوعات',notifications:'الإشعارات',profile:'الحساب'};
const app=document.getElementById('app');

function render(){
  const r=location.hash.replace(/^#\/?/,'')||'home';
  state.route=SCREENS[r]?r:'home';
  app.innerHTML=SCREENS[state.route]();
  app.scrollTop=0;
  document.querySelectorAll('.tab').forEach(t=>t.classList.toggle('on',t.dataset.route===state.route));
  document.querySelectorAll('.rail-nav button').forEach(b=>b.classList.toggle('on',b.dataset.route===state.route));
  document.getElementById('caption').textContent=TITLES[state.route];
  document.title=TITLES[state.route]+' — تطبيق الخطوة أكاديمي';
  bindScreen();
}
function toast(msg){
  const t=document.createElement('div');t.className='toast';t.textContent=msg;
  document.getElementById('toasts').appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateY(6px)'},2200);
  setTimeout(()=>t.remove(),2600);
}
function bindScreen(){
  const sl=app.querySelector('#extras');
  if(sl){
    const dots=[...app.querySelectorAll('.dots i')];
    sl.addEventListener('scroll',()=>{
      const i=Math.round(sl.scrollLeft/(268+10));
      dots.forEach((d,k)=>d.classList.toggle('on',k===Math.min(i,dots.length-1)));
    },{passive:true});
  }
}
document.addEventListener('click',e=>{
  const r=e.target.closest('[data-route]');
  if(r){e.preventDefault();location.hash='#/'+r.dataset.route;return;}
  const t=e.target.closest('[data-toast]');
  if(t){toast(t.dataset.toast);return;}
  const pm=e.target.closest('[data-pm]');
  if(pm){app.querySelectorAll('.pm').forEach(x=>x.classList.remove('on'));pm.classList.add('on');toast('اتغيرت طريقة الدفع');return;}
  const ch=e.target.closest('[data-chapter]');
  if(ch){ch.closest('.chapter').classList.toggle('open');}
});
window.addEventListener('hashchange',render);
document.getElementById('themeBtn').addEventListener('click',()=>{
  state.theme=state.theme==='dark'?'light':'dark';
  document.documentElement.dataset.theme=state.theme;
  document.getElementById('themeBtn').textContent=state.theme==='dark'?'الوضع الفاتح':'الوضع الداكن';
});
let lastY=0;
app.addEventListener('scroll',()=>{
  const y=app.scrollTop,tb=document.getElementById('tabbar');
  if(y>lastY+8&&y>60){tb.classList.add('hide');}else if(y<lastY-8){tb.classList.remove('hide');}
  lastY=y;
},{passive:true});
render();
/* ===== extra screens: exam / live / chat / more ===== */
if(!state.exam) state.exam={i:2,phase:'quiz',ans:{0:0,1:1,2:0,3:2,4:0,5:3,6:1,7:0}};
const QUESTIONS=[
  {q:'في التصادم المرن تمامًا، إيه اللي بيفضل ثابت قبل وبعد التصادم؟',o:['الطاقة الحركية والزخم','الزخم بس','الطاقة الحركية بس','مفيش حاجة بتفضل ثابتة'],c:0},
  {q:'وحدة قياس الزخم في النظام الدولي هي؟',o:['كجم·م/ث','نيوتن·متر','جول/ثانية','كجم·م/ث²'],c:0},
  {q:'جسمين متساويين في الكتلة والسرعة اتصدموا تصادم غير مرن تمامًا واتحركوا مع بعض. سرعتهم بعد التصادم؟',o:['صفر','نفس السرعة','ضعف السرعة','نص السرعة'],c:0},
  {q:'قانون حفظ الزخم بيتحقق في أي نظام؟',o:['مقفول ومعزول','مفتوح دايمًا','لو القوى خارجية كبيرة','لو التصادم مرن بس'],c:0},
  {q:'الدفع (Impulse) بيساوي؟',o:['التغير في الزخم','التغير في الطاقة','القوة ÷ الزمن','الكتلة × التسارع'],c:0},
  {q:'في التصادم غير المرن، الطاقة الحركية الكلية؟',o:['بتقل','بتزيد','بتفضل ثابتة','بتتحول لزخم'],c:0},
  {q:'لو الزخم الكلي قبل التصادم = ١٢ كجم·م/ث، يبقى بعده؟',o:['١٢ كجم·م/ث','صفر','أقل من ١٢','أكبر من ١٢'],c:0},
  {q:'أي تصادم فيه أقصى فقد للطاقة الحركية؟',o:['غير مرن تمامًا','مرن تمامًا','مرن جزئيًا','مفيش فرق'],c:0},
  {q:'الزخم كمية؟',o:['متجهة','قياسية','ثابتة دايمًا','بدون وحدة'],c:0},
  {q:'جسم ساكن اتصدم بجسم متحرك والتحموا. مركز ثقل النظام؟',o:['بيفضل متحرك بنفس سرعة مركز الثقل','بيقف','يرجع لورا','يتحرك أسرع'],c:0}
];
function ringPct(pct,label,sub){
  const C=2*Math.PI*46, on=C*pct/100;
  return `<div class="ring"><svg width="132" height="132" viewBox="0 0 104 104"><circle class="track" cx="52" cy="52" r="46"/><circle class="val" cx="52" cy="52" r="46" stroke-dasharray="${on.toFixed(1)} 289"/></svg><div class="t"><b>${n(pct)}٪</b><span>${label}</span></div></div>`;
}
function screenExam(){
  const e=state.exam;
  if(e.phase==='result'){
    const score=8;
    return `<div class="screen">
      ${head('نتيجة الامتحان','امتحان الفصل التالت — التصادمات',{back:false})}
      <div class="card result">
        ${ringPct(80,'الدرجة','')}
        <span class="pill ok" style="margin-top:4px"><span class="d"></span>نجحت</span>
        <h2>٨ من ١٠ صح</h2>
        <p>الدرجة النهائية ٨٠٪ · أعلى من درجة النجاح (٥٠٪)</p>
      </div>
      <div class="card" style="margin-top:12px"><div class="rows">
        <div class="row"><div class="ico ok">${ic('check')}</div><div class="row-main"><div class="row-t">إجابات صح</div></div><div class="row-end"><b>${n(8)}</b></div></div>
        <div class="row"><div class="ico bad">${ic('quiz')}</div><div class="row-main"><div class="row-t">إجابات غلط</div></div><div class="row-end"><b>${n(2)}</b></div></div>
        <div class="row"><div class="ico warn">${ic('clock')}</div><div class="row-main"><div class="row-t">الوقت اللي خدته</div></div><div class="row-end"><b>${n(8)}:${n(42)}</b></div></div>
      </div></div>
      <button class="btn btn-primary btn-block" style="margin-top:14px" data-route="course">${ic('back')} رجوع للكورس</button>
      <button class="btn btn-block" style="margin-top:8px" data-exphase="review">راجع إجاباتك</button>
      <p class="tiny muted" style="text-align:center;margin-top:10px">الفصل الرابع اتفتح بعد نجاحك في الامتحان</p>
    </div>`;
  }
  if(e.phase==='review'){
    const done=Object.keys(e.ans).length;
    return `<div class="screen">
      ${head('مراجعة قبل التسليم','امتحان الفصل التالت — التصادمات')}
      <div class="card">
        <div class="sec" style="margin:0 0 8px"><h2>أسئلة الامتحان</h2><span class="pill info">${n(done)} من ${n(10)} متجاوب</span></div>
        <div class="qgrid">${QUESTIONS.map((_,i)=>`<button class="${e.ans[i]!==undefined?'done':''} ${i===e.i?'now':''}" data-exq="${i}">${n(i+1)}</button>`).join('')}</div>
      </div>
      <div class="card" style="margin-top:12px"><div class="rows">
        <div class="row"><div class="ico ok">${ic('check')}</div><div class="row-main"><div class="row-t">متجاوب</div><div class="row-s">تقدر تعدّل أي إجابة قبل التسليم</div></div><div class="row-end"><b>${n(done)}</b></div></div>
        <div class="row"><div class="ico">${ic('clock')}</div><div class="row-main"><div class="row-t">الوقت الباقي</div></div><div class="row-end"><b>٨:٤٢</b></div></div>
      </div></div>
      <button class="btn btn-primary btn-block" style="margin-top:14px" data-exphase="result">${ic('check')} سلّم الامتحان</button>
      <button class="btn btn-block" style="margin-top:8px" data-exphase="quiz">رجوع للأسئلة</button>
    </div>`;
  }
  const q=QUESTIONS[e.i], a=e.ans[e.i];
  return `<div class="screen">
    ${head('امتحان الفصل التالت','التصادمات · ١٠ أسئلة · ١٠ دقايق',{back:false})}
    <div class="exambar">
      <span class="pill info">سؤال ${n(e.i+1)} من ${n(10)}</span>
      <span class="timer">${ic('clock')}<span id="exTimer">٠٨:٤٢</span></span>
    </div>
    <div class="qcard">
      <div class="q-t">${q.q}</div>
      <div class="opts">
        ${q.o.map((o,i)=>`<button class="opt ${a===i?'on':''}" data-opt="${i}"><span class="k">${n(i+1)}</span><span>${o}</span></button>`).join('')}
      </div>
    </div>
    <div class="qnav">
      <button class="btn" data-qprev ${e.i===0?'disabled':''}>السابق</button>
      <button class="btn" data-qnext ${e.i===9?'disabled':''}>التالي</button>
    </div>
    <button class="btn btn-primary btn-block" data-exphase="review">مراجعة وتسليم</button>
  </div>`;
}
function screenLive(){
  return `<div class="screen" style="padding:0">
    <div class="livehero">
      <div style="position:relative;display:flex;align-items:center;justify-content:space-between">
        <span class="pill live"><span class="d"></span>مباشر الآن</span>
        <button class="iconbtn" style="background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.2);color:#fff" data-route="home">${ic('back')}</button>
      </div>
      <h2>فيزياء — الحركة الدورانية</h2>
      <p>م. محمد عبد الغني · حصة مراجعة الفصل التالت</p>
      <div class="countdown">
        <div class="cd"><b>٠٠</b><span>ساعة</span></div>
        <div class="cd"><b>٢٣</b><span>دقيقة</span></div>
        <div class="cd"><b>١٤</b><span>ثانية</span></div>
      </div>
      <button class="livejoin" data-toast="هيتم فتح الحصة">${ic('play')} انضم للحصة</button>
    </div>
    <div style="padding:14px 16px 0">
      <div class="card"><div class="rows">
        <div class="row"><div class="ico info">${ic('user')}</div><div class="row-main"><div class="row-t">م. محمد عبد الغني</div><div class="row-s">مدرس الفيزياء · ١٢ سنة خبرة</div></div><div class="row-end"><span class="pill ok">متصل</span></div></div>
        <div class="row"><div class="ico">${ic('clock')}</div><div class="row-main"><div class="row-t">مدة الحصة</div><div class="row-s">بتفتح ١٠ دقايق قبل المعاد</div></div><div class="row-end"><b>٩٠ دقيقة</b></div></div>
      </div></div>
      <div class="sec"><h2>الحصة الجاية</h2><button data-route="attendance">الجدول</button></div>
      <div class="card"><div class="rows">
        <div class="row"><div class="ico info">${ic('clock')}</div><div class="row-main"><div class="row-t">كيمياء — المركبات العضوية</div><div class="row-s">بكرة ٦:٣٠ م · د. منى السيد</div></div><div class="row-end"><span class="pill info">تذكير</span></div></div>
      </div></div>
      <div class="sec"><h2>حصص مسجلة</h2><button data-toast="كل الحصص المسجلة">الكل</button></div>
      <div class="card"><div class="rows">
        <div class="row"><div class="ico ok">${ic('play')}</div><div class="row-main"><div class="row-t">التصادمات — الجزء الأول</div><div class="row-s">متاحة · ٥٢ دقيقة</div></div><div class="row-end"><span class="pill ok">مسجلة</span></div></div>
        <div class="row"><div class="ico ok">${ic('play')}</div><div class="row-main"><div class="row-t">قانون حفظ الزخم</div><div class="row-s">متاحة · ٤٨ دقيقة</div></div><div class="row-end"><span class="pill ok">مسجلة</span></div></div>
      </div></div>
    </div>
  </div>`;
}
function screenChat(){
  const M=[
    ['them','مساء الخير يا زياد، شفت إنك وقفت عند سؤال التصادم غير المرن؟','٩:١٢ م'],
    ['me','أيوه يا مستر، مش فاهم إزاي الطاقة بتقل والزخم ثابت','٩:١٤ م'],
    ['them','الزخم بيتحفظ لأن مفيش قوة خارجية. الطاقة بتتحول حرارة وصوت وتشويه في الجسمين.','٩:١٦ م'],
    ['me','يعني في التصادم غير المرن تمامًا الطاقة بتضيع كلها؟','٩:١٧ م'],
    ['them','مش كلها. الجسمين بيتحركوا مع بعض، ففي طاقة حركة لسه موجودة. اللي بيضيع هو الفرق.','٩:١٩ م'],
    ['me','تمام، فهمت. هحل أسئلة الفصل وأبعتلك','٩:٢٠ م']
  ];
  return `<div class="screen">
    ${head('المدرس','م. محمد عبد الغني · متصل الآن',{back:false,actions:false})}
    <div class="chatwrap">
      <div class="chatday">النهاردة</div>
      ${M.map(([w,t,tm])=>`<div class="bub ${w}">${t}<span class="t">${tm}</span></div>`).join('')}
    </div>
    <div class="composer">
      <input id="chatInput" placeholder="اكتب سؤالك للمدرس..." aria-label="اكتب رسالة">
      <button class="send" data-send="1" aria-label="ابعت">${ic('chat')}</button>
    </div>
  </div>`;
}
function screenMore(){
  return `<div class="screen">
    ${head('المزيد','كل حاجة تانية في التطبيق')}
    <div class="sec"><h2>التعلم</h2></div>
    <div class="card"><div class="rows">
      <div class="row"><div class="ico info">${ic('play')}</div><div class="row-main"><div class="row-t">الحصص المسجلة</div><div class="row-s">٢ حصة متاحة</div></div><div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
      <div class="row"><div class="ico">${ic('doc')}</div><div class="row-main"><div class="row-t">تحميلاتي</div><div class="row-s">ملازم وملفات</div></div><div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
      <div class="row"><div class="ico gold">${ic('star')}</div><div class="row-main"><div class="row-t">نقاطي والأوسمة</div><div class="row-s">٣٤٠ نقطة · باقي ٢٥ لكورس مجاني</div></div><div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
      <div class="row"><div class="ico info">${ic('chat')}</div><div class="row-main"><div class="row-t">كلّم المدرس</div><div class="row-s">رد في نفس اليوم</div></div><div class="row-end"><button class="btn btn-sm" data-route="chat">افتح</button></div></div>
    </div></div>
    <div class="sec"><h2>الحساب</h2></div>
    <div class="card"><div class="rows">
      <div class="row"><div class="ico">${ic('wallet')}</div><div class="row-main"><div class="row-t">الاشتراك والباقة</div><div class="row-s">باقة الترم الثاني</div></div><div class="row-end"><button class="btn btn-sm" data-route="payments">افتح</button></div></div>
      <div class="row"><div class="ico">${ic('bell')}</div><div class="row-main"><div class="row-t">الإشعارات</div><div class="row-s">حصة، امتحان، دفع</div></div><div class="row-end"><span class="pill ok">مفعّلة</span></div></div>
      <div class="row"><div class="ico">${ic('globe')}</div><div class="row-main"><div class="row-t">اللغة</div><div class="row-s">العربية</div></div><div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
    </div></div>
    <div class="sec"><h2>مساعدة</h2></div>
    <div class="card"><div class="rows">
      <div class="row"><div class="ico">${ic('quiz')}</div><div class="row-main"><div class="row-t">الأسئلة الشائعة</div></div><div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
      <div class="row"><div class="ico">${ic('chat')}</div><div class="row-main"><div class="row-t">كلّم الدعم</div><div class="row-s">من ٩ ص لـ ٩ م</div></div><div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
      <div class="row"><div class="ico bad">${ic('exit')}</div><div class="row-main"><div class="row-t">تسجيل الخروج</div></div><div class="row-end"><span class="ch-caret">${ic('chev')}</span></div></div>
    </div></div>
    <p class="tiny muted" style="text-align:center;margin-top:14px">الخطوة أكاديمي · نسخة ١.٠</p>
  </div>`;
}
Object.assign(SCREENS,{exam:screenExam,live:screenLive,chat:screenChat,more:screenMore});
Object.assign(TITLES,{exam:'الامتحان',live:'الحصة المباشرة',chat:'المدرس',more:'المزيد'});

document.addEventListener('click',ev=>{
  const t=ev.target.closest('[data-opt],[data-qnext],[data-qprev],[data-exphase],[data-exq],[data-send]');
  if(!t) return;
  if(t.dataset.opt!==undefined){state.exam.ans[state.exam.i]=+t.dataset.opt;render();return;}
  if(t.dataset.qnext!==undefined){state.exam.i=Math.min(9,state.exam.i+1);render();return;}
  if(t.dataset.qprev!==undefined){state.exam.i=Math.max(0,state.exam.i-1);render();return;}
  if(t.dataset.exq!==undefined){state.exam.i=+t.dataset.exq;state.exam.phase='quiz';render();return;}
  if(t.dataset.exphase){state.exam.phase=t.dataset.exphase;render();return;}
  if(t.dataset.send){
    const el=document.getElementById('chatInput');
    if(el&&el.value.trim()){toast('اتبعتت للمدرس');el.value='';}else{toast('اكتب رسالتك الأول');}
    return;
  }
});
/* countdown timer on the exam screen */
(function tick(){
  const el=document.getElementById('exTimer');
  if(el){
    const parts=el.textContent.split(':');
    let s=(+parts[0].replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)))*60+(+parts[1].replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
    if(s>0){s--;el.textContent=n(Math.floor(s/60)).padStart(2,'٠')+':'+n(s%60).padStart(2,'٠');}
  }
  setTimeout(tick,1000);
})();
render();
