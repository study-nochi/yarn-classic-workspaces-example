const b = require("b")

async function main() {
    const user = await b();

    console.log(user.map((user) => user.login).join(", "));
}

main()