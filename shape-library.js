/* Shared silhouettes and age collections for Drag Shapes, Bubbles and Blocks. */
((root,factory)=>{const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SaNaShapes=api;})(typeof window==='object'?window:globalThis,()=>{
  'use strict';
  const shapes=[
    {id:'circle',color:'#fa6b6b'},
    {id:'square',color:'#72bdf1'},
    {id:'triangle',color:'#ffca52'},
    {id:'rectangle',color:'#a5d67b'},
    {id:'heart',color:'#f28fbc'},
    {id:'oval',color:'#bd86f3'},
    {id:'diamond',color:'#f4a35d'},
    {id:'star',color:'#ffd05d'},
    {id:'pentagon',color:'#f9ad61'},
    {id:'hexagon',color:'#b89bea'},
    {id:'octagon',color:'#69cbd1'},
    {id:'trapezoid',color:'#f07d85'},
    {id:'parallelogram',color:'#a0ce77'},
    {id:'crescent',color:'#71b7f4'},
    {id:'cross',color:'#ffd04d'},
    {id:'semicircle',color:'#d18cf3'},
    {id:'cone',color:'#f48cad'},
    {id:'cylinder',color:'#ac7be7'},
    {id:'cube',color:'#72b9f0'},
    {id:'arrow',color:'#8dd083'}
  ];
  // Native pixel bounds for each AI-generated cutout, preserving its full silhouette.
  const picnicArtBounds=[
    [27,43,245,254], [327,58,221,223], [583,53,242,224], [849,104,252,140], [1128,57,255,236],
    [17,371,268,170], [308,325,245,251], [575,323,253,247], [857,333,237,230], [1130,341,250,224],
    [30,602,234,238], [291,634,268,183], [568,633,271,185], [867,600,210,241], [1129,601,244,240],
    [14,906,265,160], [311,863,231,233], [588,863,217,233], [854,864,236,232], [1115,871,274,218],
    [14,74,286,186], [347,35,186,262], [606,26,188,272], [839,37,255,258], [1112,54,265,220],
    [29,333,261,224], [310,315,249,252], [602,318,203,246], [844,317,241,253], [1099,360,291,172],
    [13,657,295,109], [315,580,238,254], [568,576,264,259], [832,611,265,185], [1110,583,268,251],
    [17,848,276,262], [347,850,163,257], [538,847,293,254], [833,917,268,142], [1104,862,280,223]
  ];
  // Shape Picnic has its own collection; the original twenty remain shared with Bubbles and Blocks.
  const picnicShapes=[...shapes,
    {id:'cloud',color:'#72bdf1'},{id:'lightning',color:'#ffd04d'},
    {id:'teardrop',color:'#69cbd1'},{id:'ring',color:'#f4a35d'},
    {id:'arch',color:'#8dd083'},{id:'pyramid',color:'#ffca52'},
    {id:'spiral',color:'#ac7be7'},{id:'hourglass',color:'#f4a35d'},
    {id:'shield',color:'#72b9f0'},{id:'bow',color:'#f28fbc'},
    {id:'wave',color:'#89cdb2'},{id:'bell',color:'#ffd05d'},
    {id:'gear',color:'#b89bea'},{id:'chevron',color:'#69cbd1'},
    {id:'clover',color:'#a5d67b'},{id:'flower',color:'#fa6b6b'},
    {id:'keyhole',color:'#71b7f4'},{id:'puzzle piece',color:'#69cbd1'},
    {id:'capsule',color:'#f28fbc'},{id:'crown',color:'#ffca52'}
  ].map((shape,index)=>({...shape,artIndex:index,artBounds:picnicArtBounds[index]}));
  const ageLimits=Object.fromEntries([2,3,4,5].map((age,i)=>[age,picnicShapes.length*(i+1)/4]));
  function primitive(id,fill,stroke='#34534a'){
    const common=`fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"`;
    const polygon=(n,r=58,rotation=-90)=>`<polygon points="${Array.from({length:n},(_,i)=>{const a=(rotation+i*360/n)*Math.PI/180;return `${Math.cos(a)*r},${Math.sin(a)*r}`;}).join(' ')}" ${common}/>`;
    const path=d=>`<path d="${d}" ${common}/>`;
    switch(id){
      case 'circle':return `<circle r="55" ${common}/>`;
      case 'oval':return `<ellipse rx="60" ry="43" ${common}/>`;
      case 'square':return `<rect x="-53" y="-53" width="106" height="106" rx="13" ${common}/>`;
      case 'rectangle':return `<rect x="-61" y="-43" width="122" height="86" rx="9" ${common}/>`;
      case 'triangle':return polygon(3);
      case 'diamond':return polygon(4);
      case 'pentagon':return polygon(5);
      case 'hexagon':return polygon(6);
      case 'octagon':return polygon(8);
      case 'trapezoid':return path('M-35-48H35L63 49H-63Z');
      case 'parallelogram':return path('M-32-48H61L32 48H-61Z');
      case 'heart':return path('M0 54C-15 37-62 9-58-25C-55-62-13-65 0-34C18-66 58-60 59-26C62 11 17 39 0 54Z');
      case 'crescent':return path('M27-59A61 61 0 1 0 27 59A48 48 0 0 1 27-59Z');
      case 'cross':return path('M-19-59H19V-19H59V19H19V59H-19V19H-59V-19H-19Z');
      case 'semicircle':return path('M-59 45A59 59 0 0 1 59 45Z');
      case 'cone':return path('M0-60L56 49Q0 70-56 49Z');
      case 'cylinder':return `<rect x="-48" y="-45" width="96" height="93" ${common}/><ellipse cy="-45" rx="48" ry="16" ${common}/><path d="M-48 48A48 16 0 0 0 48 48" fill="none" stroke="${stroke}" stroke-width="4"/>`;
      case 'cube':return `<path d="M0-60L54-33V33L0 61L-54 33V-33Z" ${common}/><path d="M-54-33L0-4L54-33M0-4V61" fill="none" stroke="${stroke}" stroke-width="4"/>`;
      case 'arrow':return path('M-60-22H8V-55L62 0L8 55V22H-60Z');
      case 'star':return `<polygon points="${Array.from({length:10},(_,i)=>{const a=(i*36-90)*Math.PI/180,r=i%2?27:59;return `${Math.cos(a)*r},${Math.sin(a)*r}`;}).join(' ')}" ${common}/>`;
      default:return polygon(6);
    }
  }
  return {shapes,picnicShapes,ageLimits,primitive};
});
