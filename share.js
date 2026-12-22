(() => {
  const button=document.getElementById('share-app');
  if(!button)return;
  const url='https://sanatoddler.github.io/index.html';
  const title='🐶 SaNaToddler · Little Hands';
  const summary='13 playful learning games for ages 2–5. Install once, then play offline.';
  const text=title+'\n'+summary;
  const invitation=text+'\n'+url;
  const whatsapp=new URL('https://wa.me/');
  whatsapp.searchParams.set('text',invitation);
  function nativeShareData(){
    if(typeof navigator.share!=='function')return null;
    const data={title:'SaNaToddler',text,url};
    if(typeof navigator.canShare!=='function')return data;
    try{
      if(navigator.canShare(data))return data;
    }catch{/* Unsupported or blocked native sharing uses the visible link options. */}
    return null;
  }
  button.addEventListener('click',()=>{
    const nativeData=nativeShareData();
    const message=nativeData?'Choose where to invite your group to play SaNa.':'Device sharing is unavailable here. Use WhatsApp or Copy link.';
    window.sanaAppDialog?.('Share SaNaToddler',`<div class="share-invite-preview"><img src="sana-puppy-green-r2-v199-512.png" alt="SaNa puppy"><p><strong>${title}</strong><br>${summary}</p></div><div class="share-options"><a class="share-option whatsapp" href="${whatsapp.href}" target="_blank" rel="noopener noreferrer">WhatsApp</a><button class="share-option" type="button" id="copy-share-invitation">Copy invite</button><button class="share-option" type="button" id="copy-share-link">Copy link</button>${nativeData?'<button class="share-option more" type="button" id="native-share">More apps</button>':''}</div><label class="share-link">App link<input type="text" value="${url}" readonly inputmode="none"></label><p class="share-result" id="share-result" role="status">${message}</p>`,button);
    const result=document.getElementById('share-result');
    async function copyText(value,copyButton,kind){
      let copied=false;
      try{
        if(typeof navigator.clipboard?.writeText!=='function')throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(value);
        copied=true;
      }catch{
        const temporary=document.createElement('textarea');
        temporary.value=value;
        temporary.style.cssText='position:fixed;left:-9999px;top:0';
        document.body.append(temporary);
        temporary.focus({preventScroll:true});
        temporary.select();
        temporary.setSelectionRange(0,value.length);
        try{copied=document.execCommand?.('copy')===true;}catch{/* Use the other visible sharing options. */}
        temporary.remove();
        window.getSelection()?.removeAllRanges();
      }
      result.textContent=copied?kind+' copied. Paste it into your group.':'Copy is unavailable here. Use WhatsApp or More apps.';
      copyButton.focus({preventScroll:true});
    }
    document.getElementById('copy-share-invitation')?.addEventListener('click',event=>copyText(invitation,event.currentTarget,'Invitation'));
    document.getElementById('copy-share-link')?.addEventListener('click',event=>copyText(url,event.currentTarget,'Link'));
    document.getElementById('native-share')?.addEventListener('click',async event=>{
      const more=event.currentTarget;more.disabled=true;
      try{
        await navigator.share(nativeData);
        result.textContent='You can also copy the link for your group.';
      }catch(error){
        result.textContent=error?.name==='AbortError'?'Sharing cancelled or no sharing app is available. Copy the link instead.':error?.name==='NotAllowedError'?'Device sharing is blocked here. Open this link in Chrome or Safari.':'Could not open device sharing. Use Copy link or WhatsApp.';
      }finally{more.disabled=false;}
    });
  });
})();
