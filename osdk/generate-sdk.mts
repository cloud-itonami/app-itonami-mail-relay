import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { generateClientSdkVersionTwoPointZero } from "@osdk/generator";
import { OntologyIrToFullMetadataConverter } from "@osdk/generator-converters.ontologyir";

type OntologyIr = Parameters<typeof OntologyIrToFullMetadataConverter.getFullMetadataFromIr>[0];
const root = join(import.meta.dirname, "..");
const output = join(root, "out", "mail-sdk");
await mkdir(output, { recursive: true });

async function generate(directory: string) {
  const ontologyPath = join(directory, "ontology.json");
  execFileSync("pnpm", ["exec", "maker", "--input", join(root, "osdk", "ontology.mts"),
    "--output", ontologyPath, "--lockfile", join(directory, "schema-lock.json")], { cwd: directory, stdio: "inherit" });
  const { ontology } = JSON.parse(await readFile(ontologyPath, "utf8")) as { ontology: OntologyIr };
  const sdkOntology = structuredClone(ontology);
  for (const { actionType } of Object.values(sdkOntology.actionTypes)) {
    // The 2.95.0 converter only understands declarative object edits. Relay
    // function rules remain in Maker IR and have no client-side edit metadata.
    actionType.actionTypeLogic.logic.rules = actionType.actionTypeLogic.logic.rules.filter((rule) => rule.type !== "functionRule");
  }
  const metadata = OntologyIrToFullMetadataConverter.getFullMetadataFromIr(sdkOntology);
  const sdk = join(directory, "sdk");
  await generateClientSdkVersionTwoPointZero(metadata, "itonami-mail-relay/1", {
    async mkdir(path, options) { await mkdir(path, options); },
    readdir,
    writeFile,
  }, sdk, "module");

  const actions = Object.values(ontology.actionTypes).map(({ actionType }) => {
    const { metadata, actionTypeLogic } = actionType;
    return [metadata.apiName, {
      displayName: metadata.displayMetadata.displayName,
      parameters: metadata.parameterOrdering.map((name) => ({
        name,
        displayName: metadata.parameters[name].displayMetadata.displayName,
        required: actionTypeLogic.validation.parameterValidations[name].defaultValidation.validation.required.type === "required",
      })),
    }];
  });
  await writeFile(join(sdk, "semantic-actions.ts"),
    `// Generated from the Maker action metadata.\nexport const actions = ${JSON.stringify(Object.fromEntries(actions), null, 2)} as const;\n`);
  return sdk;
}

async function files(directory: string) {
  const paths = (await readdir(directory, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath.slice(directory.length + 1), entry.name))
    .sort();
  return Promise.all(paths.map(async (path) => ({ path, bytes: await readFile(join(directory, path)) })));
}

function digest(entries: Awaited<ReturnType<typeof files>>) {
  const hash = createHash("sha256");
  for (const { path, bytes } of entries) {
    hash.update(`${path}\0${bytes.length}\0`).update(bytes);
  }
  return hash.digest("hex");
}

const first = await mkdtemp(join(output, "first-"));
const second = await mkdtemp(join(output, "second-"));
try {
  const a = await files(await generate(first));
  const b = await files(await generate(second));
  console.log(`SDK SHA-256 first  ${digest(a)}`);
  console.log(`SDK SHA-256 second ${digest(b)}`);
  if (a.length !== b.length || a.some(({ path, bytes }, i) => path !== b[i].path || !bytes.equals(b[i].bytes))) {
    throw new Error("Isolated SDK outputs differ");
  }
  for (const { path, bytes } of a) {
    const committed = await readFile(join(root, "osdk", "sdk", path)).catch((error: NodeJS.ErrnoException) => {
      if (error.code !== "ENOENT") throw error;
    });
    if (!committed?.equals(bytes)) throw new Error(`Checked-in SDK differs: ${path}; generated SDK at ${first}/sdk`);
  }
  if ((await files(join(root, "osdk", "sdk"))).length !== a.length) throw new Error("Unexpected checked-in SDK files");
  await rm(first, { recursive: true });
  await rm(second, { recursive: true });
} catch (error) {
  console.error(`Preserved SDK generation evidence at ${first} and ${second}`);
  throw error;
}
