(function(){
  var EP='/_t.gif';
  function send(ev,tag){
    try{
      var q=EP+'?ev='+encodeURIComponent(ev)
        +'&p='+encodeURIComponent(location.pathname+location.search).slice(0,160)
        +'&r='+encodeURIComponent(document.referrer||'-').slice(0,160)
        +'&t='+(tag||'-')
        +'&s='+Date.now();
      var img=new Image(1,1);
      img.src=q;
    }catch(e){}
  }
  document.addEventListener('click',function(e){
    var t=e.target;
    var a=t&&t.closest?t.closest('a'):null;
    if(!a) return;
    var h=a.getAttribute('href')||'';
    if(h.indexOf('tel:')===0){ send('tel'); }
    else if(h.indexOf('booking.html')>-1){ send('book'); }
    else if(h.indexOf('articles/')>-1){ send('art'); }
  },true);
})();
