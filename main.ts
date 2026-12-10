import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const letter = `Hey,

I know that sick, quiet feeling after you hit send and realize it is gone. You keep refreshing, hoping you read it wrong. I have sat there too, so I am not going to pretend it is small or that you should just shake it off.

Mine happened because I was rushing and felt too sure to pause. Now before I move anything, I stop and read the address and amount out loud. It feels awkward. I do it anyway, especially when I am certain.

This loss stings, but it is not the whole story of you. Rest tonight. Tomorrow I will sit with you and we will look at it together, slowly.

I am still here.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), letter, "utf8");
