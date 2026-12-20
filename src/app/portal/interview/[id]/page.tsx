import { redirect } from "next/navigation";

// OLD PAGE (candidates no longer take the interview in their account).
// Kept only so that an old copy of this file is overwritten. You can safely delete this folder.
export default function OldInterviewPage() {
  redirect("/portal/applications");
}
