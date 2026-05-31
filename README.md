# python-mqtt-client-template

AsyncAPI Generator template that produces a Python MQTT client using [Paho-MQTT](https://pypi.org/project/paho-mqtt/).

This repo follows the official [Creating a template - Python](https://www.asyncapi.com/docs/tools/generator/generator-template) tutorial. It generates a client with `sendTemperatureDrop` and `sendTemperatureRise` methods from an AsyncAPI v3 document.

## Project structure

```
python-mqtt-client-template/
├── components/
│   └── TopicFunction.js      # Reusable component for receive operations
├── template/
│   └── index.js              # Main template entry
├── test/
│   ├── fixtures/
│   │   └── asyncapi.yml      # Sample AsyncAPI document
│   └── project/
│       └── test.py           # Manual test script (not generated)
├── package.json
├── requirements.txt
└── README.md
```

## Prerequisites

- Node.js and npm
- Python 3
- AsyncAPI CLI (installed locally via npm in this repo)
- `paho-mqtt==1.6.1` (see `requirements.txt`)

Optional: Docker if you want to subscribe with MQTT CLI and verify messages on the broker.

## Setup

```bash
npm install
pip install -r requirements.txt
docker compose up -d
```

The AsyncAPI fixture uses `localhost` as the MQTT broker. Start Mosquitto before testing (`docker compose up -d` or `npm run test:broker`).

## Generate the client

```bash
npm run generate
```

This uses `@asyncapi/generator` directly (see `scripts/generate.js`).

You can also use the AsyncAPI CLI, but you may need the `--use-new-generator` flag with a recent CLI version. The npm script above is the most reliable option for this template.

```bash
npx asyncapi generate fromTemplate test/fixtures/asyncapi.yml ./ --output test/project --force-write --param server=dev --use-new-generator
```

Output is written to `test/project/client.py`.

## Run the full tutorial test flow

This cleans old output, regenerates `client.py`, and runs the Python test script:

```bash
npm test
```

## Verify messages on the broker (optional)

In another terminal:

```bash
docker run --rm hivemq/mqtt-cli sub -t 'temperature/#' -h test.mosquitto.org
```

If the public broker is down, run Mosquitto locally:

```bash
docker run -d --name mosquitto -p 1883:1883 eclipse-mosquitto
```

Then change `host` in `test/fixtures/asyncapi.yml` to `localhost` and pass `--param server=dev`.

## Author

[Darshan Thakare](https://github.com/DarshanCode2005)
