(function(){
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* theme */
var root=document.documentElement,tb=$('#theme');
try{var t=localStorage.getItem('theme');if(t)root.dataset.theme=t;else if(matchMedia('(prefers-color-scheme: light)').matches)root.dataset.theme='light'}catch(e){}
function label(){tb.textContent=root.dataset.theme==='light'?'Dark':'Light'}label();
tb.onclick=function(){root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}label()};
/* terminal */
var script=[
['$ kubectl get nodes','NAME                    STATUS   AGE\nredwood-control-plane   Ready    22s'],
['$ helm upgrade --install redwood-demo ./helm/redwood-demo --wait','Release "redwood-demo" has been upgraded. Happy Helming!'],
['$ kubectl get pods','redwood-demo-...   1/1   Running\nredwood-demo-...   1/1   Running'],
['$ helm rollback redwood-demo 1','Rollback was a success! Happy Helming!']];
var out=$('#termout');
function plain(){out.innerHTML=script.map(function(s){return '<span class="p">'+s[0]+'</span>\n<span class="dim">'+s[1]+'</span>'}).join('\n\n')}
if(reduce){plain()}else{
 var i=0,buf='';
 (function run(){
  if(i>=script.length){out.innerHTML=buf+'<span class="p">$ </span><span class="cursor"></span>';return}
  var cmd=script[i][0],j=0;
  (function type(){
   if(j<=cmd.length){out.innerHTML=buf+'<span class="p">'+cmd.slice(0,j)+'</span><span class="cursor"></span>';j++;setTimeout(type,22)}
   else{buf+='<span class="p">'+cmd+'</span>\n<span class="dim">'+script[i][1]+'</span>\n\n';out.innerHTML=buf+'<span class="cursor"></span>';i++;setTimeout(run,650)}
  })();
 })();
}
/* generic detail picker */
function picker(btns,box,data,attr){
 function show(k){btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});box.innerHTML=data[k]}
 btns.forEach(function(b){b.onclick=function(){show(b.dataset.k)}});show(btns[0].dataset.k);
}
picker($$('#pipe .step'),$('#pipedetail'),{
 lint:'<b>Lint and test.</b> <code>ruff</code> checks style and <code>pytest</code> runs the unit tests for <code>/</code>, <code>/health</code> and <code>/version</code>.',
 helm:'<b>Helm lint.</b> The chart is validated with <code>helm lint</code> before anything is deployed, so template mistakes fail fast.',
 build:'<b>Build image.</b> A slim Python image runs as a non-root user (UID 10001) with gunicorn. The image is tagged for the CI run.',
 deploy:'<b>Deploy to a temporary cluster.</b> <code>helm/kind-action</code> creates a throwaway Kubernetes cluster. The image is loaded in and installed with <code>helm upgrade --install --wait</code>.',
 smoke:'<b>Smoke test.</b> The pipeline port-forwards the service and calls <code>/health</code> and <code>/</code>. If anything fails, it prints pod descriptions and logs for diagnosis.'});
var nodeData={
 app:'<b>Demo app.</b> Flask service exposing Prometheus metrics, JSON logs that carry <code>trace_id</code>, and OpenTelemetry traces. Endpoints <code>/slow</code> and <code>/error</code> exist to create something to investigate.',
 alloy:'<b>Grafana Alloy.</b> Receives OTLP traces, scrapes the app metrics, and reads container logs through Docker discovery. Forwards each signal to its backend.',
 prom:'<b>Prometheus.</b> Stores metrics received by remote-write from Alloy. Used for request rate, error ratio and p95 latency panels.',
 loki:'<b>Loki.</b> Stores the container logs. Queried by label and parsed as JSON.',
 tempo:'<b>Tempo.</b> Stores traces, including the custom <code>inventory-lookup</code> span in the slow endpoint.',
 graf:'<b>Grafana.</b> Datasources and the dashboard are provisioned from files. A derived field links a log line to its trace.'};
var nodes=$$('svg.flow .node');
function pick(k){nodes.forEach(function(n){n.classList.toggle('on',n.dataset.k===k)});$('#flowdetail').innerHTML=nodeData[k]}
nodes.forEach(function(n){n.setAttribute('tabindex','0');n.setAttribute('role','button');n.onclick=function(){pick(n.dataset.k)};n.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(n.dataset.k)}}});
pick('app');
/* stories */
var st=$$('.tab[data-s]');
st.forEach(function(b){b.onclick=function(){st.forEach(function(x){x.setAttribute('aria-selected',x===b)});$$('.story').forEach(function(s){s.classList.toggle('on',s.id===b.dataset.s)})}});
/* skills filter */
var chips=$$('.chip');
chips.forEach(function(c){c.onclick=function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===c)});var f=c.dataset.f;$$('.sk').forEach(function(s){s.classList.toggle('dim',f!=='all'&&s.dataset.t!==f)})}});
/* reveal + scrollspy */
var rv=$$('.rv');
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});rv.forEach(function(r){io.observe(r)})}else rv.forEach(function(r){r.classList.add('in')});
var links=$$('nav a.l');
if('IntersectionObserver' in window){var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});$$('main section').forEach(function(s){so.observe(s)})}
/* copy email */
var cb=$('#copy');if(cb)cb.onclick=function(){var m='sundaran1108@gmail.com';(navigator.clipboard?navigator.clipboard.writeText(m):Promise.reject()).then(function(){cb.textContent='Copied'},function(){cb.textContent=m});setTimeout(function(){cb.textContent='Copy email'},2200)};
})();
