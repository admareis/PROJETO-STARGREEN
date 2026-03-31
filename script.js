function validar() {
  const email = document.getElementById('campo_email').value;
  const telefone = document.getElementById('campo_numero').value;

  if (!email && !telefone) {
    document.getElementById('erro').style.display = 'block';
    return false;
  }

  document.getElementById('erro').style.display = 'none'; 
}


document.getElementById('campo_email').addEventListener('input', function() {
  document.getElementById('campo_numero').disabled = this.value.length > 0;
});

document.getElementById('campo_numero').addEventListener('input', function() {
  document.getElementById('campo_email').disabled = this.value.length > 0;
});