(() => {
  const button=document.getElementById('install');
  const status=document.getElementById('offline-status');
  const updateButton=document.getElementById('update-app');
  const updateLabel=updateButton?.querySelector('[data-update-label]');
  const normalUpdateLabel=updateLabel?.textContent;
  const app=document.getElementById('app');
  const release=document.querySelector('meta[name="sana-release"]')?.content;
  const versionNumber=value=>Number(value?.match(/-v(\d+)(?:-|$)/)?.[1]||0);
  const reloadGuardKey='sana-update-reload-target';
  try{if(sessionStorage.getItem(reloadGuardKey)===release)sessionStorage.removeItem(reloadGuardKey);}catch{/* Optional loop guard. */}
  const standalone = window.matchMedia('(display-mode: standalone)');
  const manifestUrl = document.querySelector('link[rel="manifest"]')?.href;
  const appId = manifestUrl && new URL('./', manifestUrl).href;
  let nativePrompt = null;
  let installed = false;

  function renderInstall() {
    if (!button) return;
    const inAppWindow = standalone.matches || navigator.standalone === true;
    const text = installed ? 'Installed' : nativePrompt || !inAppWindow ? 'Install app' : 'Install options';
    const label = button.querySelector('[data-install-label]');
    if (label) label.textContent = text;
    button.setAttribute('aria-label', text);
  }

  async function confirmInstalledApp() {
    if (!button || !appId || typeof navigator.getInstalledRelatedApps !== 'function') return;
    try {
      const related = await navigator.getInstalledRelatedApps();
      if (!nativePrompt && related.some(item => item.platform === 'webapp'
          && (item.id === appId || item.url === manifestUrl))) {
        installed = true;
        renderInstall();
      }
    } catch {
      // Keep the browser's install options available if the check is unavailable.
    }
  }

  const guide = () => window.sanaInstallDialog?.(installed ? 'SaNaToddler is installed' : 'Install SaNaToddler', installed
    ? '<p>Open <strong>SaNaToddler</strong> from your home screen or app list.</p><p>You can also keep playing here.</p>'
    : '<p><strong>Android:</strong> Open Chrome from your app list. Paste the SaNa link into the address bar. Open the Chrome menu and choose <strong>Add to Home screen</strong> or <strong>Install app</strong>. Check that the install screen says <strong>SaNaToddler</strong>.</p><p><strong>iPhone or iPad:</strong> Open the page in Safari. Tap Share, then <strong>Add to Home Screen</strong>.</p><p><strong>Laptop:</strong> Open the page in Chrome or Edge and use the install icon beside the address bar.</p>');
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installed = false;
    nativePrompt = event;
    renderInstall();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    nativePrompt = null;
    renderInstall();
  });
  standalone.addEventListener('change', renderInstall);
  button?.addEventListener('click', async () => {
    if (installed || !nativePrompt) {
      guide();
      return;
    }
    const prompt = nativePrompt;
    nativePrompt = null;
    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch {
      guide();
    }
    renderInstall();
  });
  renderInstall();
  void confirmInstalledApp();
  function setOfflineStatus(text){if(status)status.textContent=text;}
  const UPDATE_CHECK_TIMEOUT_MS=30000,INSTALL_TIMEOUT_MS=300000;
  function withTimeout(promise,ms=UPDATE_CHECK_TIMEOUT_MS,message='The connection took too long. Please try Update again.'){
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>reject(new Error(message)),ms);
      Promise.resolve(promise).then(value=>{clearTimeout(timer);resolve(value);},error=>{clearTimeout(timer);reject(error);});
    });
  }
  async function checkedRegistration(){
    return withTimeout((async()=>{
      const scope=new URL('./',location.href).href;
      const existing=await navigator.serviceWorker.getRegistration(scope);
      const registration=existing?.scope===scope ? existing : await navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'});
      monitorRegistration(registration);
      if(registration.installing||registration.waiting)return registration;
      await new Promise((resolve,reject)=>{
        const found=()=>{registration.removeEventListener('updatefound',found);resolve();};
        registration.addEventListener('updatefound',found,{once:true});
        registration.update().then(()=>{registration.removeEventListener('updatefound',found);resolve();},error=>{registration.removeEventListener('updatefound',found);reject(error);});
      });
      return registration;
    })());
  }
  /** Ask the active worker whether every launch asset is cached before promising offline play. */
  function workerStatus(worker){
    return new Promise(resolve=>{
      const channel=new MessageChannel();
      const finish=value=>{clearTimeout(timer);channel.port1.close();resolve(value);};
      const timer=setTimeout(()=>finish(null),15000);
      channel.port1.onmessage=event=>finish(event.data);
      try{worker.postMessage({type:'OFFLINE_STATUS'},[channel.port2]);}catch{finish(null);}
    });
  }
  /** Wait for complete caching and activation; never reload into a half-downloaded release. */
  function activated(worker){
    return new Promise((resolve,reject)=>{
      const finish=error=>{clearTimeout(timer);worker.removeEventListener('statechange',check);error?reject(error):resolve();};
      const check=()=>{if(worker.state==='activated')finish();else if(worker.state==='redundant')finish(new Error('Update did not install'));};
      const timer=setTimeout(()=>finish(new Error('The download is still running. Keep the app open and try Update again.')),INSTALL_TIMEOUT_MS);
      worker.addEventListener('statechange',check);check();
    });
  }
  const canShowUpdate=()=>!app||!app.classList.contains('immersive');
  let pendingUpdate=null,applyingUpdate=false;
  let updateProgress=null,manualInstalling=false;
  const showUpdateProgress=()=>{
    const automaticallyUpdating=updateProgress&&(!app||app.dataset.view==='home');
    if(updateLabel&&(manualInstalling||automaticallyUpdating))updateLabel.textContent=updateProgress ? 'Updating '+updateProgress.percent+'%' : 'Updating…';
  };
  navigator.serviceWorker?.addEventListener('message',event=>{
    const progress=event.data;
    if(progress?.type!=='SANA_UPDATE_PROGRESS'||versionNumber(progress.version)<=versionNumber(release)||!Number.isInteger(progress.percent)||progress.percent<0||progress.percent>100)return;
    if(updateProgress?.version!==progress.version||progress.percent>=updateProgress.percent)updateProgress=progress;
    showUpdateProgress();
  });
  function applyUpdate(version,manual=false){
    if(applyingUpdate)return false;
    const pageVersion=versionNumber(release),workerVersion=versionNumber(version);
    if(!version||(pageVersion&&workerVersion&&workerVersion<pageVersion)){setOfflineStatus('Offline update is still preparing');return false;}
    try{
      if(!manual&&version!==release&&sessionStorage.getItem(reloadGuardKey)===version){setOfflineStatus('Update is still preparing. Keep using this page and try again soon.');return false;}
      if(version!==release)sessionStorage.setItem(reloadGuardKey,version);
      sessionStorage.setItem('sana-update-complete',version);
    }catch{/* Version ordering still prevents stale-worker reload loops. */}
    applyingUpdate=true;
    location.reload();return true;
  }
  if(app)new MutationObserver(()=>{if(pendingUpdate&&app.dataset.view==='home'&&canShowUpdate()){const version=pendingUpdate;pendingUpdate=null;applyUpdate(version);}}).observe(app,{attributes:true,attributeFilter:['data-view','class']});
  const watchedWorkers=new WeakSet(),watchedRegistrations=new WeakSet();
  let automaticCheckRunning=false;
  function applyDetectedVersion(version){
    if(!version||version===release)return;
    const pageVersion=versionNumber(release),workerVersion=versionNumber(version);
    // Never replace a newer online page with an older cached worker. Keep the page usable while the new worker installs.
    if(!pageVersion||!workerVersion||workerVersion<=pageVersion){setOfflineStatus('Offline update is still preparing');return;}
    if(!app||(app.dataset.view==='home'&&canShowUpdate())){applyUpdate(version);return;}
    // Let a child finish the current game, then refresh as soon as the app returns home.
    pendingUpdate=version;
  }
  async function inspectActiveVersion(registration){
    const worker=registration.active||navigator.serviceWorker.controller;
    if(!worker||!release)return;
    const ready=await workerStatus(worker);
    if(ready?.ready&&ready.version===release)setOfflineStatus('Ready for offline play');
    if(ready?.ready&&ready.version)applyDetectedVersion(ready.version);
  }
  function watchWorker(worker,registration){
    if(!worker||watchedWorkers.has(worker))return;
    watchedWorkers.add(worker);
    const check=()=>{
      if(worker.state==='activated')void inspectActiveVersion(registration);
      if(worker.state==='redundant'&&!registration.installing&&!registration.waiting&&!manualInstalling){
        updateProgress=null;
        if(updateLabel&&!updateButton.disabled)updateLabel.textContent=normalUpdateLabel;
      }
    };
    worker.addEventListener('statechange',check);
    check();
  }
  function monitorRegistration(registration){
    if(!watchedRegistrations.has(registration)){
      watchedRegistrations.add(registration);
      registration.addEventListener('updatefound',()=>watchWorker(registration.installing,registration));
    }
    watchWorker(registration.installing,registration);
    watchWorker(registration.waiting,registration);
  }
  async function checkForAutomaticUpdate(){
    if(automaticCheckRunning||document.hidden||!navigator.onLine||!('serviceWorker'in navigator)||!window.isSecureContext)return;
    automaticCheckRunning=true;
    try{
      const registration=await checkedRegistration();
      watchWorker(registration.installing||registration.waiting,registration);
      await inspectActiveVersion(registration);
    }catch{/* Automatic checks retry on the next timer, focus, or connection event. */}
    finally{automaticCheckRunning=false;}
  }
  // Browsers normally check service workers on launch; poll while open as well so a
  // GitHub Pages deployment reaches an already-running app without requiring a relaunch.
  const UPDATE_CHECK_INTERVAL=2*60*1000;
  window.setInterval(checkForAutomaticUpdate,UPDATE_CHECK_INTERVAL);
  window.addEventListener('focus',checkForAutomaticUpdate);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkForAutomaticUpdate();});
  window.addEventListener('online',checkForAutomaticUpdate);
  navigator.serviceWorker?.addEventListener('controllerchange',async()=>{
    const worker=navigator.serviceWorker.controller;
    if(!worker)return;
    const ready=await workerStatus(worker);
    if(ready?.ready)applyDetectedVersion(ready.version);
  });
  function updateDialog(title,copy){
    if(!canShowUpdate())return;
    if(window.sanaAppDialog){window.sanaAppDialog(title,copy,updateButton);return;}
    let shade=document.getElementById('sana-update-shade');
    if(!shade){
      shade=document.createElement('div');shade.id='sana-update-shade';shade.className='sana-update-shade';shade.hidden=true;
      shade.innerHTML='<section class="sana-update-panel" role="dialog" aria-modal="true" aria-labelledby="sana-update-title" tabindex="-1"><h2 id="sana-update-title"></h2><div id="sana-update-copy"></div><button type="button">Got it</button></section>';
      app.append(shade);
      const close=()=>{shade.hidden=true;updateButton.focus({preventScroll:true});};
      shade.querySelector('button').addEventListener('click',close);
      shade.addEventListener('click',event=>{if(event.target===shade)close();});
      document.addEventListener('keydown',event=>{
        if(shade.hidden)return;
        if(event.key==='Escape'){event.preventDefault();close();}
        if(event.key==='Tab'){event.preventDefault();shade.querySelector('button').focus();}
      });
    }
    shade.querySelector('h2').textContent=title;shade.querySelector('#sana-update-copy').innerHTML=copy;
    shade.hidden=false;shade.querySelector('[role="dialog"]').focus({preventScroll:true});
  }
  updateButton?.addEventListener('click',async()=>{
    if(!canShowUpdate())return;
    const requestedInGame=app&&app.dataset.view!=='home';
    updateButton.disabled=true;updateButton.setAttribute('aria-busy','true');
    updateLabel.textContent='Checking…';
    try{
      if(!navigator.onLine||!('serviceWorker'in navigator)||!window.isSecureContext)throw new Error('An online secure connection is needed');
      const registration=await checkedRegistration();
      // The active worker may still be the previous release while the new one installs.
      let worker=registration.installing||registration.waiting;
      if(worker){
        manualInstalling=true;
        showUpdateProgress();
        await activated(worker);
        manualInstalling=false;
        updateLabel.textContent='Finishing…';
      }
      worker=registration.active||navigator.serviceWorker.controller||worker;
      if(!worker)throw new Error('No active service worker');
      const ready=await workerStatus(worker);
      if(!ready?.ready||!ready.version||!release)throw new Error('Update files are not ready');
      if(ready.version!==release){
        const pageVersion=versionNumber(release),workerVersion=versionNumber(ready.version);
        if(!pageVersion||!workerVersion||workerVersion<=pageVersion){updateDialog('Update still preparing','<p>This page is newer than its saved offline copy. Keep using this page and try Update again later.</p>');return;}
        if(!canShowUpdate())return;
        // Pressing Update always applies a fully installed release, including in a game.
        applyUpdate(ready.version,true);return;
      }
      if(!app||app.dataset.view==='home'||requestedInGame)updateDialog('App is up to date','<p>You already have the latest SaNa app. Your downloaded games are ready to play.</p>');
    }catch(error){
      updateProgress=null;
      const reason=String(error?.message||'Unknown update error').replace(/[<>&"']/g,'');
      if(!app||app.dataset.view==='home'||requestedInGame)updateDialog('Update unavailable','<p>Connect to the internet and try Update again. Your downloaded games, saved pictures and settings are still available.</p><p style="font-size:.8em">'+reason+'</p>');
    }finally{
      manualInstalling=false;
      updateButton.disabled=false;updateButton.setAttribute('aria-busy','false');
      updateLabel.textContent=normalUpdateLabel;
    }
  });
  if(updateButton){
    try{
      const completed=sessionStorage.getItem('sana-update-complete');sessionStorage.removeItem('sana-update-complete');
      if(completed&&completed===release)updateDialog('App updated','<p>The latest SaNa app is ready. Your saved settings have been kept.</p>');
    }catch{/* This optional notice must not prevent the app opening. */}
  }
  async function prepareOffline(){
    if(!('serviceWorker'in navigator)||!window.isSecureContext){setOfflineStatus('Open the HTTPS app link for offline play.');return;}
    try{
      const registered=await withTimeout(navigator.serviceWorker.register('sw.js',{scope:'./',updateViaCache:'none'}));
      monitorRegistration(registered);
      if(!registered.installing&&!registered.waiting)try{await withTimeout(registered.update());}catch{/* The previous cached release remains playable while offline. */}
      if(!registered.active){
        const worker=registered.installing||registered.waiting;
        if(worker)await activated(worker);
      }
      const ready=registered.active&&await workerStatus(registered.active);
      setOfflineStatus(ready?.ready?'Ready for offline play':'Open online once to prepare offline play.');
      if(ready?.ready&&ready.version)applyDetectedVersion(ready.version);
    }catch{setOfflineStatus('Open online once to prepare offline play.');}
  }
  if(document.readyState==='complete')prepareOffline();else window.addEventListener('load',prepareOffline,{once:true});
  window.addEventListener('online',prepareOffline);
})();
