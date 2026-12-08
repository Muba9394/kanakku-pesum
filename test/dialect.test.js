const P = require('../src/parser');
const C = [{id:1,name:'முருகன்'},{id:2,name:'மாணிக்கம்'},{id:3,name:'பாண்டி'},{id:4,name:'கமலா'},{id:5,name:'செல்வம்'},{id:6,name:'Kumar'}];
const E=(id,amount,type)=>({kind:'entry',id,amount,type}), Q=(intent,id)=>({kind:'query',intent,id}), CMD=(action,id)=>({kind:'command',action,id}), IGN={ignore:true};
const T = [
 ['chennai','முருகன் 200 ரூவா கணக்குல வச்சுக்கோ',E(1,200,'credit')],
 ['chennai','முருகன் கணக்குல 300 போடு',E(1,300,'credit')],
 ['chennai','செல்வம் 500 துட்டு குடுத்துட்டாரு',E(5,500,'payment')],
 ['chennai','கமலா அக்கா 150 கேஷ் குடுத்தாங்க',E(4,150,'payment')],
 ['chennai','பாண்டி எவ்ளோ பாக்கி வச்சிருக்காரு',Q('customer_balance',3)],
 ['chennai','மாணிக்கம் எவ்ளோ தரணும்பா',Q('customer_balance',2)],
 ['madurai','முருகன் எம்புட்டு பாக்கி',Q('customer_balance',1)],
 ['madurai','பாண்டி 400 ரூவா கட்டிப்புட்டாரு',E(3,400,'payment')],
 ['madurai','செல்வம் 250 ரூவா கொடுத்துப்புட்டாரு',E(5,250,'payment')],
 ['madurai','முருகன் அண்ணே 100 ரூவா கடன் சொல்லிட்டு போனாரு',E(1,100,'credit')],
 ['tirunelveli','முருகன் அண்ணாச்சி 300 ரூவா கணக்குல எழுதிக்கோ',E(1,300,'credit')],
 ['tirunelveli','செல்வம் எத்தன ரூவா பாக்கி',Q('customer_balance',5)],
 ['tirunelveli','கமலா 200 ரூவா அடைச்சிட்டாங்க',E(4,200,'payment')],
 ['tirunelveli','பாண்டி பாக்கி எம்புட்டுல',Q('customer_balance',3)],
 ['kongu','முருகன் 500 ரூவா கடனா வாங்கிட்டு போனாருங்க',E(1,500,'credit')],
 ['kongu','செல்வம் 300 ரூவா குடுத்துபோட்டாருங்க',E(5,300,'payment')],
 ['kongu','மாணிக்கம் எத்தனை ரூவா தரோணும்',Q('customer_balance',2)],
 ['kongu','கமலா அம்மிணி 100 ரூவா கடன்',E(4,100,'credit')],
 ['kongu','பாண்டி பாக்கி எவ்வளவுங்க',Q('customer_balance',3)],
 ['kanyakumari','முருகன் எத்ற ரூபா பாக்கி',Q('customer_balance',1)],
 ['kanyakumari','செல்வம் 200 ரூபா தந்நாரு',E(5,200,'payment')],
 ['kanyakumari','பாண்டி 300 ரூபா கடம் வாங்கினாரு',E(3,300,'credit')],
 ['kanyakumari','கமலா 150 ரூபா பைசா தந்நு',E(4,150,'payment')],
 ['palakkad','முருகன் எத்ர பாக்கியுண்டு',Q('customer_balance',1)],
 ['palakkad','செல்வம் 400 ரூபா தந்நு',E(5,400,'payment')],
 ['palakkad','பாண்டி 250 ரூபா கடம்',E(3,250,'credit')],
 ['palakkad','மாணிக்கம் எத்ர ரூபா தரானுண்டு',Q('customer_balance',2)],
 ['short','முருகன் 200',E(1,200,'credit')],
 ['short','முருகன்',Q('customer_balance',1)],
 ['short','மொத்த பாக்கி',Q('total_pending')],
 ['long','அண்ணே அந்த முருகன் இருக்காருல்ல அவரு இன்னைக்கு காலையில வந்து ஒரு 450 ரூபாய்க்கு அரிசி பருப்பு எல்லாம் வாங்கிட்டு கடன்ல எழுதிக்க சொன்னாரு',E(1,450,'credit')],
 ['long','நேத்து செல்வம் வந்து போன வாரம் வாங்குன கடன்ல 300 ரூபாய் கொடுத்துட்டு போனாரு',E(5,300,'payment')],
 ['cmd','நிறுத்து',CMD('stop')], ['cmd','போதும் கேட்டது',CMD('stop')],
 ['cmd','கடைசி பதிவை அழி',CMD('undo')], ['cmd','தப்பா போட்டுட்டேன் அழிச்சிடு',CMD('undo')],
 ['cmd','முருகன் கணக்கை திற',CMD('open',1)], ['cmd','பாண்டி கணக்கு காட்டு',CMD('open',3)],
 ['cmd','வாடிக்கையாளர் பட்டியல் காட்டு',CMD('customers')], ['cmd','அறிக்கை காட்டு',CMD('report')],
 ['cmd','முகப்புக்கு போ',CMD('home')], ['cmd','திரும்ப சொல்லு',CMD('repeat')],
 ['cmd','முருகனுக்கு நினைவூட்டு',CMD('remind',1)], ['cmd','பாண்டிக்கு மெசேஜ் அனுப்பு',CMD('remind',3)],
 ['cmd','என்ன சொல்லலாம்',CMD('help')],
 ['multi','முருகன் 200 ரூபாய் கடன் அப்புறம் செல்வம் 100 ரூபாய் கொடுத்தார்',{kind:'multi',n:2}],
 ['multi','பாண்டி 300 கடன், கமலா 150 கடன்',{kind:'multi',n:2}],
 ['multi','முருகன் 50 கடன் அடுத்து மாணிக்கம் 70 கடன் அடுத்து கமலா 20 கடன்',{kind:'multi',n:3}],
 ['chatter','அண்ணே டீ ஒன்னு போடுங்க',IGN],
 ['chatter','இன்னைக்கு மழை வரும் போல',IGN],
 ['chatter','சார் சில்லறை இருக்கா',IGN],
 ['chatter','10 ரூபாய் சேஞ்ச் குடுங்க',IGN],
 ['chatter','ரெண்டு வடை குடுங்க',IGN],
 ['chatter','எவ்வளவு ஆச்சு இதுக்கு',IGN],
];
const test = require('node:test'); const assert = require('node:assert');
test('dialect benchmark: 54 sentences across six regions, commands, multi-entry and shop chatter', () => {
  const bad = [];
  for (const [d, u, e] of T) {
    const r = P.understand(u, C, [], { live: true });
    let ok;
    if (e.ignore) ok = !P.actionable(r);
    else {
      ok = r.kind === e.kind && P.actionable(r);
      const id = r.customer_id || (r.customer && r.customer.id);
      if (ok && e.id) ok = id === e.id;
      if (ok && e.amount) ok = r.amount === e.amount;
      if (ok && e.type) ok = r.type === e.type;
      if (ok && e.intent) ok = r.intent === e.intent;
      if (ok && e.action) ok = r.action === e.action;
      if (ok && e.n) ok = r.entries && r.entries.length === e.n;
    }
    if (!ok) bad.push(`${d}: ${u}`);
  }
  assert.deepStrictEqual(bad, []);
});
