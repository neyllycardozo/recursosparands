const PRIVACY_NOTICE_VERSION = "2026-12-22.1";

function doPost(e) {
  const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "";
  if (rawBody.length > 5000) {
    return jsonResponse({ status: "error", message: "Solicitud demasiado grande." });
  }

  let data;
  try {
    data = JSON.parse(rawBody);
  } catch (error) {
    return jsonResponse({ status: "error", message: "La solicitud no es válida." });
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return jsonResponse({ status: "error", message: "La solicitud no es válida." });
  }

  // Segunda validación del honeypot para impedir que se omita la ruta web.
  // Las sugerencias usan otro formulario y no se ven afectadas.
  if (data.tipo !== "sugerencia") {
    if (data.website !== undefined && typeof data.website !== "string") {
      return jsonResponse({ status: "error", message: "La solicitud no es válida." });
    }
    if (typeof data.website === "string" && data.website.trim() !== "") {
      return jsonResponse({ status: "error", message: "La solicitud no es válida." });
    }
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) {
    return jsonResponse({ status: "error", message: "El formulario está ocupado. Intenta de nuevo." });
  }

  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    if (!spreadsheet) {
      throw new Error("No se encontró la hoja de cálculo vinculada.");
    }

    if (data.tipo === "sugerencia") {
      const idea = validateText(data.idea, "La sugerencia", 1000, 5);
      const correo = normalizeOptionalEmail(data.correo);
      const consentimiento = correo !== "" && data.consentimiento === true;

      if (correo && !consentimiento) {
        throw new Error("Debes autorizar el contacto para compartir tu correo.");
      }

      const version = consentimiento
        ? validatePrivacyVersion(data.versionAviso)
        : "No aplica";

      const sheet = getOrCreateSheet(spreadsheet, "Sugerencias", [
        "Fecha y hora",
        "Sugerencia",
        "Correo",
        "Autorización de contacto",
        "Versión de la política",
      ]);

      appendRecord(sheet, [
        new Date(),
        idea,
        correo,
        consentimiento ? "Sí" : "No",
        version,
      ]);

      return jsonResponse({ status: "created" });
    }

    if (data.tipo && data.tipo !== "interes") {
      throw new Error("El tipo de registro no es válido.");
    }

    const recurso = validateText(data.recurso, "El recurso", 80, 1);
    const correo = normalizeEmail(data.correo);

    if (data.consentimiento !== true) {
      throw new Error("Se requiere autorización para registrar el interés.");
    }

    const version = validatePrivacyVersion(data.versionAviso);
    const sheet = getOrCreateSheet(spreadsheet, "Interesados", [
      "Fecha y hora",
      "Recurso",
      "Correo",
      "Consentimiento",
      "Versión de la política",
    ]);

    // La combinación correo + recurso es la clave única. El bloqueo protege
    // esta comprobación y el append de solicitudes simultáneas.
    if (hasExistingSignup(sheet, recurso, correo)) {
      return jsonResponse({ status: "duplicate" });
    }

    appendRecord(sheet, [
      new Date(),
      recurso,
      correo,
      "Sí",
      version,
    ]);

    return jsonResponse({ status: "created" });
  } catch (error) {
    console.error(error);
    return jsonResponse({
      status: "error",
      message: error && error.message ? error.message : "No se pudo guardar el registro.",
    });
  } finally {
    lock.releaseLock();
  }
}

function hasExistingSignup(sheet, recurso, correo) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;

  // Columnas B y C: Recurso y Correo. Se consultan todas las solicitudes
  // existentes para reconocer también duplicados anteriores al cambio.
  const existingRows = sheet.getRange(2, 2, lastRow - 1, 2).getDisplayValues();
  const wantedResource = normalizeForComparison(recurso);
  const wantedEmail = normalizeForComparison(correo);

  return existingRows.some(function (row) {
    return (
      normalizeForComparison(row[0]) === wantedResource &&
      normalizeForComparison(row[1]) === wantedEmail
    );
  });
}

function normalizeForComparison(value) {
  return String(value == null ? "" : value)
    .replace(/^'(?=[=+\-@])/, "")
    .trim()
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function validateText(value, label, maxLength, minLength) {
  if (typeof value !== "string") {
    throw new Error(label + " no es válido.");
  }

  const text = value.trim().replace(/[\u0000-\u001F\u007F]/g, "");
  if (text.length < minLength || text.length > maxLength) {
    throw new Error(label + " debe tener entre " + minLength + " y " + maxLength + " caracteres.");
  }

  return safeCellText(text);
}

function normalizeEmail(value) {
  if (typeof value !== "string") {
    throw new Error("El correo no es válido.");
  }

  const email = value.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("El correo no es válido.");
  }

  return safeCellText(email);
}

function normalizeOptionalEmail(value) {
  if (value == null || value === "") return "";
  return normalizeEmail(value);
}

function validatePrivacyVersion(value) {
  if (value !== PRIVACY_NOTICE_VERSION) {
    throw new Error("La versión de la política de privacidad no coincide.");
  }
  return safeCellText(value);
}

function safeCellText(value) {
  const text = String(value == null ? "" : value);
  return /^[\s]*[=+\-@]/.test(text) ? "'" + text : text;
}

function getOrCreateSheet(spreadsheet, sheetName, headers) {
  let sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
  } else {
    const firstRow = sheet.getRange(1, 1, 1, headers.length).getDisplayValues()[0];
    const hasExpectedHeaders = headers.every(function (header, index) {
      return String(firstRow[index] || "").trim() === header;
    });

    if (!hasExpectedHeaders) {
      sheet.insertRowBefore(1);
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    }
  }

  sheet.setFrozenRows(1);
  return sheet;
}

function appendRecord(sheet, values) {
  sheet.appendRow(values);
  const row = sheet.getLastRow();
  sheet.getRange(row, 1).setNumberFormat("dd/MM/yyyy HH:mm:ss");
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
