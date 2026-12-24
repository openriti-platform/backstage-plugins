---
'@openriti/backstage-plugin': patch
---

Show the Kubernetes node name (`spec.nodeName`) on scheduled Pod nodes in the release resource tree and in the Pod detail drawer metadata row. Unscheduled Pods without `spec.nodeName` show nothing extra.
