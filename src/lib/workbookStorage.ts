import { supabase } from "@/integrations/supabase/client";
import original from "@/assets/fleet-original.xlsx.asset.json";
import type { WorkbookRef } from "./workbookLayout";

export async function loadWorkbookTemplate(ref?: WorkbookRef) {
  if (ref?.driveId) {
    const { downloadFile } = await import("./drive");
    return (await downloadFile(ref.driveId)).blob.arrayBuffer();
  }
  if (ref?.path) {
    const { data, error } = await supabase.storage.from("fleet-workbooks").download(ref.path);
    if (error || !data) throw new Error("A feltöltött eredeti Excel nem érhető el. Próbáld újra.");
    return data.arrayBuffer();
  }
  const response = await fetch(original.url);
  if (!response.ok) throw new Error("Az eredeti Excel letöltése nem sikerült.");
  return response.arrayBuffer();
}