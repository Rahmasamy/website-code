import { isApiError, isFieldErrorList, type ApiErrorCode } from "@/shared/types/api-error";

const GENERIC_ERROR = "حدث خطأ غير متوقع. حاولي مرة أخرى";

const MESSAGES: Partial<Record<ApiErrorCode, string>> = {
  INVALID_CREDENTIALS: "البريد الإلكتروني أو كلمة المرور غير صحيحة",
  EMAIL_NOT_VERIFIED: "من فضلك أكّدي بريدك الإلكتروني أولاً",
  INVALID_OTP: "رمز التحقق غير صحيح أو منتهي الصلاحية",
  OTP_LOCKED: "تم تجاوز عدد المحاولات المسموح بها. اطلبي رمزاً جديداً",
  USER_ALREADY_EXISTS: "البريد الإلكتروني أو رقم الموبايل مسجّل بالفعل",
  VALIDATION_FAILED: "من فضلك راجعي البيانات المدخلة",
  NOT_AUTHENTICATED: "انتهت الجلسة، من فضلك سجّلي الدخول مرة أخرى",
  NETWORK_ERROR: "تعذّر الاتصال بالخادم. تحققي من الإنترنت وحاولي مرة أخرى",
  IDEMPOTENCY_IN_PROGRESS: "طلبك قيد التنفيذ، انتظري لحظة",
  SERVICE_UNAVAILABLE: "الخدمة غير متاحة حالياً. حاولي بعد قليل",
};

/** Arabic, user-facing message for any error thrown by the API client. */
export function getErrorMessage(error: unknown): string {
  if (!isApiError(error)) return GENERIC_ERROR;
  if (error.code === "RATE_LIMITED") {
    return error.retryAfterSeconds
      ? `محاولات كثيرة. حاولي مرة أخرى بعد ${error.retryAfterSeconds} ثانية`
      : "محاولات كثيرة. حاولي مرة أخرى بعد قليل";
  }
  const message = MESSAGES[error.code];
  if (message) return message;
  // Unexpected server errors: show a reference code support can search for in the logs.
  return error.correlationId ? `${GENERIC_ERROR} (رمز المرجع: ${error.correlationId})` : GENERIC_ERROR;
}

/** Arabic messages per API field name (backend validation messages are English and technical). */
const FIELD_MESSAGES: Record<string, string> = {
  name: "من فضلك اكتبي الاسم بالكامل",
  email: "البريد الإلكتروني غير صحيح",
  phone: "رقم الموبايل غير صحيح",
  password: "كلمة المرور يجب أن تكون 8 أحرف على الأقل وتشمل حرفاً كبيراً وصغيراً ورقماً ورمزاً",
  newPassword: "كلمة المرور يجب أن تكون 8 أحرف على الأقل وتشمل حرفاً كبيراً وصغيراً ورقماً ورمزاً",
  otp: "رمز التحقق يجب أن يكون 6 أرقام",
};
const GENERIC_FIELD_ERROR = "قيمة غير صحيحة";

/**
 * Maps VALIDATION_FAILED details to form fields. `fieldMap` renames API fields to form field names
 * (e.g. { name: "fullName" }). Returns an empty object for any other error.
 */
export function getFieldErrors(error: unknown, fieldMap: Record<string, string> = {}): Record<string, string> {
  if (!isApiError(error) || error.code !== "VALIDATION_FAILED" || !isFieldErrorList(error.details)) return {};
  const result: Record<string, string> = {};
  for (const { field } of error.details) {
    const formField = fieldMap[field] ?? field;
    result[formField] ??= FIELD_MESSAGES[field] ?? GENERIC_FIELD_ERROR;
  }
  return result;
}
