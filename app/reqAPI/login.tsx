export async function loginService(username: string, password: string) {
    const host = "http://localhost:4500";

    const res = await fetch(`${host}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            username,
            password,
            timestamp: new Date().toLocaleString("th-TH", {
                timeZone: "Asia/Bangkok",
            }),
        }),
    });

    return res.json();
}
