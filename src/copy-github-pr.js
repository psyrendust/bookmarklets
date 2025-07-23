function getDefault(item, value) {
	if (undefined != item && item !== value) {
		return item;
	}
	return value;
}

function createEl(type, attributes, style, content) {
	let el = document.createElement(type);
	if (content) el.textContent = content;
	el.style = getDefault(style, "");
	for (const [key, value] of Object.entries(getDefault(attributes, {}))) {
		el.setAttribute(key, value);
	}
	return el;
}

const debug = !!globalThis.COPY_GITHUB_PR_DEBUG;
async function run() {
	if (debug) console.clear();
	console.log("running program");
	let notificationTimeout = 5000;
	let url = globalThis.location.href;
	let titleContainer =
		document.querySelector("h1.gh-header-title") ??
		document.querySelector("[data-component='PH_Title']");
	let [titleNode, numNode] = titleContainer.children;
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
	let wrapper = createEl("div", { id: "data-copy-wrapper" }, undefined);
	let prefix = createEl("span", { id: "data-copy-prefix" }, undefined, ":pr: ");
	let anchor = createEl("a", { href: url });
	let prNode = createEl("span", { id: "data-copy-pr-node" }, undefined, "PR ");
	let sepNode = createEl("span", { id: "data-copy-sep-node" }, undefined, " - ");
	[prNode, numNode.cloneNode(true), sepNode, titleNode.cloneNode(true)].forEach(
		(node) => anchor.appendChild(node),
	);

	titleContainer.appendChild(anchorContainer);
	anchorContainer.appendChild(wrapper);
	wrapper.appendChild(prefix);
	wrapper.appendChild(anchor);
	console.log("anchor added to dom");

	console.log("copying to clipboard");

	// Fallback for older browsers or when clipboard API fails
	let selection = globalThis.getSelection();
	let range = document.createRange();
	range.selectNodeContents(wrapper);
	selection.removeAllRanges();
	selection.addRange(range);
	// Use deprecated method as fallback
	document.execCommand("copy");
	console.log("selection copied using legacy method");
	console.log("send notification");

	let notify = new Notification("Copy GitHub PR Complete");
	console.log("wait to close notification");
	setTimeout(() => {
		if (!debug) removeAnchorContainer();
		console.log("close notification");
		notify.close();
		console.groupEnd();
	}, notificationTimeout);
}

console.group("[COPY-GITHUB-PR]");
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
