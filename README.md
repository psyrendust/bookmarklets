# My collection of bookmarklets

<!-- Do not edit below this line -->

## Copy GitHub PR

Creates a link to a GitHub PR that you can paste in an application like Slack.

The link is in the following format:

```handlebars
<a href="{{url-to-pr}}">PR #{{pr-number}} - {{pr-title}}</a>
```

<details>
  <summary>Usage</summary>

1. Click the bookmarklet
2. The link will be created offscreen
3. The link will be copied to your clipboard
4. A System Notification will let you know that the link was copied
5. The notification will close after 5 seconds
6. Paste the formatted hyperlink in the application of your choice

</details>

### Copy GitHub PR Bookmarklet Link

<details>
<summary>Tip</summary>

> Drag the bookmarklet link to your browsers bookmarks bar.

</details>

<a href='javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,o,a){let n=document.createElement(e);a&&(n.textContent=a),n.style=getDefault(o,"");for(const[e,o]of Object.entries(getDefault(t,{})))n.setAttribute(e,o);return n}async function run(){let e=globalThis.location.href,t=document.querySelector("h1.gh-header-title")??document.querySelector("[data-component='PH_Title']"),[o,a]=t.children,n=document.querySelector("#data-copy"),i=()=>{n&&t.removeChild(n)};i();let l="opacity: 0; position:absolute; top:-1000px; left:0";globalThis.COPY_GITHUB_PR_DEBUG&&(l="opacity: 1; position:absolute; top:10px; left:10px"),n=createEl("span",{id:"data-copy"},l);let c=createEl("div",{id:"data-copy-wrapper"},void 0),r=createEl("span",{id:"data-copy-prefix"},void 0,":pr: "),d=createEl("a",{href:e}),p=createEl("span",{id:"data-copy-pr-node"},void 0,"PR "),s=createEl("span",{id:"data-copy-sep-node"},void 0," - ");[p,a.cloneNode(!0),s,o.cloneNode(!0)].forEach(e=>d.appendChild(e)),t.appendChild(n),n.appendChild(c),c.appendChild(r),c.appendChild(d);try{await navigator.clipboard.writeText(c.textContent||c.textContent)}catch{let e=globalThis.getSelection(),t=document.createRange();t.selectNodeContents(c),e.removeAllRanges(),e.addRange(t),document.execCommand("copy")}let u=new Notification("Copy GitHub PR Complete");setTimeout(()=>{globalThis.COPY_GITHUB_PR_DEBUG||i(),u.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();'>Copy GitHub PR</a>

```js
javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,o,a){let n=document.createElement(e);a&&(n.textContent=a),n.style=getDefault(o,"");for(const[e,o]of Object.entries(getDefault(t,{})))n.setAttribute(e,o);return n}async function run(){let e=globalThis.location.href,t=document.querySelector("h1.gh-header-title")??document.querySelector("[data-component='PH_Title']"),[o,a]=t.children,n=document.querySelector("#data-copy"),i=()=>{n&&t.removeChild(n)};i();let l="opacity: 0; position:absolute; top:-1000px; left:0";globalThis.COPY_GITHUB_PR_DEBUG&&(l="opacity: 1; position:absolute; top:10px; left:10px"),n=createEl("span",{id:"data-copy"},l);let c=createEl("div",{id:"data-copy-wrapper"},void 0),r=createEl("span",{id:"data-copy-prefix"},void 0,":pr: "),d=createEl("a",{href:e}),p=createEl("span",{id:"data-copy-pr-node"},void 0,"PR "),s=createEl("span",{id:"data-copy-sep-node"},void 0," - ");[p,a.cloneNode(!0),s,o.cloneNode(!0)].forEach(e=>d.appendChild(e)),t.appendChild(n),n.appendChild(c),c.appendChild(r),c.appendChild(d);try{await navigator.clipboard.writeText(c.textContent||c.textContent)}catch{let e=globalThis.getSelection(),t=document.createRange();t.selectNodeContents(c),e.removeAllRanges(),e.addRange(t),document.execCommand("copy")}let u=new Notification("Copy GitHub PR Complete");setTimeout(()=>{globalThis.COPY_GITHUB_PR_DEBUG||i(),u.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();
```

---

## Copy PagerDuty Incident

Creates a link to a PagerDuty incident that you can paste in an application
like Slack.

The link is in the following format:

```handlebars
<a href="{{url}}">[#{{incident-number}}] {{incident-title}}</a>
```

<details>
  <summary>Usage</summary>

1. Click the bookmarklet
2. The link will be created offscreen
3. The link will be copied to your clipboard
4. A System Notification will let you know that the link was copied
5. The notification will close after 5 seconds
6. Paste the formatted hyperlink in the application of your choice

</details>

### Copy PagerDuty Incident Bookmarklet Link

<details>
<summary>Tip</summary>

> Drag the bookmarklet link to your browsers bookmarks bar.

</details>

<a href='javascript:(()=>{let getDefault=(e,t)=>null!=e&&e!==t?e:t;function createEl(e,t,n,o){let i=document.createElement(e);o&&(i.textContent=o),i.style=getDefault(n,"");for(const[e,n]of Object.entries(getDefault(t,{})))i.setAttribute(e,n);return i}let debug=!1;async function run(){let e=window.location.href,t=document.querySelector("h1[class*='IncidentTitle_incidentTitle']"),n=t.parentElement,o=[...document.querySelectorAll("div[class*='IncidentHeader_headerOverride'] li.breadcrumb-item")].at(-1).textContent.replace(/incident/i,"").trim(),i=document.querySelector("#data-copy"),a=()=>{i&&n.removeChild(i)};a(),i=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let c=createEl("div",void 0,void 0),r=createEl("a",{href:e});r.innerHTML=`${e} [${o}] ${t.textContent}`,n.appendChild(i),i.appendChild(c),c.appendChild(r);try{await navigator.clipboard.writeText(c.textContent||c.textContent)}catch{var l=window.getSelection(),d=document.createRange();d.selectNodeContents(c),l.removeAllRanges(),l.addRange(d),document.execCommand("copy")}let u=new Notification("Copy PagerDuty Incident Complete");setTimeout(()=>{debug||a(),u.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();'>Copy PagerDuty Incident</a>

```js
javascript:(()=>{let getDefault=(e,t)=>null!=e&&e!==t?e:t;function createEl(e,t,n,o){let i=document.createElement(e);o&&(i.textContent=o),i.style=getDefault(n,"");for(const[e,n]of Object.entries(getDefault(t,{})))i.setAttribute(e,n);return i}let debug=!1;async function run(){let e=window.location.href,t=document.querySelector("h1[class*='IncidentTitle_incidentTitle']"),n=t.parentElement,o=[...document.querySelectorAll("div[class*='IncidentHeader_headerOverride'] li.breadcrumb-item")].at(-1).textContent.replace(/incident/i,"").trim(),i=document.querySelector("#data-copy"),a=()=>{i&&n.removeChild(i)};a(),i=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let c=createEl("div",void 0,void 0),r=createEl("a",{href:e});r.innerHTML=`${e} [${o}] ${t.textContent}`,n.appendChild(i),i.appendChild(c),c.appendChild(r);try{await navigator.clipboard.writeText(c.textContent||c.textContent)}catch{var l=window.getSelection(),d=document.createRange();d.selectNodeContents(c),l.removeAllRanges(),l.addRange(d),document.execCommand("copy")}let u=new Notification("Copy PagerDuty Incident Complete");setTimeout(()=>{debug||a(),u.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();
```
