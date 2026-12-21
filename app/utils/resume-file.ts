export const RESUME_ATTACHMENT_MAX_BYTES = 20 * 1024 * 1024

export const PERSONAL_RESUME_FILENAME = "رزومه من.pdf"

export type ResumeFileProblem = "format" | "size"

export function classifyResumeFile(file: File): ResumeFileProblem | null {
  if (file.size > RESUME_ATTACHMENT_MAX_BYTES) return "size"

  const extension = file.name.split(".").pop()?.toLowerCase() ?? ""
  const mime = file.type.toLowerCase()
  const mimeAccepted =
    mime === "" || mime === "application/pdf" || mime === "application/x-pdf"

  if (extension !== "pdf" || !mimeAccepted) return "format"
  return null
}

export function resumeFileErrorMessage(problem: ResumeFileProblem): string {
  return problem === "size"
    ? "حجم فایل بیشتر از ۲۰ مگابایت است"
    : "فرمت فایل پشتیبانی نشد"
}

export function classifyUploadFailure(message: string): ResumeFileProblem | "failure" {
  if (message.includes("حجم")) return "size"
  if (
    message.includes("PDF") ||
    message.includes("فرمت") ||
    message.includes("پشتیبانی")
  ) {
    return "format"
  }
  return "failure"
}
