// Chỉ mở phim khi trận đấu gọi play(). Không tải phim ở màn hình chính.
(()=>{
 'use strict';
 let active;
 function stop(){active?.release()}
 function key(e){return active?.key(e) || false}
 function play(container,onFinish,muted=false){
   stop();
   const prior=document.activeElement;
   const panel=document.createElement('div');
   panel.id='fall1011';
   panel.tabIndex=-1;
   panel.setAttribute('role','dialog');
   panel.setAttribute('aria-label','Đoạn phim sau trận đấu');
   panel.innerHTML=`<video playsinline webkit-playsinline disablepictureinpicture preload="auto"
      aria-label="Quái Lê Duy vật đối thủ qua lan can. Cả hai rơi xuống màn sương xanh."></video>
     <button type="button" class="run1011" hidden>Xem đoạn phim</button>
     <span role="status"></span>
     <button type="button" class="sound1011"></button>
     <button type="button" class="skip1011" aria-keyshortcuts="Escape">Bỏ qua</button>`;
   const video=panel.querySelector('video'), status=panel.querySelector('span');
   const [run,sound,skip]=panel.querySelectorAll('button');
   const focus=node=>node.focus({preventScroll:true});
   const session=active={release,key:handleKey};
   let timer,srcIndex=0;
   const formats=['mp4','webm'];
   // Prefer the original file. A Chromium build without H.264 plays VP9.
   if(!video.canPlayType('video/mp4; codecs="avc1.64001F, mp4a.40.2"') &&
      video.canPlayType('video/webm; codecs="vp9, opus"'))formats.reverse();
   function release(){
     if(active!==session)return;
     active=null;
     clearTimeout(timer);
     window.removeEventListener('keydown',key,true);
     video.onended=video.onerror=video.onpause=video.onplaying=video.onwaiting=null;
     video.pause();
     video.removeAttribute('src');
     video.load();
     panel.remove();
     if(prior?.isConnected)focus(prior);
   }
   function finish(reason){
     if(active!==session)return;
     release();
     onFinish?.(reason);
   }
   function handleKey(e){
     if(e.ctrlKey||e.metaKey||e.altKey)return false;
     e.stopImmediatePropagation();
     e.preventDefault();
     if(e.repeat)return true;
     if(e.key==='Escape')finish('skip');
     else if(e.key==='Tab'){
       const buttons=[run,sound,skip].filter(b=>!b.hidden);
       const at=buttons.indexOf(document.activeElement);
       focus(buttons[(at<0 ? (e.shiftKey?buttons.length-1:0) :
                       (at+(e.shiftKey?-1:1)+buttons.length)%buttons.length)]);
     }else if(e.key==='Enter'||e.key===' '){
       if(panel.contains(document.activeElement)&&document.activeElement.matches('button:not([hidden])')){
         document.activeElement.click();
       }else if(!run.hidden)run.click();
     }
     return true;
   }
   function prompt(){
     if(active!==session||video.ended||video.error)return;
     clearTimeout(timer);
     run.textContent=video.currentTime>0?'Xem tiếp':'Xem đoạn phim';
     run.hidden=false;
     focus(run);
   }
   function timeout(){
     clearTimeout(timer);
     timer=setTimeout(retry,9000);
   }
   function retry(){
     if(active!==session)return;
     clearTimeout(timer);
     if(++srcIndex<formats.length){start();return}
     video.pause();
     video.onpause=video.onerror=video.onwaiting=null;
     run.hidden=sound.hidden=true;
     status.textContent='Không mở được đoạn phim.';
     timer=setTimeout(()=>finish('error'),2000);
   }
   function resume(){
     run.hidden=true;
     timeout();
     const id=srcIndex;
     video.play().catch(error=>{
       if(active!==session||srcIndex!==id)return;
       if(error.name==='NotSupportedError'||video.error)retry();
       else prompt(); // iOS may require a tap to start with sound.
     });
   }
   function start(){
     video.src='v10-private/roi.'+formats[srcIndex];
     resume();
   }
   function setMute(value){
     video.muted=value;
     sound.textContent=value?'Bật tiếng':'Tắt tiếng';
   }
   video.onended=()=>finish('ended');
   video.onerror=()=>{if(video.error)retry()};
   video.onpause=()=>{if(video.paused)prompt()};
   video.onwaiting=()=>{if(!video.paused)timeout()};
   video.onplaying=()=>{
     clearTimeout(timer);
     run.hidden=true;
     if(document.activeElement===run)focus(panel);
   };
   run.onclick=resume;
   sound.onclick=()=>setMute(!video.muted);
   skip.onclick=()=>finish('skip');
   setMute(!!muted);
   container.append(panel);
   window.addEventListener('keydown',key,true);
   focus(panel);
   start();
 }
 window.Q444Fall={play,stop,key,get active(){return !!active}};
})();
