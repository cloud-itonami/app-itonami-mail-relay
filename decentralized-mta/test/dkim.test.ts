import { test } from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import {
  formatDkimDnsRecord,
  generateEd25519DkimKeypair,
  generateRsaDkimKeypair,
  signDkim,
  verifyDkimSignature,
} from "../src/dkim.js";

const SAMPLE_MESSAGE = [
  "From: sender@email.awai.network",
  "To: recipient@example.com",
  "Subject:   Folded   Subject",
  "  Line Two",
  "Date: Thu, 31 Dec 2026 13:50:00 +0000",
  "Message-ID: <test-1@email.awai.network>",
  "MIME-Version: 1.0",
  "Content-Type: text/plain; charset=utf-8",
  "",
  "Hello   world  ",
  "Line two",
  "",
  "",
].join("\r\n");

test("RSA-SHA256 (2048-bit) DKIM sign, DNS format, and mathematical verify pass", () => {
  const kp = generateRsaDkimKeypair(2048);
  const dnsTxt = formatDkimDnsRecord("rsa-sha256", kp.publicKey);
  assert.ok(dnsTxt.startsWith("v=DKIM1; k=rsa; h=sha256; p="));

  const signed = signDkim({
    rawRfc5322: SAMPLE_MESSAGE,
    domain: "email.awai.network",
    selector: "s-mta-1",
    alg: "rsa-sha256",
    privateKey: kp.privateKey,
    timestampSec: 1798725000,
  });

  const verified = verifyDkimSignature(signed, dnsTxt);
  assert.deepEqual(verified, {
    ok: true,
    alg: "rsa-sha256",
    domain: "email.awai.network",
    selector: "s-mta-1",
  });
});

test("Ed25519-SHA256 (RFC 8463) DKIM sign, DNS format, and verify pass", () => {
  const kp = generateEd25519DkimKeypair();
  const dnsTxt = formatDkimDnsRecord("ed25519-sha256", kp.publicKey);
  assert.ok(dnsTxt.startsWith("v=DKIM1; k=ed25519; p="));

  const signed = signDkim({
    rawRfc5322: SAMPLE_MESSAGE,
    domain: "email.awai.network",
    selector: "s-mta-2",
    alg: "ed25519-sha256",
    privateKey: kp.privateKey,
    timestampSec: 1798725000,
  });

  const verified = verifyDkimSignature(signed, dnsTxt);
  assert.deepEqual(verified, {
    ok: true,
    alg: "ed25519-sha256",
    domain: "email.awai.network",
    selector: "s-mta-2",
  });
});

test("DKIM relaxed canonicalization survives whitespace folding and rejects tampering", () => {
  const kp = generateRsaDkimKeypair(2048);
  const dnsTxt = formatDkimDnsRecord("rsa-sha256", kp.publicKey);
  const signed = signDkim({
    rawRfc5322: SAMPLE_MESSAGE,
    domain: "email.awai.network",
    selector: "s-mta-1",
    alg: "rsa-sha256",
    privateKey: kp.privateKey,
    timestampSec: 1798725000,
  });

  // Relaxed header/body canonicalization tolerates equivalent WSP folding and trailing blanks.
  const refolded = signed
    .replace("Subject:   Folded   Subject\r\n  Line Two", "Subject: Folded Subject Line Two")
    .replace("Hello   world  \r\nLine two\r\n\r\n", "Hello world\r\nLine two\r\n");
  assert.equal(verifyDkimSignature(refolded, dnsTxt).ok, true);

  // Body tampering fails bh=.
  const bodyTampered = signed.replace("Line two", "Line TWO!");
  const bhRes = verifyDkimSignature(bodyTampered, dnsTxt);
  assert.equal(bhRes.ok, false);
  assert.equal(bhRes.reason, "body-hash-mismatch");

  // Header tampering fails b=.
  const hdrTampered = signed.replace("recipient@example.com", "attacker@example.com");
  const sigRes = verifyDkimSignature(hdrTampered, dnsTxt);
  assert.equal(sigRes.ok, false);
  assert.equal(sigRes.reason, "signature-verification-failed");

  // Revoked DNS key (empty p=) fails closed.
  const revokedRes = verifyDkimSignature(signed, "v=DKIM1; k=rsa; p=");
  assert.equal(revokedRes.ok, false);
  assert.equal(revokedRes.reason, "revoked-or-missing-dkim-dns-key");
});

test("DKIM rejects missing From header and RSA keys shorter than 2048 bits", () => {
  const kp = generateRsaDkimKeypair(2048);
  assert.throws(
    () =>
      signDkim({
        rawRfc5322: "To: a@example.com\r\nSubject: No From\r\n\r\nBody\r\n",
        domain: "email.awai.network",
        selector: "s-mta-1",
        alg: "rsa-sha256",
        privateKey: kp.privateKey,
      }),
    /From header/,
  );

  assert.throws(() => generateRsaDkimKeypair(1024), />= 2048/);

  const weak = generateKeyPairSync("rsa", { modulusLength: 1024 });
  assert.throws(
    () =>
      signDkim({
        rawRfc5322: SAMPLE_MESSAGE,
        domain: "email.awai.network",
        selector: "s-weak",
        alg: "rsa-sha256",
        privateKey: weak.privateKey,
      }),
    />= 2048/,
  );
});
