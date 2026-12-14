// honey token: fake credentials served at /.env
const BODY = `DB_HOST=bqasdovgswriq5taxo9k41k89.assets.rafadev.solutions
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD="<?Y%3CkRz9qa85x("
DB_NAME=leads_contact
`;

export function GET(req: Request) {
  console.warn("[honeytoken] /.env hit", {
    ip: req.headers.get("x-forwarded-for"),
    ua: req.headers.get("user-agent"),
  });
  return new Response(BODY, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
