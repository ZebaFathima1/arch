(async () => {
  try {
    const res = await fetch('http://127.0.0.1:8000/fix', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ bug_description: 'test', broken_code: "console.log('hi')" }),
    });
    console.log('STATUS', res.status);
    const txt = await res.text();
    console.log('BODY', txt);
  } catch (e) {
    console.error('ERROR', e.message);
  }
})();
