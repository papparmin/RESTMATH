async function calculate(operator) {
    const num1 = parseFloat(document.getElementById('a').value);
    const num2 = parseFloat(document.getElementById('b').value);
  
    if (isNaN(a) || isNaN(b)) 
    {
      document.getElementById('result').textContent = 'Kérem, érvényes számokat adjon meg!';
    }

    const response = await fetch('http://localhost:3000/api/calculate', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ num1, num2, operator })
    });

    const result = await response.json();

    if (response.ok) {
      document.getElementById('result').textContent = result.result;
    }
}