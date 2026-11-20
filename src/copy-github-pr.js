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

function appendPrLink(parent, url, numNode, titleNode) {
	let prefix = createEl("span", { id: "data-copy-prefix" }, undefined, ":pr: ");
	let anchor = createEl("a", { href: url });
	let prNode = createEl("span", { id: "data-copy-pr-node" }, undefined, "PR ");
	let sepNode = createEl("span", { id: "data-copy-sep-node" }, undefined, " - ");
	[prNode, numNode, sepNode, titleNode].forEach((node) =>
		anchor.appendChild(node),
	);
	parent.appendChild(prefix);
	parent.appendChild(anchor);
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
	let checkedPrs = [
		...document.querySelectorAll(
			"input.js-issues-list-check:checked, input[name='issues[]']:checked",
		),
	];
	let hostContainer = titleContainer ?? document.body;
	let anchorContainer = document.querySelector("#data-copy");

	let removeAnchorContainer = () => {
		if (anchorContainer) {
			console.log("removing previous anchorContainer");
			anchorContainer.remove();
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
	if (checkedPrs.length > 0) {
		let list = createEl("ul");
		checkedPrs.forEach((checkbox) => {
			let row = checkbox.closest(".js-issue-row, [id^='issue_']");
			let linkId = checkbox.getAttribute("aria-labelledby");
			let link =
				(linkId && document.getElementById(linkId)) ??
				row?.querySelector(
					"a.js-navigation-open, a[id$='_link'], a[data-hovercard-type='pull_request']",
				);
			if (!link) return;

			let item = createEl("li");
			let prNumber =
				checkbox.value ||
				link.getAttribute("href")?.match(/\/pull\/(\d+)/)?.[1] ||
				"";
			let numNode = createEl("span", undefined, undefined, `#${prNumber}`);
			let titleNode = createEl(
				"span",
				undefined,
				undefined,
				link.textContent.trim(),
			);
			appendPrLink(item, link.href, numNode, titleNode);
			list.appendChild(item);
		});
		wrapper.appendChild(list);
	} else if (titleContainer) {
		let [titleNode, numNode] = titleContainer.children;
		appendPrLink(
			wrapper,
			url,
			numNode.cloneNode(true),
			titleNode.cloneNode(true),
		);
	} else {
		console.log("no PR found to copy");
		return;
	}

	hostContainer.appendChild(anchorContainer);
	anchorContainer.appendChild(wrapper);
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
