# Conformance-as-a-Service

A hosted TAP conformance test runner. Run the official test cases against your verifier endpoint and get a pass/fail report + badge.

## Getting started

```bash
cd conformance-as-a-service
npm install
npm run dev
```

Server starts on `http://localhost:3000`.

## Usage

### Run conformance

```bash
curl -X POST http://localhost:3000/run \
  -H "Content-Type: application/json" \
  -d '{"verifierUrl": "http://localhost:3000"}'
```

### Get report

```bash
curl http://localhost:3000/reports/{id}
```

### Get badge

```bash
curl http://localhost:3000/badge/{id}
```

### List cases

```bash
curl http://localhost:3000/cases
```

## Docker

```bash
docker build -t conformance-as-a-service .
docker run -p 3000:3000 conformance-as-a-service
```

## Links

- [Visa CLI Docs](https://app.visacli.sh/docs)
- [Conformance test cases](https://app.visacli.sh/docs/conformance.md)

## License

MITNC-1.1: MIT-style terms plus a No Capture clause.

Use, copy, modify, merge, publish, distribute and sell this freely, commercial use included.

It is not OSI open source. A lab that trains on public knowledge and then restricts public
research, or VIP-gates frontier models to a hand-picked few, is excluded from the license
until that conduct has been cured publicly for 30 consecutive days.

See [LICENSE](LICENSE) for the full text.
