// JAMB Mock CBT question bank. Static items: [subject, topic, question, options, correctIndex].
// Generated items (GEN) create fresh numbers every test. Add questions here; bump CACHE in sw.js after edits.
const R=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const fx=x=>+(+x).toFixed(2);
function mk(s,t,q,ans,wr,u,e){
  const A=fx(ans),ds=[];
  for(const w of wr){const v=fx(w);if(v!==A&&!ds.includes(v))ds.push(v)}
  for(let k=1;ds.length<3;k++){const v=fx(A+k*(R(0,1)?1:-1));if(v!==A&&!ds.includes(v))ds.push(v)}
  const o=sh([A,...ds.slice(0,3)]);
  return{s,t,q,o:o.map(x=>x+(u||'')),a:o.indexOf(A),e};
}
const STATIC=[
["eng","Lexis: synonyms","Choose the word closest in meaning to “arbitrary”.",["random","carefully planned","fair","delayed"],0],
["eng","Lexis: antonyms","Choose the word opposite in meaning to “benevolent”.",["kind","malevolent","generous","gentle"],1],
["eng","Lexis: synonyms","Choose the word closest in meaning to “ephemeral”.",["lasting","short-lived","ancient","fragile"],1],
["eng","Lexis: antonyms","Choose the word opposite in meaning to “scarce”.",["rare","plentiful","costly","few"],1],
["eng","Structure: concord","Neither the teacher nor the students ___ present.",["was","were","is","has been"],1],
["eng","Structure: concord","Each of the boys ___ a prize.",["have received","were given","was given","are given"],2],
["eng","Structure: prepositions","She is senior ___ me.",["than","to","from","over"],1],
["eng","Structure: tenses","The committee ___ its report yesterday.",["submit","submitted","has submit","submitting"],1],
["eng","Structure: gerunds","I look forward to ___ you.",["see","seeing","have seen","saw"],1],
["eng","Lexis: idioms","“To bury the hatchet” means to",["start a fight","make peace","hide a weapon","waste time"],1],
["eng","Lexis: word choice","The man was ___ of theft by the court.",["convinced","convicted","conferred","convened"],1],
["eng","Lexis: spelling","Choose the correctly spelt word.",["accomodation","accommodation","acommodation","accomodasion"],1],
["eng","Oral forms: vowels","Choose the word with the same vowel sound as “seat”.",["sit","meat","set","sat"],1],
["eng","Oral forms: stress","Choose the word stressed on the first syllable.",["begin","table","reply","arrive"],1],
["bio","Cell biology","The organelle known as the powerhouse of the cell is the",["ribosome","mitochondrion","Golgi body","lysosome"],1],
["bio","Nutrition","The gas absorbed by plants during photosynthesis is",["oxygen","nitrogen","carbon dioxide","hydrogen"],2],
["bio","Circulation","Blood vessels that carry blood away from the heart are",["veins","arteries","capillaries","venules"],1],
["bio","Heredity","The basic unit of heredity is the",["gene","cell","tissue","enzyme"],0],
["bio","Nutrition","An organism that feeds on dead organic matter is a",["parasite","saprophyte","producer","predator"],1],
["bio","Respiration","Gaseous exchange in the mammalian lung occurs in the",["bronchi","trachea","alveoli","diaphragm"],2],
["bio","Excretion","The functional unit of the mammalian kidney is the",["neuron","nephron","alveolus","villus"],1],
["bio","Ecology","A relationship in which both organisms benefit is called",["parasitism","mutualism","commensalism","predation"],1],
["bio","Digestion","The enzyme in saliva that digests starch is",["pepsin","lipase","amylase","trypsin"],2],
["bio","Hormones","The hormone that lowers blood sugar is",["insulin","adrenaline","thyroxine","glucagon"],0],
["chm","Atomic structure","The atomic number of an element is the number of its",["neutrons","protons","nucleons","isotopes"],1],
["chm","Periodic table","Which of these is a noble gas?",["chlorine","argon","nitrogen","fluorine"],1],
["chm","Organic compounds","The general formula of the alkanes is",["CnH2n","CnH2n+2","CnH2n−2","CnHn"],1],
["chm","Chemical bonding","The bond in sodium chloride is",["covalent","ionic","metallic","dative"],1],
["chm","Acids and bases","The gas evolved when zinc reacts with dilute hydrochloric acid is",["oxygen","hydrogen","chlorine","carbon dioxide"],1],
["chm","Acids and bases","The pH of a neutral solution at 25 °C is",["0","7","10","14"],1],
["chm","Separation","Crude oil is separated into its components by",["filtration","fractional distillation","crystallisation","sublimation"],1],
["chm","Redox","The oxidation number of manganese in KMnO₄ is",["+2","+4","+6","+7"],3],
["phy","Mechanics","The SI unit of force is the",["joule","newton","watt","pascal"],1],
["phy","Waves","Which of these waves is longitudinal?",["light","sound","radio","X-ray"],1],
["phy","Optics","Short-sightedness is corrected with a",["convex lens","concave lens","plane mirror","prism"],1],
["phy","Mechanics","“Every action has an equal and opposite reaction” is Newton’s",["first law","second law","third law","law of gravitation"],2],
["phy","Pressure","The SI unit of pressure is the",["newton","pascal","joule","hertz"],1],
["phy","Waves","The approximate speed of light in vacuum is",["3 × 10⁶ m/s","3 × 10⁸ m/s","3 × 10¹⁰ m/s","340 m/s"],1]
];
const GEN={
mat:[
()=>{const a=R(2,9),x=R(2,12),b=R(1,20);return mk('mat','Algebra',`If ${a}x + ${b} = ${a*x+b}, find x.`,x,[x+1,x-1,x+2],'',`x = (${a*x+b} − ${b}) ÷ ${a}`)},
()=>{const p=[10,15,20,25,30,40][R(0,5)],b=R(2,20)*20,r=p*b/100;return mk('mat','Number and numeration',`Find ${p}% of ${b}.`,r,[r*2,r/2,r+10],'',`${p}/100 × ${b}`)},
()=>{const p=R(1,6),q=R(1,6),S=p+q,P=p*q;return mk('mat','Algebra',`If α and β are the roots of x² − ${S}x + ${P} = 0, find α² + β².`,S*S-2*P,[S*S,S*S-P,2*P],'','α² + β² = (α+β)² − 2αβ')},
()=>{const a=R(1,10),d=R(2,6),n=R(8,20);return mk('mat','Sequences',`Find the ${n}th term of the AP ${a}, ${a+d}, ${a+2*d}, …`,a+(n-1)*d,[a+n*d,a+(n-2)*d,n*d],'','Tn = a + (n − 1)d')},
()=>{const k=R(3,9);return mk('mat','Logarithms',`Evaluate log₂ ${2**k}.`,k,[k+1,k-1,2*k],'',`2^${k} = ${2**k}`)},
()=>{const a=R(2,6),n=R(2,4),x=R(1,3);return mk('mat','Differentiation',`If y = ${a}x^${n}, find dy/dx at x = ${x}.`,a*n*x**(n-1),[a*x**n,a*n*x**n,a*n*x],'','dy/dx = a·n·x^(n−1)')},
()=>{const P=R(2,20)*1000,r=R(2,10),t=R(2,5);return mk('mat','Commercial arithmetic',`Find the simple interest on ₦${P} at ${r}% per annum for ${t} years.`,P*r*t/100,[P*r/100,P*(r+t),P*r*t/10],'','I = PRT ÷ 100')},
()=>{const m=R(15,30),o=[R(-4,4),R(-4,4),R(-4,4),R(-4,4)];o.push(-o.reduce((a,b)=>a+b));return mk('mat','Statistics',`Find the mean of ${o.map(x=>m+x).join(', ')}.`,m,[m+1,m-1,m+2],'','Mean = sum ÷ number of items')},
()=>{const k=R(2,6),x1=R(2,5),x2=R(6,10);return mk('mat','Variation',`y varies directly as x. If y = ${k*x1} when x = ${x1}, find y when x = ${x2}.`,k*x2,[k*x2+k,k*x1+x2-x1,x2],'','y = kx')},
()=>{const r=7*R(1,4);return mk('mat','Mensuration',`Find the area of a circle of radius ${r} cm. (Take π = 22/7)`,22*r*r/7,[44*r/7,22*r*r/14,22*r*r/7+r],' cm²','A = πr²')}
],
phy:[
()=>{const u=R(0,10),a=R(2,6),t=R(2,8);return mk('phy','Motion',`A body with initial velocity ${u} m/s accelerates at ${a} m/s² for ${t} s. Find its final velocity.`,u+a*t,[u+a,a*t,u*t+a*t],' m/s','v = u + at')},
()=>{const m=R(2,20),a=R(2,10);return mk('phy','Newton’s laws',`Find the force needed to give a ${m} kg mass an acceleration of ${a} m/s².`,m*a,[m+a,m/a,m*a*2],' N','F = ma')},
()=>{const d=R(2,9),V=R(2,10);return mk('phy','Density',`A body of mass ${d*V} g has a volume of ${V} cm³. Find its density.`,d,[d+1,d*V,d-1],' g/cm³','ρ = m ÷ V')},
()=>{const I=R(1,5),r=R(2,12);return mk('phy','Current electricity',`A current of ${I} A flows through a ${r} Ω resistor. Find the potential difference.`,I*r,[r/I,I+r,I*r*2],' V','V = IR')},
()=>{const f=R(2,10)*10,l=R(2,9);return mk('phy','Waves',`A wave of frequency ${f} Hz has a wavelength of ${l} m. Find its speed.`,f*l,[f+l,f/l,f*l*2],' m/s','v = fλ')},
()=>{const m=2*R(1,5),v=R(2,10);return mk('phy','Work, energy and power',`Find the kinetic energy of a ${m} kg body moving at ${v} m/s.`,m*v*v/2,[m*v,m*v*v,m*v*v/4],' J','KE = ½mv²')},
()=>{const F=R(5,50),d=R(2,10);return mk('phy','Work, energy and power',`Find the work done by a force of ${F} N moving a body ${d} m in its direction.`,F*d,[F+d,F/d,F*d*2],' J','W = F × d')}
],
chm:[
()=>{const M=[['NaOH',40],['H₂O',18],['CaCO₃',100],['CO₂',44],['H₂SO₄',98]][R(0,4)],n=R(1,5);return mk('chm','Mole concept',`How many moles are in ${n*M[1]} g of ${M[0]}? (Molar mass = ${M[1]} g/mol)`,n,[n+1,n*2,n+2],' mol','n = mass ÷ molar mass')},
()=>{const c=R(1,5),V=R(1,4);return mk('chm','Solutions',`${c*V} mol of a solute is dissolved to make ${V} dm³ of solution. Find the concentration.`,c,[c+1,c*V*V,c*2],' mol/dm³','C = n ÷ V')},
()=>{const k=R(1,6);return mk('chm','Acids and bases',`Find the pH of a solution with [H⁺] = 1 × 10⁻${k} mol/dm³.`,k,[14-k,k+1,k-1],'','pH = −log[H⁺]')}
]};
