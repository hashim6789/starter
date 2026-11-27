
type EnvParser<T> = (raw: string, name: string) => T;

const invalid = (name: string, raw: string, expected: string): never => {
  throw new Error(
    `Invalid environment variable ${name}: expected ${expected}, got ${JSON.stringify(raw)}`
  );
};

const readEnv = <T>(name: string, parse: EnvParser<T>): T => {
  const raw = process.env[name];

  if (raw === undefined || raw.trim() === "") {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return parse(raw, name);
};

const readOptionalEnv = <T>(name: string, parse: EnvParser<T>, fallback: T): T => {
  const raw = process.env[name];

  if (raw === undefined || raw.trim() === "") {
    return fallback;
  }

  return parse(raw, name);
};

const parseString = (raw: string): string => raw;

const parsePort = (raw: string, name: string): number => {
  if (!/^\d+$/.test(raw)) {
    return invalid(name, raw, "an integer port");
  }

  const port = Number(raw);

  if (port < 1 || port > 65535) {
    return invalid(name, raw, "a port between 1 and 65535");
  }

  return port;
};

const parseNodeEnv = (
  raw: string,
  name: string
): "development" | "test" | "production" => {
  if (raw === "development" || raw === "test" || raw === "production") {
    return raw;
  }

  return invalid(name, raw, '"development", "test", or "production"');
};

const parseUrl = (raw: string, name: string): string => {
  try {
    new URL(raw);
    return raw;
  } catch {
    return invalid(name, raw, "an absolute URL");
  }
};

export { readEnv, parsePort, readOptionalEnv, parseString, parseNodeEnv, parseUrl };