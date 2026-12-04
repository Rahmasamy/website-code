import "reflect-metadata";
import path from "node:path";
import {config} from "dotenv";

// Load .env.test before any module reads configuration. Values set here win over backend/.env
// because dotenv never overrides variables that are already defined.
config({path: path.resolve(__dirname, "../../.env.test"), quiet: true});
