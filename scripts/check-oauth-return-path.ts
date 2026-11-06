import { strict as assert } from "node:assert";
import { oauthReturnPath } from "../src/lib/oauth-return-path";

assert.equal(oauthReturnPath("/.lovable/oauth/consent?authorization_id=abc#review"), "/.lovable/oauth/consent?authorization_id=abc#review");
for (const path of ["//outside.invalid", "/\\outside.invalid", "/bad\npath", "https://outside.invalid", null]) assert.equal(oauthReturnPath(path), "/");
console.log("OAuth return-path checks passed");