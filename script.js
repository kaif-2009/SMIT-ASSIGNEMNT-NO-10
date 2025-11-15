    // small JS interactions
    document.getElementById('year').textContent = new Date().getFullYear();

    function signup(){
      const email = document.getElementById('email').value.trim();
      if(!email) return alert('Please enter an email.');
      // Simulate a success toast
      const btn = document.querySelector('#signupForm button');
      btn.disabled = true;
      btn.textContent = 'Joining...';
      setTimeout(() => {
        btn.textContent = 'Joined ✓';
        btn.disabled = false;
        document.getElementById('email').value = '';
        alert('Thanks — we sent an invite link to ' + email);
      }, 700);
    }

    // primary CTA example
    document.getElementById('primaryCta').addEventListener('click', () => {
      document.getElementById('signupForm').scrollIntoView({behavior:'smooth'});
      document.getElementById('email').focus();
    });
  </script>
