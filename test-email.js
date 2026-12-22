// test

async function test() {
  const res = await fetch("https://formsubmit.co/ajax/rahamansofiur697@gmail.com", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      Name: "Test User",
      Phone: "1234567890",
      Service: "Test Service",
      Date: "2026-05-20"
    })
  });
  const text = await res.text();
  console.log("Status:", res.status);
  console.log("Response:", text);
}

test();
