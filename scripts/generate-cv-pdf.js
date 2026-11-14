const fs=require('node:fs'),path=require('node:path');
const dir=process.argv[2]||path.join(process.cwd(),'public'),out=path.join(dir,'cv-2k26.pdf');
const photo=fs.readFileSync(path.join(dir,'cv-profile-photo.jpg'));
function jpegSize(b){for(let i=2;i<b.length;){if(b[i]!==255){i++;continue;}const m=b[i+1],n=b.readUInt16BE(i+2);if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(m))return [b.readUInt16BE(i+7),b.readUInt16BE(i+5)];i+=2+n;}throw Error('Invalid JPEG');}
const [iw,ih]=jpegSize(photo),esc=s=>'('+String(s).replace(/([\\()])/g,'\\$1')+')';
const T=(x,y,z,s,b=false,col='0.12 0.17 0.15')=>'BT /'+(b?'F2':'F1')+' '+z+' Tf '+col+' rg 1 0 0 1 '+x+' '+y+' Tm '+esc(s)+' Tj ET';
const L=(x,y,X,Y)=>'0.7 w 0.82 0.88 0.85 RG '+x+' '+y+' m '+X+' '+Y+' l S';
const wrap=(s,n)=>{let a=[],l='';for(const w of s.split(/\s+/)){const z=l?l+' '+w:w;if(z.length>n&&l){a.push(l);l=w;}else l=z;}if(l)a.push(l);return a;};
let cmd=[],annotations={1:[],2:[]};
const P=(s,x,y,n=105,z=8.3,lead=11)=>{for(const r of wrap(s,n)){cmd.push(T(x,y,z,r));y-=lead;}return y;};
const sec=(s,y)=>{cmd.push('q 0.03 0.50 0.40 rg 40 '+(y-3)+' 3 13 re f Q',T(50,y,11,s,true,'0.03 0.43 0.34'),L(50,y-7,555,y-7));return y-23;};
const ent=(title,meta,body,y)=>{cmd.push(T(50,y,8.8,title,true));y-=12;if(meta){cmd.push(T(50,y,7.8,meta,false,'0.03 0.48 0.37'));y-=11;}if(body)y=P(body,50,y,105,8.2,10.5);return y-6;};
const icon=(x,y,mark,label,url,page,size=20)=>{
  cmd.push('q 0.03 0.48 0.38 rg '+x+' '+y+' '+size+' '+size+' re f Q');
  const font=mark.length>1?6.2:8;
  const offset=mark.length>1?3:6;
  cmd.push(T(x+offset,y+6,font,mark,true,'1 1 1'));
  cmd.push(T(x-2,y-9,6.2,label,false,'0.12 0.17 0.15'));
  annotations[page].push({rect:[x-3,y-11,x+size+3,y+size+2],url,label});
};
const reference=(name,role,url,y)=>{
  cmd.push(T(50,y,8.8,name,true));y-=12;
  y=P(role,50,y,105,8.2,10.5);
  const iy=y-15;
  cmd.push('q 0.03 0.48 0.38 rg 50 '+iy+' 14 14 re f Q',T(54,iy+4,6,'P',true,'1 1 1'),T(70,iy+4,7.4,'Call',false,'0.03 0.43 0.34'));
  annotations[2].push({rect:[48,iy-1,100,iy+15],url,label:'Call'});
  return iy-13;
};
const foot=n=>cmd.push(L(40,30,555,30),T(40,18,7.2,'Rafi Ahammed Ullas | 2026',false,'0.36 0.42 0.39'),T(545,18,7.2,String(n),false,'0.36 0.42 0.39'));
cmd.push('q 0.93 0.97 0.95 rg 36 690 523 116 re f Q','q 0.03 0.50 0.40 rg 36 690 4 116 re f Q',T(50,774,22,'Rafi Ahammed Ullas',true,'0.08 0.13 0.11'),T(50,751,8.4,'Rajshahi, Bangladesh'),'q 75 0 0 100 470 698 cm /Im1 Do Q');
icon(50,714,'P','Call','tel:+8801708341448',1);
icon(116,714,'@','Email','mailto:engrrafi866@gmail.com',1);
icon(182,714,'in','LinkedIn','https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/',1);
icon(248,714,'W','Portfolio','https://rafi-portfolio-rafi-ahammed-ullas.vercel.app/',1);
icon(314,714,'f','Facebook','https://www.facebook.com/rafiahammed66',1);
icon(380,714,'YT','YouTube','https://www.youtube.com/@rs-866',1);
let y=672;
y=sec('PROFESSIONAL SUMMARY',y);y=P('Detail-oriented Computer Operator holding a Diploma in Computer Technology and pursuing a B.Sc. in Computer Science and Engineering (CSE). Skilled in bilingual typing (30 WPM in English and Bangla), MS Office (Word, Excel, PowerPoint), Adobe Photoshop, Illustrator, IT support, and AI-assisted workflows. Seeking a Computer Operator role to ensure accurate documentation and efficient daily operations.',50,y,112,8.25,10.6)-5;
y=sec('CORE SKILLS',y);
y=ent('Office & Computer Operations','','Computer Operation, Office Management, MS Word, MS Excel, MS PowerPoint',y);
y=ent('Typing & Language Proficiency','','English Typing (30 WPM), Bangla Typing (30 WPM), Bangla & English',y);
y=ent('Graphic Design & Technical Skills','','Adobe Photoshop, Adobe Illustrator, IT Support, C Language, AI-Assisted Web Development',y);
y=sec('INDUSTRIAL ATTACHMENT & TRAINING',y);
y=ent('Industrial Attachment - AI Project (Google Colab)','2026 | 3 Months | BDSET, Hi-Tech Park, Rajshahi','Worked on industry-oriented AI language workflows in Google Colab.',y);
y=ent('Professional Training - Graphic Design','2024 | 3 Months | RAJIT','Completed hands-on training in digital graphic design and print-ready document layout.',y);
y=ent('Industrial Attachment - Graphic Design','2023 | 3 Months | ARODESK, Hi-Tech Park, Rajshahi','Completed industry attachment in graphic design and visual production.',y);
foot(1);const p1=Buffer.from(cmd.join('\n')+'\n','binary');
cmd=[T(40,790,21,'Rafi Ahammed Ullas',true,'0.08 0.13 0.11'),T(40,772,8.5,'Rajshahi, Bangladesh | Contact links are clickable icons'),L(40,758,555,758)];
y=sec('PROJECTS',730);
y=ent('AI Language in Colab','','Built and tested an AI language project in Google Colab to process and evaluate language-based workflows.',y);
y=ent('Personal Portfolio Website','','Developed and deployed a responsive personal website showcasing skills, academic background, and projects.',y);
y-=8;y=sec('EDUCATION',y);
y=ent('B.Sc. in Computer Science and Engineering (CSE)','2024 - Present | Batch: 28th','North Bengal International University, Rajshahi.',y);
y=ent('Four-Year Diploma in Engineering - Computer Technology','2023 | Session: 2018-19 | CGPA: 3.32 / 4.00','Rajshahi Polytechnic Institute, Rajshahi (Bangladesh Technical Education Board, Dhaka).',y);
y=ent('Secondary School Certificate (S.S.C. Vocational) - Computer & Information Technology','2018 | Session: 2016 | GPA: 4.93 / 5.00','Jotraghab Bilateral High School, Rajshahi (Bangladesh Technical Education Board, Dhaka).',y);
y-=8;y=sec('REFERENCES',y);
y=reference('Abdur Rashid','Chief Instructor, Rajshahi Mohila Polytechnic Institute','tel:+8801552498515',y);
y=reference('Fazlul Huq','Instructor, Rajshahi Polytechnic Institute','tel:+8801913540578',y);foot(2);
const p2=Buffer.from(cmd.join('\n')+'\n','binary');
const stream=b=>Buffer.concat([Buffer.from('<< /Length '+b.length+' >>\nstream\n','binary'),b,Buffer.from('endstream','binary')]);
const img=Buffer.concat([Buffer.from('<< /Type /XObject /Subtype /Image /Width '+iw+' /Height '+ih+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+photo.length+' >>\nstream\n','binary'),photo,Buffer.from('\nendstream','binary')]);
const annotationObjects=[...annotations[1],...annotations[2]].map(a=>'<< /Type /Annot /Subtype /Link /Rect ['+a.rect.join(' ')+'] /Border [0 0 0] /Contents '+esc(a.label)+' /A << /S /URI /URI '+esc(a.url)+' >> >>');
const page1Refs=annotations[1].map((_,i)=>(11+i)+' 0 R').join(' ');
const page2Start=11+annotations[1].length;
const page2Refs=annotations[2].map((_,i)=>(page2Start+i)+' 0 R').join(' ');
const objs=[
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R 6 0 R] /Count 2 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 8 0 R /F2 9 0 R >> /XObject << /Im1 5 0 R >> >> /Contents 4 0 R /Annots ['+page1Refs+'] >>',
  stream(p1),img,
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 8 0 R /F2 9 0 R >> >> /Contents 7 0 R /Annots ['+page2Refs+'] >>',
  stream(p2),
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
  '<< /Title (Rafi Ahammed Ullas - CV 2K26) /Author (Rafi Ahammed Ullas) >>',
  ...annotationObjects
].map(o=>Buffer.isBuffer(o)?o:Buffer.from(o,'binary'));
const chunks=[Buffer.from('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n','binary')],offs=[0];let pos=chunks[0].length;
objs.forEach((o,i)=>{offs.push(pos);const a=Buffer.from((i+1)+' 0 obj\n','binary'),b=Buffer.from('\nendobj\n','binary');chunks.push(a,o,b);pos+=a.length+o.length+b.length;});
let x='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n';for(let i=1;i<offs.length;i++)x+=String(offs[i]).padStart(10,'0')+' 00000 n \n';
chunks.push(Buffer.from(x+'trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R /Info 10 0 R >>\nstartxref\n'+pos+'\n%%EOF\n','binary'));
fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(out,Buffer.concat(chunks));console.log('Generated '+out+' with '+(annotations[1].length+annotations[2].length)+' clickable icon links.');
