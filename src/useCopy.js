import { useEffect, useRef, useState } from "react";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

export function useCopy() {
  const [toast, setToast] = useState("");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy(text, okMessage, failMessage) {
    const ok = await copyText(text);
    setToast(ok ? okMessage : failMessage);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 2400);
  }

  return { toast, copy };
}
