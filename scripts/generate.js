const path = require('path');
const Generator = require('@asyncapi/generator');

async function main() {
const projectRoot = path.resolve(__dirname, '..');
const templateDir = projectRoot;
const asyncapiFile = path.join(projectRoot, 'test/fixtures/asyncapi.yml');
const outputDir = path.join(projectRoot, 'test/project');

  const generator = new Generator(templateDir, outputDir, {
    templateParams: { server: 'dev' },
    forceWrite: true,
    debug: true,
    install: false
  });

  await generator.generateFromFile(asyncapiFile);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
