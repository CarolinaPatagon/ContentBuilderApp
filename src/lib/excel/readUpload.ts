export interface UploadedFile {
  buffer: ArrayBuffer;
  fileName: string;
}

/** Reads the "file" field from a multipart/form-data request. */
export async function readUploadedFile(request: Request): Promise<UploadedFile> {
  const formData = await request.formData();
  const file = formData.get("file");
  if (!file || typeof file === "string") {
    throw new Error("No se recibió ningún archivo. Adjunta un .xlsx o .csv en el campo 'file'.");
  }
  const buffer = await file.arrayBuffer();
  return { buffer, fileName: file.name };
}
