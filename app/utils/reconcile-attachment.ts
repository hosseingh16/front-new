export type AttachmentSnapshot = {
  userId: string
  revision: number
  resume_attachment: string | null
  resume_attachment_name: string | null
}

let snapshot: AttachmentSnapshot | null = null

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  return value as Record<string, unknown>
}

export function unwrapUserRecord(payload: unknown): Record<string, unknown> | null {
  const root = asRecord(payload)
  if (!root) return null

  const data = asRecord(root.data)
  if (data && ("id" in data || "name" in data || "resume_attachment" in data)) {
    return data
  }

  return root
}

function nullableString(value: unknown): string | null {
  if (typeof value !== "string") return null
  const trimmed = value.trim()
  return trimmed || null
}

export function attachmentRevision(): number {
  return snapshot?.revision ?? 0
}

export function currentAttachmentSnapshot(): AttachmentSnapshot | null {
  return snapshot ? { ...snapshot } : null
}

export function clearAttachmentSnapshot(): void {
  snapshot = null
}

export function commitLocalAttachment(
  userId: string | number,
  resumeAttachment: string | null,
  resumeAttachmentName: string | null,
): AttachmentSnapshot {
  const id = String(userId)
  const revision = snapshot?.userId === id ? snapshot.revision + 1 : 1
  snapshot = {
    userId: id,
    revision,
    resume_attachment: resumeAttachment,
    resume_attachment_name: resumeAttachmentName,
  }
  return { ...snapshot }
}

/**
 * Keep a newer local attachment when an older profile response arrives,
 * and keep the known attachment when an identity payload omits those fields.
 * A different user id drops the previous snapshot.
 */
export function reconcileUserPayload(
  incoming: unknown,
  startedRevision: number,
): unknown {
  const record = unwrapUserRecord(incoming)
  if (!record || record.id == null || record.id === "") return incoming

  const userId = String(record.id)
  if (snapshot && snapshot.userId !== userId) {
    snapshot = null
  }

  const hasKeys =
    Object.prototype.hasOwnProperty.call(record, "resume_attachment") ||
    Object.prototype.hasOwnProperty.call(record, "resume_attachment_name")

  if (
    snapshot &&
    snapshot.userId === userId &&
    (!hasKeys || startedRevision < snapshot.revision)
  ) {
    record.resume_attachment = snapshot.resume_attachment
    record.resume_attachment_name = snapshot.resume_attachment_name
    return incoming
  }

  if (hasKeys) {
    snapshot = {
      userId,
      revision: snapshot?.userId === userId ? snapshot.revision : 0,
      resume_attachment: nullableString(record.resume_attachment),
      resume_attachment_name: nullableString(record.resume_attachment_name),
    }
  }

  return incoming
}

export function attachmentFromPayload(payload: unknown): {
  present: boolean
  resume_attachment: string | null
  resume_attachment_name: string | null
} | null {
  const record = unwrapUserRecord(payload)
  if (!record) return null
  if (
    !Object.prototype.hasOwnProperty.call(record, "resume_attachment") &&
    !Object.prototype.hasOwnProperty.call(record, "resume_attachment_name")
  ) {
    return null
  }

  return {
    present: true,
    resume_attachment: nullableString(record.resume_attachment),
    resume_attachment_name: nullableString(record.resume_attachment_name),
  }
}
