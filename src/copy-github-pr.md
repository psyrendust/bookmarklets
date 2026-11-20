# Copy GitHub PR

Creates a link to a GitHub PR (or a bulleted list of selected PRs on a pull requests list page) that you can paste in an application like Slack.

On a single PR page, the link is in the following format:

```handlebars
:pr: <a href="{{url-to-pr}}">PR #{{pr-number}} - {{pr-title}}</a>
```

On a pull requests list page (`/pulls`) with one or more PR checkboxes selected, the list is in the following format:

```handlebars
<ul>
  <li>:pr: <a href="{{url-to-pr}}">PR #{{pr-number}} - {{pr-title}}</a></li>
</ul>
```

<details>
  <summary>Usage</summary>

1. Open a GitHub PR page, or select one or more PR checkboxes on a pull requests list page (`/pulls`)
2. Click the bookmarklet
3. The link or bulleted list will be created offscreen
4. The content will be copied to your clipboard
5. A System Notification will let you know that the link was copied
6. The notification will close after 5 seconds
7. Paste the formatted hyperlink or bulleted list in the application of your choice
</details>
