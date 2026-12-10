(function(){
  var KEY='xlsproj-progress-v1';
  function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}}
  function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  var st=load();
  document.querySelectorAll('input.save-check').forEach(function(cb){
    var k=cb.getAttribute('data-key');
    if(st[k]){cb.checked=true;cb.closest('.task').classList.add('done')}
    cb.addEventListener('change',function(){
      st[k]=cb.checked;save(st);
      cb.closest('.task').classList.toggle('done',cb.checked);
      updateBar();
    });
  });
  function updateBar(){
    var all=document.querySelectorAll('input.save-check').length;
    var done=document.querySelectorAll('input.save-check:checked').length;
    var bar=document.getElementById('bar');
    if(bar){bar.style.width=(all?Math.round(100*done/all):0)+'%'}
    var t=document.getElementById('bar-txt');
    if(t){t.textContent=done+' من '+all}
  }
  updateBar();
})();
