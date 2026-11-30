const { interpret } = require('../src/parser');
const C = [{id:1,name:'முருகன்'},{id:2,name:'மாணிக்கம்'},{id:3,name:'பாண்டி'},{id:4,name:'கமலா'},{id:5,name:'செல்வம்'},{id:6,name:'Kumar'}];
// [utterance, expected]  expected: {kind, id?, amount?, type?, intent?, phone?, newc?}
const T = [
 // credit entries
 ['முருகன் 450 ரூபாய் கடன்', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['முருகனுக்கு 450 ரூபாய்க்கு சாமான் கொடுத்தேன்', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['பாண்டி ஐநூறு ரூபாய் கடன்', {kind:'entry',id:3,amount:500,type:'credit'}],
 ['கமலா ஆயிரம் ரூபாய் கடன்', {kind:'entry',id:4,amount:1000,type:'credit'}],
 ['மாணிக்கம் முந்நூறு ரூபாய் உதார்', {kind:'entry',id:2,amount:300,type:'credit'}],
 ['செல்வம் இருநூத்தம்பது ரூபாய் கடன்', {kind:'entry',id:5,amount:250,type:'credit'}],
 ['kumar ku 150 rupees credit', {kind:'entry',id:6,amount:150,type:'credit'}],
 ['murugan 450 credit', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['முருகன் 1200 ரூபா கடன்', {kind:'entry',id:1,amount:1200,type:'credit'}],
 ['முருகன் ஆயிரத்து ஐநூறு ரூபாய் கடன்', {kind:'entry',id:1,amount:1500,type:'credit'}],
 ['முருகன் இரண்டாயிரம் ரூபாய் கடன்', {kind:'entry',id:1,amount:2000,type:'credit'}],
 ['முருகன் ஐயாயிரம் ரூபாய் கடன்', {kind:'entry',id:1,amount:5000,type:'credit'}],
 ['முருகன் பத்தாயிரம் ரூபாய் கடன்', {kind:'entry',id:1,amount:10000,type:'credit'}],
 ['முருகன் நூற்றி ஐம்பது ரூபாய் கடன்', {kind:'entry',id:1,amount:150,type:'credit'}],
 ['முருகன் நூத்தம்பது ரூபாய் கடன்', {kind:'entry',id:1,amount:150,type:'credit'}],
 ['முருகன் அஞ்சு நூறு ரூபாய் கடன்', {kind:'entry',id:1,amount:500,type:'credit'}],
 ['முருகன் ௪௫௦ ரூபாய் கடன்', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['முருகன் கடன் 450 ரூபாய்', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['450 ரூபாய் முருகனுக்கு கடன்', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['முருகன் அண்ணன் 450 ரூபாய் கடன்', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['முருகன் 450 ரூவா கடன்', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['முருகன் 450', {kind:'entry',id:1,amount:450}],
 // payments
 ['முருகன் 200 ரூபாய் கொடுத்தார்', {kind:'entry',id:1,amount:200,type:'payment'}],
 ['மாணிக்கம் முந்நூறு ரூபாய் கட்டிட்டாரு', {kind:'entry',id:2,amount:300,type:'payment'}],
 ['பாண்டி 500 ரூபாய் தந்தாரு', {kind:'entry',id:3,amount:500,type:'payment'}],
 ['கமலா ஆயிரம் ரூபாய் குடுத்தாங்க', {kind:'entry',id:4,amount:1000,type:'payment'}],
 ['kumar 100 rupees paid', {kind:'entry',id:6,amount:100,type:'payment'}],
 ['செல்வம் 250 ரூபாய் செலுத்தினார்', {kind:'entry',id:5,amount:250,type:'payment'}],
 ['முருகன் 200 ரூபாய் வந்துச்சு', {kind:'entry',id:1,amount:200,type:'payment'}],
 ['முருகன் கிட்ட இருந்து 300 ரூபாய் வசூல்', {kind:'entry',id:1,amount:300,type:'payment'}],
 ['முருகன் பணம் கொடுத்துட்டாரு 400 ரூபாய்', {kind:'entry',id:1,amount:400,type:'payment'}],
 ['முருகன் 450 ரூபாய் திருப்பி கொடுத்தார்', {kind:'entry',id:1,amount:450,type:'payment'}],
 // queries
 ['முருகன் எவ்வளவு பாக்கி', {kind:'query',intent:'customer_balance',id:1}],
 ['pandi yevalo paki', {kind:'query',intent:'customer_balance',id:3}],
 ['மொத்த பாக்கி எவ்வளவு', {kind:'query',intent:'total_pending'}],
 ['யாருக்கு பாக்கி அதிகம்', {kind:'query',intent:'who_owes_most'}],
 ['இன்று எவ்வளவு கடன் கொடுத்தேன்', {kind:'query',intent:'today'}],
 ['இந்த மாசம் யார் யாருக்கு பாக்கி', {kind:'query',intent:'list_pending'}],
 ['செல்வம் எவ்ளோ தரணும்', {kind:'query',intent:'customer_balance',id:5}],
 ['மாணிக்கம் பாக்கி எம்புட்டு', {kind:'query',intent:'customer_balance',id:2}],
 ['total pending evalo', {kind:'query',intent:'total_pending'}],
 ['முருகன்', {kind:'query',intent:'customer_balance',id:1}],
 ['முருகனுக்கு எவ்வளவு பாக்கி இருக்கு', {kind:'query',intent:'customer_balance',id:1}],
 ['முருகன் எவ்வளவு தர வேண்டும்', {kind:'query',intent:'customer_balance',id:1}],
 ['ரமேஷ் எவ்வளவு பாக்கி', {kind:'query',intent:'customer_unknown'}],
 ['இன்னைக்கு எவ்ளோ வசூல்', {kind:'query',intent:'today'}],
 ['எல்லோருக்கும் எவ்வளவு பாக்கி', {kind:'query',intent:'total_pending'}],
 // new customer / phone
 ['abrar pudiya customer mobile number 9876543210', {kind:'phone',newc:true,phone:'9876543210'}],
 ['அப்ரார் புதிய வாடிக்கையாளர் மொபைல் நம்பர் 9876543210', {kind:'phone',newc:true,phone:'9876543210'}],
 ['சுரேஷ் புதிய கஸ்டமர் 9 8 7 6 5 4 3 2 1 0 முந்நூறு ரூபாய் கடன்', {kind:'phone',newc:true,phone:'9876543210',amount:300}],
 ['கமலா நம்பர் 98765 43211', {kind:'phone',id:4,phone:'9876543211'}],
 ['ரவி 500 ரூபாய் கடன்', {kind:'entry',newc:true,amount:500,type:'credit'}],
 ['புதிய வாடிக்கையாளர் ரவி', {kind:'phone',newc:true}],
 // noisy / mishears
 ['namikkan 300 credit', {kind:'entry',id:2,amount:300,type:'credit'}],
 ['மாணிக்கன் 300 கடன்', {kind:'entry',id:2,amount:300,type:'credit'}],
 ['முருகா 450 ரூபாய் கடன்', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['murukan 450 kadan', {kind:'entry',id:1,amount:450,type:'credit'}],
 ['selvam 500 ruba kadan', {kind:'entry',id:5,amount:500,type:'credit'}],
 ['pandi 300 rupees kadan', {kind:'entry',id:3,amount:300,type:'credit'}],
 ['வணக்கம்', {kind:'unknown'}],
 ['இன்னைக்கு வெயில் ஜாஸ்தி', {kind:'unknown'}],
 ['450 ரூபாய் கடன்', {kind:'entry',amount:450,noname:true}],
];
const test = require('node:test'); const assert = require('node:assert');
test('jury benchmark: 62 realistic utterances', () => {
  const bad = [];
  for (const [u,e] of T) {
    const r = interpret(u, C);
    let ok = r.kind===e.kind;
    if (ok && e.id!==undefined) ok = (r.customer_id===e.id) || (r.customer && r.customer.id===e.id);
    if (ok && e.amount!==undefined) ok = r.amount===e.amount;
    if (ok && e.type) ok = r.type===e.type;
    if (ok && e.intent) ok = r.intent===e.intent;
    if (ok && e.phone) ok = r.phone===e.phone;
    if (ok && e.newc) ok = (r.isNewCustomer===true);
    if (ok && e.noname) ok = !r.name || (r.missing&&r.missing.includes('name'));
    if (!ok) bad.push(u);
  }
  assert.deepEqual(bad, []);
});
