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

<a href='javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,o,n){let a=document.createElement(e);n&&(a.textContent=n),a.style=getDefault(o,"");for(const[e,o]of Object.entries(getDefault(t,{})))a.setAttribute(e,o);return a}const debug=!!globalThis.COPY_GITHUB_PR_DEBUG;async function run(){let e=globalThis.location.href,t=document.querySelector("h1.gh-header-title")??document.querySelector("[data-component='PH_Title']"),[o,n]=t.children,a=document.querySelector("#data-copy"),c=()=>{a&&t.removeChild(a)};c(),a=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let l=createEl("div",{id:"data-copy-wrapper"},void 0),i=createEl("span",{id:"data-copy-prefix"},void 0,":pr: "),d=createEl("a",{href:e}),r=createEl("span",{id:"data-copy-pr-node"},void 0,"PR "),p=createEl("span",{id:"data-copy-sep-node"},void 0," - ");[r,n.cloneNode(!0),p,o.cloneNode(!0)].forEach(e=>d.appendChild(e)),t.appendChild(a),a.appendChild(l),l.appendChild(i),l.appendChild(d);let s=globalThis.getSelection(),u=document.createRange();u.selectNodeContents(l),s.removeAllRanges(),s.addRange(u),document.execCommand("copy");let h=new Notification("Copy GitHub PR Complete");setTimeout(()=>{debug||c(),h.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();'>Copy GitHub PR</a>

```js
javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,o,n){let a=document.createElement(e);n&&(a.textContent=n),a.style=getDefault(o,"");for(const[e,o]of Object.entries(getDefault(t,{})))a.setAttribute(e,o);return a}const debug=!!globalThis.COPY_GITHUB_PR_DEBUG;async function run(){let e=globalThis.location.href,t=document.querySelector("h1.gh-header-title")??document.querySelector("[data-component='PH_Title']"),[o,n]=t.children,a=document.querySelector("#data-copy"),c=()=>{a&&t.removeChild(a)};c(),a=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let l=createEl("div",{id:"data-copy-wrapper"},void 0),i=createEl("span",{id:"data-copy-prefix"},void 0,":pr: "),d=createEl("a",{href:e}),r=createEl("span",{id:"data-copy-pr-node"},void 0,"PR "),p=createEl("span",{id:"data-copy-sep-node"},void 0," - ");[r,n.cloneNode(!0),p,o.cloneNode(!0)].forEach(e=>d.appendChild(e)),t.appendChild(a),a.appendChild(l),l.appendChild(i),l.appendChild(d);let s=globalThis.getSelection(),u=document.createRange();u.selectNodeContents(l),s.removeAllRanges(),s.addRange(u),document.execCommand("copy");let h=new Notification("Copy GitHub PR Complete");setTimeout(()=>{debug||c(),h.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();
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

<a href='javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,n,o){let i=document.createElement(e);o&&(i.textContent=o),i.style=getDefault(n,"");for(const[e,n]of Object.entries(getDefault(t,{})))i.setAttribute(e,n);return i}let debug=!1;async function run(){let e=window.location.href,t=document.querySelector("h1[class*='IncidentTitle_incidentTitle']"),n=t.parentElement,o=[...document.querySelectorAll("div[class*='IncidentHeader_headerOverride'] li.breadcrumb-item")].at(-1).textContent.replace(/incident/i,"").trim(),i=document.querySelector("#data-copy"),c=()=>{i&&n.removeChild(i)};c(),i=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let r=createEl("div",void 0,void 0),a=createEl("a",{href:e});a.innerHTML=`${e} [${o}] ${t.textContent}`,n.appendChild(i),i.appendChild(r),r.appendChild(a);var l=window.getSelection(),d=document.createRange();d.selectNodeContents(r),l.removeAllRanges(),l.addRange(d),document.execCommand("copy");let u=new Notification("Copy PagerDuty Incident Complete");setTimeout(()=>{debug||c(),u.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();'>Copy PagerDuty Incident</a>

```js
javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,n,o){let i=document.createElement(e);o&&(i.textContent=o),i.style=getDefault(n,"");for(const[e,n]of Object.entries(getDefault(t,{})))i.setAttribute(e,n);return i}let debug=!1;async function run(){let e=window.location.href,t=document.querySelector("h1[class*='IncidentTitle_incidentTitle']"),n=t.parentElement,o=[...document.querySelectorAll("div[class*='IncidentHeader_headerOverride'] li.breadcrumb-item")].at(-1).textContent.replace(/incident/i,"").trim(),i=document.querySelector("#data-copy"),c=()=>{i&&n.removeChild(i)};c(),i=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let r=createEl("div",void 0,void 0),a=createEl("a",{href:e});a.innerHTML=`${e} [${o}] ${t.textContent}`,n.appendChild(i),i.appendChild(r),r.appendChild(a);var l=window.getSelection(),d=document.createRange();d.selectNodeContents(r),l.removeAllRanges(),l.addRange(d),document.execCommand("copy");let u=new Notification("Copy PagerDuty Incident Complete");setTimeout(()=>{debug||c(),u.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();
```
