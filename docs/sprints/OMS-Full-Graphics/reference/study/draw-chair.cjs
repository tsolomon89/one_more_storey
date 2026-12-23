const fs=require('fs')
const stops=a=>a.split(' ').map((c,i,b)=>'<stop offset="'+(i/(b.length-1))+'" stop-color="#'+c+'"/>').join('')
const rad=(id,c,x=.42,y=.18,r=.84)=>'<radialGradient id="sc-'+id+'" cx="'+x+'" cy="'+y+'" r="'+r+'">'+stops(c)+'</radialGradient>'
const lin=(id,c,xx=0,yy=1)=>'<linearGradient id="sc-'+id+'" x2="'+xx+'" y2="'+yy+'">'+stops(c)+'</linearGradient>'
let seed=779;const random=()=>((seed=seed*16807%2147483647)/2147483647)
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const n=x=>Math.round(x*10)/10
const stipple=(color,alpha)=>'<path stroke="'+color+'" stroke-width=".64" opacity="'+alpha+'" stroke-linecap="round" d="'+times(260,i=>'M'+n(random()*28)+' '+n(random()*28)+'l'+n(random()*1.4-.9)+' '+n(random()*1.5+.1))+'"/>'
const head=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="600" height="600" role="img" aria-label="Strawberry wing chair in red velvet with a cream embroidered cushion">
<title>One More Storey • Strawberry Sunday • SVG material study</title>
<defs>
${rad('panel','ff9b6d ef5844 d53c30 a21e1e 67161b',.58,.08,.87)}
${rad('side','ff946f e64735 c42d25 8d1a18 581514',.35,.19,.83)}
${rad('arm','ffb489 f65b44 d12f26 9f1b1c 611618',.5,.16,.88)}
${rad('front','ee6651 d4352f a02120 6a1714',.61,.34,.74)}
${rad('base','e04a3a bf2b26 992421 711816',.58,.72,.64)}
${lin('pad','ac201e ef4837 ff8b65 c63627 a51d1a 771a1a')}
${lin('gold','6b3117 b7611a ffe89a d68b2f 934616 59290e',1,0)}
${lin('piping','fff2c9 ffb275 e96646 8e251e')}
${rad('ivory','fffce4 fff3cc fce1a5 e9a768 a65a32',.66,.25,.88)}
${rad('fruit','ff9a49 ec4224 af1e0f 6c190b',.63,.22,.83)}
${lin('leaf','c6b754 718122 374218',.3,1)}
<pattern id="sc-weave" width="28" height="28" patternUnits="userSpaceOnUse">
${stipple('#ffdda7',.31)}${stipple('#4c1216',.21)}
<path d="M-2 7C2 3 8 12 4 13S3 8 6 10Q14 14 9 19M13 1Q18 1 17 7C16 10 11 8 14 6Q20 4 21 10M14 22C15 16 21 17 20 21S16 22 17 19M24 23Q21 18 24 13M2 25Q4 19 8 25" stroke="#ffd491" stroke-width=".85" opacity=".215" fill="none"/>
</pattern>
<filter id="sc-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
<g id="sc-foot" stroke="#692f1c" stroke-width="1.3">
<path d="M-10 -30 Q-17 -23 -10 -15L-7 -13 Q-11 -1 -5 0H5 Q10 -1 8 -13L11 -16 Q16 -27 10 -30Z" fill="url(#sc-gold)"/>
<rect x="-10" y="-17" width="20" height="5" rx="2.5" fill="url(#sc-gold)"/><ellipse cx="0" cy="-27" rx="12" ry="4" fill="#642112" opacity=".65" stroke="none"/>
</g>
<g id="sc-berry">
<path d="M0 -10 C-17 -16 -14 4 -3 13 Q0 16 4 12 C14 3 16 -15 0 -10Z" fill="url(#sc-fruit)" stroke="#802613" stroke-width="1"/>
${times(3,i=>times(3-i,j=>'<path d="M'+(i*2.8+j*6-6)+' '+(i*6-5)+'l-.35 1.5" stroke="#ffdb69" stroke-width="1.35" stroke-linecap="round"/>'))}
<path d="M-12 -9Q-10 -15 -2 -12L0 -16L3 -12Q11 -14 11 -8L4 -10L6 -6L0 -10L-6 -7L-5 -11Z" fill="#677222" stroke="#485310" stroke-width=".8"/>
</g>
<g id="sc-leaf-shape"><path d="M0 0Q-15 1 -19 -15Q-3 -14 0 0Z" fill="url(#sc-leaf)" stroke="#534118" stroke-width=".85"/><path d="M0 0L-15 -12M-6 -5L-7 -10M-10 -8L-14 -7" fill="none" stroke="#533d12" stroke-width=".7"/></g>
</defs>`
function panel(d,fill,light='',opacity=.67){return `<path d="${d}" fill="url(#sc-${fill})" stroke="#781d17" stroke-width="1.4"/><path d="${d}" fill="url(#sc-weave)" opacity="${opacity}"/>`+(light?`<path d="${light}" stroke="url(#sc-piping)" stroke-width="2.1" fill="none"/>`:'')}
const body=`
<g stroke-linecap="round" stroke-linejoin="round">
<g id="sc-turned-feet"><use href="#sc-foot" transform="translate(60 256) scale(.86)"/><use href="#sc-foot" transform="translate(90 271)"/><use href="#sc-foot" transform="translate(225 262) scale(.98)"/></g>
<g id="sc-fluted-back">
${panel("M60 180Q43 164 37 119C29 82 61 61 82 65Q90 19 131 19Q158 18 168 46Q203 31 219 84Q254 104 233 170L217 218L74 222Z",'panel')}
${panel("M93 77C85 45 99 20 131 20C167 17 170 60 167 94L156 158H103Z",'panel','M92 56C91 19 147 4 161 44')}
${panel("M70 149C31 104 39 58 69 43C99 28 122 72 129 122L126 158Z",'side','M49 79C48 45 84 25 104 57Q117 73 124 105')}
${panel("M158 135C148 92 153 49 181 42Q212 36 222 87L201 155Z",'panel','M157 89Q156 46 184 44Q203 43 215 74')}
${panel("M193 154C190 115 203 79 226 80C258 82 251 136 227 162Z",'side','M199 120C213 61 258 77 243 123')}
${panel("M55 171C21 153 9 108 37 86C61 67 90 100 94 151L100 177Z",'arm','M23 122C20 84 63 60 83 116')}
</g>
<g id="sc-skirt">
${panel("M53 165Q114 190 241 160L237 230Q234 244 214 245L106 253Q88 255 74 248L51 233Z",'base','M81 243Q96 252 113 250L216 242Q228 242 231 236')}
<path d="M98 225Q152 231 228 215L230 228L104 239Z" fill="#4a1015" opacity=".7" filter="url(#sc-soft)"/>
</g>
<g id="sc-far-arm">
${panel("M185 172C192 141 221 112 253 126C284 139 276 179 250 184Q247 217 234 240L221 242Q227 210 213 185Z",'arm','M195 151C225 107 282 122 270 164')}
${panel("M225 231Q232 207 221 176C218 147 244 130 260 142Q277 155 261 174Q251 185 245 179L242 212Q237 236 225 231Z",'front','M225 184Q213 156 237 144Q256 134 264 152')}
<path d="M236 225Q246 196 241 179C230 142 266 144 257 164" fill="none" stroke="#76201a" stroke-width="1.8"/>
</g>
<g id="sc-seat">
${panel("M87 180Q120 159 183 157C210 157 228 171 231 190Q238 219 221 223L117 231Q95 230 91 216Z",'pad','M103 190Q124 194 208 183Q223 182 229 191')}
<path d="M104 197Q140 198 206 188Q221 186 227 193M116 227Q159 229 218 219" fill="none" stroke="#ffb080" opacity=".52" stroke-width="1.4"/>
</g>
<g id="sc-pillow" transform="rotate(-10 139 140)">
<path d="M92 105Q128 96 170 108L196 185Q151 199 104 191Z" fill="#531211" opacity=".62" filter="url(#sc-soft)"/>
<path d="M84 107Q73 95 93 97${times(7,()=> 'q6 -8 12 0')}q13 -2 9 11${times(6,()=> 'q9 6 2 12')}q4 11 -9 7${times(7,()=> 'q-6 9 -12 0')}q-12 5 -10 -7${times(6,()=> 'q-9 -6 -2 -12')}Z" fill="url(#sc-ivory)" stroke="#c37438" stroke-width="1.25"/>
<path d="M87 104Q133 100 177 104L191 180Q148 185 106 181Z" fill="url(#sc-ivory)" stroke="#eaaa59" stroke-width="1.6"/>
<path d="M94 110Q131 106 172 109L184 175Q143 178 110 175Z" fill="none" stroke="#cb8045" stroke-width="1.2" stroke-dasharray="1 3"/>
<path d="M87 104Q133 100 177 104L191 180Q148 185 106 181Z" fill="url(#sc-weave)" opacity=".28"/>
<path d="M122 147Q128 127 138 126L155 141M139 126L140 121" fill="none" stroke="#566022" stroke-width="1.5"/>
<use href="#sc-leaf-shape" transform="translate(139 127) rotate(-23)"/><use href="#sc-leaf-shape" transform="translate(138 127) rotate(106) scale(.94)"/><use href="#sc-leaf-shape" transform="translate(139 125) rotate(36) scale(.8)"/>
<use href="#sc-berry" transform="translate(125 152) rotate(-13) scale(1.08)"/><use href="#sc-berry" transform="translate(155 147) rotate(17)"/>
</g>
<g id="sc-near-arm">
${panel("M43 167Q28 194 46 230Q69 249 96 249Q105 216 94 170Z",'side','M48 218Q61 235 87 239')}
${panel("M29 157C28 131 68 112 94 134Q119 149 109 181Q99 200 63 189Q33 187 29 157Z",'arm','M35 142Q62 111 95 140Q108 151 109 169')}
${panel("M71 190C54 178 58 150 76 144Q103 134 112 167L116 219Q119 246 104 249L89 248L85 192Q77 193 71 190Z",'front','M64 181C51 153 86 126 103 154Q113 165 112 201')}
<path d="M82 185Q68 183 71 166C75 149 98 149 101 176L106 229Q108 241 101 247" stroke="#721a1b" stroke-width="2.2" fill="none"/>
<path d="M74 164Q82 146 96 163Q100 168 101 194" stroke="#ff9f75" stroke-width="1.5" fill="none" opacity=".74"/>
</g></g></svg>`
if (!process.argv[2]) throw Error('Supply a fresh output path'); fs.writeFileSync(process.argv[2],head+body,{flag:'wx'})
