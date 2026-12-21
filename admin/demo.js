async function validDemo(p) {
  return (
    Array.from(
      new Uint8Array(
        await crypto.subtle.digest("SHA-256", new TextEncoder().encode(p)),
      ),
      (x) => x.toString(16).padStart(2, "0"),
    ).join("") ===
    "76cdba5ce2e726bf23d9927160e4ec0a0446f6bbf9a8639eed1b5d6664100591"
  );
}
