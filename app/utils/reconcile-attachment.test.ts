import assert from "node:assert/strict"
import {
  attachmentRevision,
  clearAttachmentSnapshot,
  commitLocalAttachment,
  reconcileUserPayload,
} from "./reconcile-attachment.ts"

clearAttachmentSnapshot()

reconcileUserPayload(
  { data: { id: 7, resume_attachment: "/old.pdf", resume_attachment_name: "old.pdf" } },
  0,
)
assert.equal(attachmentRevision(), 0)

const local = commitLocalAttachment(7, "/new.pdf")
assert.equal(local.revision, 1)
assert.equal(local.resume_attachment, "/new.pdf")

const stale = {
  data: {
    id: 7,
    name: "کارجو",
    resume_attachment: "/old.pdf",
    resume_attachment_name: "old.pdf",
  },
}
reconcileUserPayload(stale, 0)
assert.equal(stale.data.resume_attachment, "/new.pdf")
assert.equal("resume_attachment_name" in stale.data, false)

const identity = { data: { id: 7, name: "کارجو" } }
reconcileUserPayload(identity, attachmentRevision())
assert.equal(identity.data.resume_attachment, "/new.pdf")
assert.equal("resume_attachment_name" in identity.data, false)

const switched = { data: { id: 8, name: "دیگر" } }
reconcileUserPayload(switched, attachmentRevision())
assert.equal("resume_attachment" in switched.data, false)
assert.equal(attachmentRevision(), 0)

const confirmed = {
  data: {
    id: 8,
    resume_attachment: "/eight.pdf",
    resume_attachment_name: "eight.pdf",
  },
}
reconcileUserPayload(confirmed, 0)
assert.equal(confirmed.data.resume_attachment, "/eight.pdf")
assert.equal("resume_attachment_name" in confirmed.data, false)

const sameRevision = {
  data: {
    id: 8,
    resume_attachment: "/server.pdf",
  },
}
reconcileUserPayload(sameRevision, attachmentRevision())
assert.equal(sameRevision.data.resume_attachment, "/server.pdf")

console.log("reconcile-attachment tests passed")
