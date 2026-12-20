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

const local = commitLocalAttachment(7, "/new.pdf", "new.pdf")
assert.equal(local.revision, 1)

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
assert.equal(stale.data.resume_attachment_name, "new.pdf")

const identity = { data: { id: 7, name: "کارجو" } }
reconcileUserPayload(identity, attachmentRevision())
assert.equal(identity.data.resume_attachment, "/new.pdf")
assert.equal(identity.data.resume_attachment_name, "new.pdf")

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
assert.equal(confirmed.data.resume_attachment_name, "eight.pdf")

console.log("reconcile-attachment tests passed")
