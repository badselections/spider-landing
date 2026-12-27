/* one calendar event as an .ics text: {t:title, d:note, s:'20261228T2000', r:daily, c:count} */
function makeICS(ev){const p=n=>String(n).padStart(2,'0'),T=t=>String(t).replace(/([\\,;])/g,'\\$1').replace(/\s+/g,' '),m=/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)$/.exec(ev.s),e=new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5]+5),t=T(ev.t);
 const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dawai//AR','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT',`UID:dawai-${Date.now()}@dawai`,'DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+ev.s+'00',
  `DTEND:${e.getFullYear()}${p(e.getMonth()+1)}${p(e.getDate())}T${p(e.getHours())}${p(e.getMinutes())}00`,...(ev.r?['RRULE:FREQ=DAILY'+(ev.c?';COUNT='+ev.c:'')]:[]),'SUMMARY:'+t,'DESCRIPTION:'+T(ev.d),'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+t,'TRIGGER:PT0S','END:VALARM','END:VEVENT','END:VCALENDAR'];
 // calendar lines are at most 75 bytes; longer ones continue after a space
 const enc=new TextEncoder,fold=l=>{let out='',n=0;for(const c of l){const b=enc.encode(c).length;if(n+b>73){out+='\r\n ';n=1}out+=c;n+=b}return out};
 return L.map(fold).join('\r\n')+'\r\n'}
