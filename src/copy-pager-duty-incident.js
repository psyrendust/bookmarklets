let getDefault = (item, value) =>
	 undefined != item && item !== value ? item : value;

function createEl(type, attributes, style, content) {
	let el = document.createElement(type);
	if (content) el.textContent = content;
	el.style = getDefault(style, "");
	for (const [key, value] of Object.entries(getDefault(attributes, {}))) {
		el.setAttribute(key, value);
	}
	return el;
}
let debug = false;
async function run() {
	if (debug) console.clear();
	console.log("running program");
	let url = window.location.href;
	let titleNode = document.querySelector(
		"h1[class*='IncidentTitle_incidentTitle']",
	);
	let titleContainer = titleNode.parentElement;
	let incidentNumber = [
		...document.querySelectorAll(
			"div[class*='IncidentHeader_headerOverride'] li.breadcrumb-item",
		),
	]
		.at(-1)
		.textContent.replace(/incident/i, "")
		.trim();
	let anchorContainer = document.querySelector("#data-copy");

	let removeAnchorContainer = () => {
		if (anchorContainer) {
			console.log("removing previous anchorContainer");
			titleContainer.removeChild(anchorContainer);
		}
	};
	removeAnchorContainer();
	anchorContainer = createEl(
		"span",
		{ id: "data-copy" },
		debug
			? "opacity: 1; position:absolute; top:100px; left:0"
			: "opacity: 0; position:absolute; top:-1000px; left:0",
	);
	let wrapper = createEl("div", undefined, undefined);
	let anchor = createEl("a", { href: url });
	anchor.innerHTML = `${url} [${incidentNumber}] ${titleNode.textContent}`;

	console.log("[3] append anchorContainer to titleContainer");
	titleContainer.appendChild(anchorContainer);
	console.log("[4] append wrapper to anchorContainer");
	anchorContainer.appendChild(wrapper);
	console.log("[5] append anchor to wrapper");
	wrapper.appendChild(anchor);
	console.log("anchor added to dom");

	console.log("copying to clipboard");
	// Modern clipboard API approach with fallback
	try {
		await navigator.clipboard.writeText(
			wrapper.textContent || wrapper.textContent,
		);
		console.log("selection copied using modern clipboard API");
	} catch {
		console.log("falling back to legacy clipboard method");
		// Fallback for older browsers or when clipboard API fails
		var selection = window.getSelection();
		var range = document.createRange();
		range.selectNodeContents(wrapper);
		selection.removeAllRanges();
		selection.addRange(range);
		// Use deprecated method as fallback
		document.execCommand("copy");
		console.log("selection copied using legacy method");
	}
	console.log("send notification");

	let notify = new Notification("Copy PagerDuty Incident Complete");
	console.log("wait to close notification");
	setTimeout(() => {
		if (!debug) removeAnchorContainer();
		console.log("close notification");
		notify.close();
		console.groupEnd();
	}, 5000);
}

console.group("[COPY-PAGER-DUTY-INCIDENT]");
if ("granted" !== Notification.permission) {
	console.log("Notification request permission");
	Notification.requestPermission().then((permission) => {
		console.log("Notification request permission status", permission);
		if ("granted" === permission) {
			run().catch(console.error);
		}
	});
} else {
	run().catch(console.error);
}
