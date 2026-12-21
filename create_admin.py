"""Run locally after schema.sql. Never commit a secret key or password."""
import getpass, json, re, secrets, urllib.request, urllib.error

project = input("Supabase Project URL: ").strip().rstrip("/")
if not re.fullmatch(r"https://[a-z0-9]{20}\.supabase\.co", project):
    raise SystemExit("Expected the default Supabase project URL")
key = getpass.getpass("Supabase secret key (sb_secret_..., local use only): ").strip()
if not key.startswith("sb_secret_"):
    raise SystemExit("Expected sb_secret_ key")
password = secrets.token_urlsafe(21)
email = "admin@mellow.example"

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None

def post(path, obj):
    req = urllib.request.Request(project + path, json.dumps(obj).encode(),
        headers={"apikey":key, "Content-Type":"application/json"})
    with urllib.request.build_opener(NoRedirect).open(req,timeout=30) as response:
        return response.read()

try:
    account = json.loads(post("/auth/v1/admin/users",dict(email=email,password=password,email_confirm=True)))
    uid = account["id"]
    print("Created admin /",email," UID:",uid)
    print("Temporary password (save privately):",password)
    post("/rest/v1/managers",dict(uid=uid))
    print("Admin enabled. Change password after login.")
except urllib.error.HTTPError as error:
    print("HTTP",error.code,"Check project, key, schema and existing accounts.")
    if "uid" in globals():
        print("Grant access manually using the UID and README step 3.")
    raise SystemExit(1)
