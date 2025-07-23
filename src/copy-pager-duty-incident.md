# Copy PagerDuty Incident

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
